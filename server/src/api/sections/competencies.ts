import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerCompetencies(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/competencies', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.competencies }); });
  app.get('/api/competencies/all', (req, reply) => { if (!a(req, reply)) return; reply.send(store.competencies); });
  app.get('/api/competencies/:id', (req, reply) => { if (!a(req, reply)) return; const id = Number((req.params as { id: string }).id); reply.send(store.competencies.find((c) => c.id === id) ?? { message: 'Не найдено' }); });
  app.post('/api/competencies/copy', (req, reply) => { if (!a(req, reply)) return; reply.send({ id: store.id(), message: 'Скопировано' }); });
  app.get('/api/skills', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.skills }); });
  app.get('/api/skills/:id', (req, reply) => { if (!a(req, reply)) return; const id = Number((req.params as { id: string }).id); reply.send(store.skills.find((s) => s.id === id) ?? { message: 'Не найдено' }); });
}
