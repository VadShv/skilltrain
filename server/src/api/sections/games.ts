import type { FastifyInstance } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';
import { paged } from './shared.ts';

export function registerGames(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  app.get('/api/games', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send(paged(store.games, req)); });
  app.get('/api/games/list', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send(paged(store.games, req)); });
  app.get('/api/games/my', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send(paged(store.games, req)); });
  app.get('/api/games/my/history', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: store.games.filter((g) => g.status === 'finished') }); });
  app.get('/api/games/my/summary', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ total: store.games.length, finished: store.games.filter((g) => g.status === 'finished').length, active: store.games.filter((g) => g.status === 'active').length }); });
  app.get('/api/games/statuses', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send(['scheduled', 'active', 'finished', 'cancelled']); });
  app.get('/api/games/staff', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/staff/summary', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ total: 0 }); });
  app.get('/api/games/expert/evaluated', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/expert/organization', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/expert/organization/scenarios', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: store.scenarios }); });
  app.get('/api/games/expert/queue', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/expert/scenarios', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: store.scenarios }); });
  app.get('/api/games/expert/summary', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ total: 0 }); });
  app.get('/api/games/observer/current', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/observer/past', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/knowledge-base', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/library', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/library/documents', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/library/scorm', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/library/scorm-tiles', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/library/video', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/library/video-tiles', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/games/scenarios/list', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: store.scenarios }); });
  app.post('/api/games/scenarios/add', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ id: store.id(), message: 'Создано' }); });
  app.post('/api/games/import', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ message: 'Импорт выполнен' }); });
  app.post('/api/games/import-ai', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ message: 'AI-импорт выполнен' }); });
  app.get('/api/games/schedule-start-time', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ available: true }); });
  app.post('/api/games/set-start-time', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ message: 'Время установлено' }); });
  app.get('/api/games/target-preview', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ preview: null }); });
  app.get('/api/games/:id', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    const id = (req.params as { id: string }).id;
    const g = store.games.find((x) => String(x.id) === id);
    if (!g) return reply.code(404).send({ message: 'Игра не найдена' });
    reply.send(g);
  });
  app.get('/api/games/:id/preparation', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    const id = (req.params as { id: string }).id;
    reply.send({ gameId: id, preparationNotes: null, description: { type: 'doc', content: [{ type: 'paragraph', attrs: { textAlign: 'left' } }] } });
  });
  app.get('/api/games/:id/scenario', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    const id = (req.params as { id: string }).id;
    const g = store.games.find((x) => String(x.id) === id);
    if (g && store.scenarios.find((s) => s.id === g.scenarioId)) {
      reply.send(store.scenarios.find((s) => s.id === g.scenarioId));
    } else {
      reply.send({ settings: { min_players: 2, max_players: 2, preparation_time: 0, protocol_time: 60, game_duration: 15, auto_show_results: true, is_team: false, is_camera_required: true, is_self_rated: true, is_each_other_rated: false, is_expert_rated: true, is_ai_rated: true } });
    }
  });
}
