import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerSubscription(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/subscription/plans', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.plans }); });
  app.get('/api/subscription/my-organization', (req, reply) => { if (!a(req, reply)) return; reply.send(store.subscriptions[0] ?? null); });
}
