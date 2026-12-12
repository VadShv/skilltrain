import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerNotifications(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/notifications', (req, reply) => { const u = a(req, reply); if (!u) return; reply.send({ data: store.notifications.filter((n) => n.userId === u.id) }); });
  app.get('/api/notifications/unread', (req, reply) => { const u = a(req, reply); if (!u) return; reply.send({ data: store.notifications.filter((n) => n.userId === u.id && !n.read) }); });
  app.get('/api/notifications/unread-all', (req, reply) => { const u = a(req, reply); if (!u) return; reply.send({ count: store.notifications.filter((n) => n.userId === u.id && !n.read).length }); });
  app.post('/api/notifications/read', (req, reply) => { if (!a(req, reply)) return; const id = Number((req.body as { id?: number })?.id ?? 0); const n = store.notifications.find((x) => x.id === id); if (n) n.read = true; reply.send({ message: 'Прочитано' }); });
  app.post('/api/notifications/read-all', (req, reply) => { const u = a(req, reply); if (!u) return; for (const n of store.notifications) if (n.userId === u.id) n.read = true; reply.send({ message: 'Все прочитаны' }); });
}
