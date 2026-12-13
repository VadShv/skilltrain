import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerStatistics(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/statistics', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/activity-calendar', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/competence-progress', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/evaluation-gap', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/get-player-skill-trend', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/get-player-summary', (req, reply) => { if (!a(req, reply)) return; reply.send({ games: 0, avgScore: 0, competencies: [] }); });
  app.get('/api/statistics/improvement-velocity', (req, reply) => { if (!a(req, reply)) return; reply.send({ value: 0 }); });
  app.get('/api/statistics/last-games-effectiveness', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/peer-percentile', (req, reply) => { if (!a(req, reply)) return; reply.send({ value: 50 }); });
  app.get('/api/statistics/played-competencies', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/player-radar-data', (req, reply) => { if (!a(req, reply)) return; reply.send({ labels: [], series: [] }); });
  app.get('/api/statistics/reports', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/session-history', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/strengths-weaknesses', (req, reply) => { if (!a(req, reply)) return; reply.send({ strengths: [], weaknesses: [] }); });
  app.get('/api/statistics/users-ranking-by-competence/:competenceId', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/statistics/users-ranking-by-competence/export', (req, reply) => { if (!a(req, reply)) return; reply.header('Content-Type', 'text/csv').send(''); });
}
