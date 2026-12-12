import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerAi(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/ai-chat/conversations', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/ai-chat/debrief-sources', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/ai-chat/quota', (req, reply) => { if (!a(req, reply)) return; reply.send({ used: 0, limit: 1000 }); });
  app.get('/api/ai-profiles/appearance-options', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/ai-prompts/search', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.aiPrompts }); });
  app.get('/api/ai-reports/dictionary', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/ai-reports/dictionary/values', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/ai-assistants', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.aiAssistants }); });
  app.get('/api/ai-connectors', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/ai-reports', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
}
