import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerOrganization(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/organizations', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.organizations }); });
  app.get('/api/organizations/all', (req, reply) => { if (!a(req, reply)) return; reply.send(store.organizations); });
  app.get('/api/organizations/get-meta', (req, reply) => { if (!a(req, reply)) return; reply.send({ registration_is_open: false, language: 'ru', reflection_language: 'ru' }); });
  app.get('/api/organizations/user-stats', (req, reply) => { if (!a(req, reply)) return; reply.send({ total_users: store.users.length, active_users: store.users.length }); });
  app.get('/api/organizations/:id', (req, reply) => { if (!a(req, reply)) return; const id = Number((req.params as { id: string }).id); reply.send(store.organizations.find((o) => o.id === id) ?? { message: 'Не найдено' }); });
  app.get('/api/departments/all', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [{ id: 1, title: 'Продажи' }, { id: 2, title: 'Поддержка' }] }); });
  app.get('/api/departments', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [{ id: 1, title: 'Продажи' }, { id: 2, title: 'Поддержка' }] }); });
  app.get('/api/organization-settings', (req, reply) => { if (!a(req, reply)) return; reply.send({ language: 'ru', timezone: 'Europe/Moscow' }); });
  app.get('/api/organization-settings/ai-sessions', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/positions/', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [{ id: 1, title: 'Менеджер' }, { id: 2, title: 'Специалист' }, { id: 3, title: 'Руководитель' }] }); });
  app.get('/api/positions/all', (req, reply) => { if (!a(req, reply)) return; reply.send([{ id: 1, title: 'Менеджер' }, { id: 2, title: 'Специалист' }, { id: 3, title: 'Руководитель' }]); });
  app.get('/api/departments/', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [{ id: 1, title: 'Продажи' }, { id: 2, title: 'Поддержка' }] }); });
  app.get('/api/user-custom-fields/', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
}
