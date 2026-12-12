import type { FastifyInstance } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';
import { paged } from './shared.ts';

export function registerUsers(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  app.get('/api/users', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send(paged(store.users, req));
  });
  app.get('/api/users/search-users/expert/all', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send(store.users.filter((u) => u.role === 'expert'));
  });
  app.get('/api/users/my-subordinates', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send({ data: store.users.filter((u) => u.role === 'employee') });
  });
  app.get('/api/users/role-counts', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    const counts: Record<string, number> = {};
    for (const u of store.users) counts[u.role] = (counts[u.role] ?? 0) + 1;
    reply.send(counts);
  });
  app.get('/api/users/activity', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send({ data: store.users.map((u) => ({ id: u.id, name: u.name, activity: u.activity })) });
  });
  app.get('/api/users/card/player-rating/:id', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    const id = Number((req.params as { id: string }).id);
    const u = store.users.find((x) => x.id === id);
    reply.send(u ? { id: u.id, name: u.name, rating: u.rating, position: u.position } : { message: 'Не найдено' });
  });
  app.get('/api/users/chat', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send({ data: [] });
  });
  app.get('/api/users/login', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send({ data: [] });
  });
  app.post('/api/users/import', (_req, reply) => reply.send({ message: 'Импорт выполнен', imported: 0 }));
  app.get('/api/users/export', (_req, reply) => reply.header('Content-Type', 'text/csv').send('id,name,email,role\n'));
  app.get('/api/users/import-template', (_req, reply) =>
    reply.header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet').send(Buffer.alloc(0)));
}
