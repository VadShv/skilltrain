import type { FastifyInstance } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerAccount(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  app.get('/api/account', (req, reply) => {
    const user = deps.requireAuth(req, reply, ctx);
    if (!user) return;
    reply.send({
      id: user.id, name: user.name, email: user.email, role: user.role,
      avatar: user.avatar ?? null, language: 'ru', timezone: 'Europe/Moscow',
      two_factor_enabled: false, email_verified_at: '2026-12-01T00:00:00Z',
    });
  });
  app.post('/api/account/change-password', (_req, reply) => reply.send({ message: 'Пароль изменён' }));
  app.post('/api/account/avatar', (_req, reply) => reply.send({ message: 'Аватар обновлён', avatar: null }));
  app.post('/api/account/language', (req, reply) => reply.send({ language: (req.body as { language?: string })?.language ?? 'ru' }));
  app.get('/api/account/two-factor', (_req, reply) => reply.send({ enabled: false, methods: [] }));
  app.post('/api/account/two-factor', (_req, reply) => reply.send({ enabled: true }));
  app.delete('/api/account/two-factor', (_req, reply) => reply.send({ enabled: false }));
  app.get('/api/account/authenticators', (_req, reply) => reply.send({ data: [] }));
  app.get('/api/account/authenticators/recovery-codes', (_req, reply) => reply.send({ codes: [] }));
}
