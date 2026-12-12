import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerExternal(app: FastifyInstance, _ctx: ApiCtx, deps: SectionDeps): void {
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, _ctx);
  app.get('/api/external-launch/connections', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/external-launch/publications', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/external-launch/journal/events', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/external/v1/play/:token', (req, reply) => { reply.send({ token: (req.params as { token: string }).token, valid: true }); });
}
