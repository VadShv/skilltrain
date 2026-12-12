import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerTours(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/tours/all', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.tours }); });
  app.get('/api/tours/championship', (req, reply) => { if (!a(req, reply)) return; reply.send(store.tours.find((t) => t.type === 'championship') ?? null); });
  app.get('/api/tours/championship/table', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
}
