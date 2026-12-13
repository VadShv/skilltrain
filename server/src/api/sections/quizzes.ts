import type { FastifyInstance } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';
import { paged } from './shared.ts';

export function registerQuizzes(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  app.get('/api/quizzes', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send(paged(store.quizzes, req)); });
  app.get('/api/quizzes/my', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.code(404).send({ message: 'Not found' }); });
  app.get('/api/quizzes/skills', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: store.skills }); });
  app.get('/api/quizzes/new/edit', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ id: null, title: '', questions: [] }); });
  app.get('/api/quizzes/generations', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send({ data: [] }); });
  app.get('/api/quizzes/generations/current', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.send(null); });
  app.get('/api/quizzes/:id', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    const id = Number((req.params as { id: string }).id);
    const q = store.quizzes.find((x) => x.id === id);
    if (!q) return reply.code(404).send({ message: 'Тест не найден' });
    reply.send(q);
  });
  app.get('/api/quizzes/:id/edit', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    const id = Number((req.params as { id: string }).id);
    const q = store.quizzes.find((x) => x.id === id);
    reply.send(q ?? { message: 'Тест не найден' });
  });
  app.get('/api/quizzes/:id/draft', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send({ id: Number((req.params as { id: string }).id), title: '', questions: [] });
  });
  app.get('/api/quizzes/:id/attempts/:attemptId', (req, reply) => {
    if (!deps.requireAuth(req, reply, ctx)) return;
    reply.send({ id: (req.params as { attemptId: string }).attemptId, status: 'finished', score: 0, answers: [] });
  });
  app.get('/api/quiz-results/export', (req, reply) => { if (!deps.requireAuth(req, reply, ctx)) return; reply.header('Content-Type', 'text/csv').send('id,quiz,user,score\n'); });
}
