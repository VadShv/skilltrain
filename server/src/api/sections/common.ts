import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerCommon(app: FastifyInstance, _ctx: ApiCtx, deps: SectionDeps): void {
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, _ctx);
  app.get('/api/dashboard/analytics/projects', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/programs/my', (req, reply) => { if (!a(req, reply)) return; reply.code(404).send({ message: 'Not found' }); });
  app.get('/api/progress', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/timeline/v2', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/app-bar/search', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/chat/contacts', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.post('/api/chat/send-message', (req, reply) => { if (!a(req, reply)) return; reply.send({ message: 'Отправлено' }); });
  app.get('/api/evaluations/create-request', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/review', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/uploaded-recordings/upload-url', (req, reply) => { if (!a(req, reply)) return; reply.send({ url: '/api/upload' }); });
  app.get('/api/meeting/get-test-url', (req, reply) => { if (!a(req, reply)) return; reply.send({ url: null }); });
  app.get('/api/voice-agent', (req, reply) => { if (!a(req, reply)) return; reply.send({ enabled: false }); });
}
