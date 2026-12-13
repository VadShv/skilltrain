import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerAdmin(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/admin/feature-flags', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.featureFlags }); });
  app.post('/api/admin/feature-flags', (req, reply) => { if (!a(req, reply)) return; reply.send({ id: store.id(), ...(req.body as object) }); });
  app.get('/api/admin/feature-flags/admins-without-authenticator', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/admin/org-activity', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/audit-logs', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.auditLogs }); });
  app.get('/api/email-stop-list', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/feature-flags', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.featureFlags }); });
  app.get('/api/maintenance/status', (req, reply) => { if (!a(req, reply)) return; reply.send({ maintenance: false, message: null }); });
  app.get('/status', (_req, reply) => { reply.type('text/html').send('<!DOCTYPE html><html><head><title>SkillTrainer Status</title></head><body><h1>SkillTrainer Clone</h1><p>Status: <strong>operational</strong></p><p>Time: ' + new Date().toISOString() + '</p></body></html>'); });
  app.post('/api/maintenance/status', (req, reply) => { if (!a(req, reply)) return; reply.send({ message: 'Обновлено' }); });
  app.get('/api/loop-avatars', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/loop-avatars/selectable', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/realtime-avatars/selectable', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/tts-voices', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [{ id: 1, name: 'Алёна', language: 'ru' }, { id: 2, name: 'Олег', language: 'ru' }] }); });
  app.get('/api/tts-voices/selectable', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [{ id: 1, name: 'Алёна', language: 'ru' }] }); });
  app.get('/api/api-tokens', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.apiTokens }); });
  app.post('/api/api-tokens', (req, reply) => { if (!a(req, reply)) return; const t = { id: store.id(), name: (req.body as { name?: string })?.name ?? 'Token', token: 'st_live_' + Math.random().toString(36).slice(2), createdAt: new Date().toISOString(), lastUsedAt: null }; store.apiTokens.push(t); reply.send(t); });
  app.delete('/api/api-tokens/:id', (req, reply) => { if (!a(req, reply)) return; const id = Number((req.params as { id: string }).id); store.apiTokens = store.apiTokens.filter((t) => t.id !== id); reply.code(204).send(); });
}
