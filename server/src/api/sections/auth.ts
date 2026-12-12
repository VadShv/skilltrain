import { randomBytes } from 'node:crypto';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { FastifyInstance } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { AuthUser } from '../../auth.ts';
import { userToResponse } from '../registry.ts';

interface AuthDeps {
  setSessionCookie: (reply: import('fastify').FastifyReply, sid: string) => void;
  clearSessionCookie: (reply: import('fastify').FastifyReply) => void;
  DEMO_USERS: AuthUser[];
  sign: (value: string, secret: Uint8Array) => string;
}

function loadLoginResponse(referenceDir: string, email: string): unknown | null {
  const isPlayer = email.includes('vserzhantov') || email.includes('employee@') || email.includes('observer@');
  const file = resolve(referenceDir, isPlayer ? 'auth-login-player.json' : 'auth-login.json');
  if (!existsSync(file)) return null;
  try { return JSON.parse(readFileSync(file, 'utf8')); } catch { return null; }
}

export function registerAuth(app: FastifyInstance, ctx: ApiCtx, deps: AuthDeps): void {
  const { config, store, sessions } = ctx;

  app.post('/api/auth/login', async (req, reply) => {
    const body = req.body as { email?: string; password?: string; remember?: boolean } | null;
    const email = body?.email?.toLowerCase().trim();
    const password = body?.password;
    if (!email || !password) {
      return reply.code(422).send({ message: 'Неверные данные', errors: { email: ['Поле обязательно'], password: ['Поле обязательно'] } });
    }
    const user = deps.DEMO_USERS.find((u) => u.email === email);
    if (!user || password !== config.demoPassword) {
      return reply.code(422).send({ message: 'Неверный email или пароль', errors: { email: ['Неверный email или пароль'] } });
    }
    const sid = randomBytes(32).toString('base64url');
    sessions.set(sid, user);
    deps.setSessionCookie(reply, sid);
    const realLoginResponse = loadLoginResponse(config.referenceDir, email);
    if (realLoginResponse) return reply.code(201).send(realLoginResponse);
    return reply.send(userToResponse(user, store));
  });

  app.post('/api/auth/logout', (req, reply) => {
    const cookies = req.headers.cookie ?? '';
    const sidMatch = cookies.match(/skillstrainer_session_v2=([^;]+)/);
    if (sidMatch) sessions.delete(sidMatch[1]!);
    deps.clearSessionCookie(reply);
    reply.code(204).send();
  });

  app.post('/api/auth/register', async (req, reply) => {
    const body = req.body as Record<string, unknown> | null;
    if (!body?.email || !body?.password) {
      return reply.code(422).send({ message: 'Неверные данные', errors: { email: ['Поле обязательно'], password: ['Поле обязательно'] } });
    }
    return reply.code(403).send({ message: 'Регистрация закрыта. Обратитесь к администратору организации.' });
  });

  app.post('/api/auth/forgot-password', (_req, reply) => {
    reply.send({ message: 'Если email зарегистрирован, ссылка для сброса пароля отправлена.' });
  });

  app.post('/api/auth/new-password', (_req, reply) => {
    reply.send({ message: 'Пароль изменён.' });
  });

  app.post('/api/auth/two-factor/verify', (_req, reply) => {
    reply.send({ message: 'Подтверждено' });
  });

  app.post('/api/auth/two-factor/resend', (_req, reply) => {
    reply.send({ message: 'Код отправлен' });
  });

  app.post('/api/auth/email/verification-notification', (_req, reply) => {
    reply.send({ message: 'Ссылка для подтверждения отправлена.' });
  });

  app.get('/api/auth/get-timezone-list', (_req, reply) => {
    reply.send([
      { value: 'Europe/Moscow', label: '(UTC+03:00) Москва' },
      { value: 'Europe/Kaliningrad', label: '(UTC+02:00) Калининград' },
      { value: 'Asia/Yekaterinburg', label: '(UTC+05:00) Екатеринбург' },
      { value: 'Asia/Novosibirsk', label: '(UTC+07:00) Новосибирск' },
      { value: 'Asia/Vladivostok', label: '(UTC+10:00) Владивосток' },
      { value: 'Europe/London', label: '(UTC+00:00) Лондон' },
      { value: 'America/New_York', label: '(UTC-05:00) Нью-Йорк' },
    ]);
  });
}
