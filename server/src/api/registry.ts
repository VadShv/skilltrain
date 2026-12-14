import { randomBytes, createHmac } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { Config } from '../config.ts';
import { Store } from './db.ts';
import { DEMO_USERS, type AuthUser } from '../auth.ts';
import { ReferenceData, serveReference } from './reference.ts';
import { registerAuth } from './sections/auth.ts';
import { registerAccount } from './sections/account.ts';
import { registerUsers } from './sections/users.ts';
import { registerGames } from './sections/games.ts';
import { registerQuizzes } from './sections/quizzes.ts';
import { registerAnalytics } from './sections/analytics.ts';
import { registerStatistics } from './sections/statistics.ts';
import { registerCompetencies } from './sections/competencies.ts';
import { registerScenarios } from './sections/scenarios.ts';
import { registerNotifications } from './sections/notifications.ts';
import { registerFaq } from './sections/faq.ts';
import { registerAdmin } from './sections/admin.ts';
import { registerOrganization } from './sections/organization.ts';
import { registerAi } from './sections/ai.ts';
import { registerCommon } from './sections/common.ts';
import { registerLibrary } from './sections/library.ts';
import { registerTours } from './sections/tours.ts';
import { registerSubscription } from './sections/subscription.ts';
import { registerRecruiting } from './sections/recruiting.ts';
import { registerExternal } from './sections/external.ts';
import { registerVoiceAgent } from './sections/voice-agent.ts';
import { registerUploads } from './sections/uploads.ts';

const SESSION_COOKIE = 'skillstrainer_session_v2';
const XSRF_COOKIE = 'XSRF-TOKEN';

export interface ApiCtx {
  config: Config;
  store: Store;
  sessions: Map<string, AuthUser>;
}

function sign(value: string, secret: Uint8Array): string {
  return createHmac('sha256', Buffer.from(secret)).update(value).digest('base64url');
}

function parseCookie(header: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!header) return out;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

export function currentUser(req: FastifyRequest, ctx: ApiCtx): AuthUser | null {
  const cookies = parseCookie(req.headers.cookie);
  const sid = cookies[SESSION_COOKIE];
  if (!sid) return null;
  const user = ctx.sessions.get(sid);
  return user ?? null;
}

export function requireAuth(req: FastifyRequest, reply: FastifyReply, ctx: ApiCtx): AuthUser | null {
  const user = currentUser(req, ctx);
  if (!user) {
    reply.code(401).send({ message: 'Unauthenticated.' });
    return null;
  }
  return user;
}

function setSessionCookie(reply: FastifyReply, sid: string): void {
  const cookie = `${SESSION_COOKIE}=${encodeURIComponent(sid)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800`;
  reply.header('Set-Cookie', cookie);
}

function clearSessionCookie(reply: FastifyReply): void {
  reply.header('Set-Cookie', `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`);
}

function setXsrfCookie(reply: FastifyReply, token: string): void {
  reply.header('Set-Cookie', `${XSRF_COOKIE}=${encodeURIComponent(token)}; Path=/; SameSite=Lax; Max-Age=7200`);
}

export async function registerApi(app: FastifyInstance, config: Config): Promise<void> {
  const store = new Store(config);
  const sessions = new Map<string, AuthUser>();
  const ctx: ApiCtx = { config, store, sessions };
  const ref = new ReferenceData(config.referenceDir);

  const PUBLIC_API = new Set([
    '/api/organizations/get-meta', '/api/maintenance/status', '/api/auth/get-timezone-list',
    '/api/faq/', '/api/faq/articles', '/api/pages/faq', '/api/pages/help-center',
  ]);

  app.addHook('preHandler', (req, reply, done) => {
    if (req.method !== 'GET') return done();
    const url = req.url.split('?')[0]!;
    if (!url.startsWith('/api/')) return done();
    if (url === '/api/user') return done();
    if (url.startsWith('/api/scenarios/image/')) return done();
    if (url === '/api/notifications/unread-count') return done();
    if (url === '/api/scenarios/library' && req.url.includes('competenceId')) return done();
    const isPublic = PUBLIC_API.has(url);
    if (!isPublic) {
      const user = currentUser(req, ctx);
      if (!user) return done();
    }
    if (serveReference(ref, req, reply)) return;
    done();
  });

  app.get('/sanctum/csrf-cookie', (_req, reply) => {
    const token = randomBytes(32).toString('base64url');
    setXsrfCookie(reply, token);
    reply.code(204).send();
  });

  app.get('/api/user', (req, reply) => {
    const user = currentUser(req, ctx);
    if (!user) return reply.code(401).send({ message: 'Unauthenticated.' });
    const isPlayer = user.email.includes('vserzhantov') || user.email.includes('employee@') || user.email.includes('observer@');
    const loginFile = resolve(config.referenceDir, isPlayer ? 'auth-login-player.json' : 'auth-login.json');
    if (existsSync(loginFile)) {
      try {
        const login = JSON.parse(readFileSync(loginFile, 'utf8')) as { data?: { userData?: unknown } };
        if (login.data?.userData) return reply.send(login.data.userData);
      } catch { /* fall through */ }
    }
    reply.send(userToResponse(user, store));
  });

  registerAuth(app, ctx, { setSessionCookie, clearSessionCookie, DEMO_USERS, sign });
  registerAccount(app, ctx, { requireAuth });
  registerUsers(app, ctx, { requireAuth });
  registerGames(app, ctx, { requireAuth });
  registerQuizzes(app, ctx, { requireAuth });
  registerAnalytics(app, ctx, { requireAuth });
  registerStatistics(app, ctx, { requireAuth });
  registerCompetencies(app, ctx, { requireAuth });
  registerScenarios(app, ctx, { requireAuth });
  registerNotifications(app, ctx, { requireAuth });
  registerFaq(app, ctx, { requireAuth });
  registerAdmin(app, ctx, { requireAuth });
  registerOrganization(app, ctx, { requireAuth });
  registerAi(app, ctx, { requireAuth });
  registerCommon(app, ctx, { requireAuth });
  registerLibrary(app, ctx, { requireAuth });
  registerTours(app, ctx, { requireAuth });
  registerSubscription(app, ctx, { requireAuth });
  registerRecruiting(app, ctx, { requireAuth });
  registerExternal(app, ctx, { requireAuth });
  registerVoiceAgent(app, ctx, { requireAuth });
  registerUploads(app, ctx, { requireAuth });

  app.get('/api/health', (_req, reply) => reply.send({ status: 'ok' }));
}

export function userToResponse(user: AuthUser, store: Store): Record<string, unknown> {
  const org = store.organizations.find((o) => o.id === user.organizationId);
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    organization_id: user.organizationId,
    organization: org ?? null,
    avatar: user.avatar ?? null,
    permissions: permissionsFor(user.role),
    two_factor_enabled: false,
    email_verified_at: '2026-12-01T00:00:00Z',
    created_at: '2026-01-01T00:00:00Z',
  };
}

function permissionsFor(role: string): string[] {
  const all = ['games.view', 'games.play', 'games.create', 'games.manage', 'quizzes.view', 'quizzes.create', 'analytics.view', 'statistics.view', 'users.view', 'users.manage', 'admin.access', 'ai.use', 'library.view', 'library.upload'];
  if (role === 'admin') return all;
  if (role === 'manager') return all.filter((p) => !p.includes('admin'));
  if (role === 'expert') return ['games.view', 'games.play', 'games.manage', 'analytics.view', 'statistics.view', 'quizzes.view', 'library.view'];
  if (role === 'observer') return ['games.view', 'analytics.view', 'statistics.view'];
  return ['games.view', 'games.play', 'statistics.view', 'library.view'];
}
