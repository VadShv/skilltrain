import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerLibrary(app: FastifyInstance, _ctx: ApiCtx, deps: SectionDeps): void {
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, _ctx);
  app.get('/api/library', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/library/all', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/library/catalog', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/library/folders', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/library/linked-materials', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/library/materials', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/library-documents', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/library-documents/all', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/knowledge-base', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/knowledge-base/for-scenario', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
}
