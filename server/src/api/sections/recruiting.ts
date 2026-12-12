import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerRecruiting(app: FastifyInstance, _ctx: ApiCtx, deps: SectionDeps): void {
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, _ctx);
  app.get('/api/recruiting/vacancies', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.post('/api/recruiting/invite-recipient-check', (req, reply) => { if (!a(req, reply)) return; reply.send({ valid: true }); });
  app.get('/api/recruiting/candidates/import-template', (req, reply) => { if (!a(req, reply)) return; reply.header('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet').send(Buffer.alloc(0)); });
}
