import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerVoiceAgent(app: FastifyInstance, _ctx: ApiCtx, deps: SectionDeps): void {
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, _ctx);
  app.get('/api/voice-agent/connection-events', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/voice-agent/dialog-entry', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/voice-agent/session-errors', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
}
