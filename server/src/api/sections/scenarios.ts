import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerScenarios(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/scenarios', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.scenarios }); });
  app.get('/api/scenarios/all', (req, reply) => { if (!a(req, reply)) return; reply.send(store.scenarios); });
  app.get('/api/scenarios/all-for-ai', (req, reply) => { if (!a(req, reply)) return; reply.send(store.scenarios); });
  app.get('/api/scenarios/all-public-for-ai', (req, reply) => { if (!a(req, reply)) return; reply.send(store.scenarios.filter((s) => s.isPublic)); });
  app.get('/api/scenarios/all-vs-player', (req, reply) => { if (!a(req, reply)) return; reply.send(store.scenarios); });
  app.get('/api/scenarios/library', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.scenarios }); });
  app.get('/api/scenarios/folders', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.post('/api/scenarios/folders/move', (req, reply) => { if (!a(req, reply)) return; reply.send({ message: 'Перемещено' }); });
  app.post('/api/scenarios/copy', (req, reply) => { if (!a(req, reply)) return; reply.send({ id: store.id(), message: 'Скопировано' }); });
  app.post('/api/scenarios/generate-ai', (req, reply) => { if (!a(req, reply)) return; reply.send({ id: store.id(), message: 'Сценарий сгенерирован' }); });
  app.get('/api/scenarios/generations/current', (req, reply) => { if (!a(req, reply)) return; reply.send(null); });
  app.post('/api/scenarios/image/new', (req, reply) => { if (!a(req, reply)) return; reply.send({ url: null }); });
  app.post('/api/scenarios/optimize-ai-description', (req, reply) => { if (!a(req, reply)) return; reply.send({ description: '' }); });
  app.get('/api/scenarios/protocol-preview', (req, reply) => { if (!a(req, reply)) return; reply.send({ preview: null }); });
  app.get('/api/scenarios/:id', (req, reply) => { if (!a(req, reply)) return; const id = Number((req.params as { id: string }).id); reply.send(store.scenarios.find((s) => s.id === id) ?? { message: 'Не найдено' }); });
  app.get('/api/scenarios/image/:id', (req, reply) => { if (!a(req, reply)) return; reply.send({ url: null, hasImg: false }); });
}
