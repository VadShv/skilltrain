import type { FastifyInstance } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerAnalytics(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const auth = (req: import('fastify').FastifyRequest, reply: import('fastify').FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/analytics', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/competence/top-players', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: store.users.slice(0, 10).map((u) => ({ id: u.id, name: u.name, score: u.rating })) }); });
  app.get('/api/analytics/competence/games-players', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/competence/skills-players', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/department-aggregation', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/employee-comparison', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/engagement', (req, reply) => { if (!auth(req, reply)) return; reply.send({ value: 68, trend: 'up' }); });
  app.get('/api/analytics/evaluator-consistency', (req, reply) => { if (!auth(req, reply)) return; reply.send({ value: 0.82 }); });
  app.get('/api/analytics/progress-over-time', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/reports', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/reports/batch', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/reports/batch/archive', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/reports/candidates', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/score-distribution', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/skill-gap-heatmap', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/analytics/tours', (req, reply) => { if (!auth(req, reply)) return; reply.send({ data: store.tours }); });
  app.get('/api/analytics/tours/export', (req, reply) => { if (!auth(req, reply)) return; reply.header('Content-Type', 'text/csv').send('id,title\n'); });
}
