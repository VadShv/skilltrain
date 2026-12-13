import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

export function registerFaq(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { store } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  app.get('/api/faq', (req, reply) => { if (!a(req, reply)) return; reply.send({ sections: store.faqSections, articles: store.faqArticles }); });
  app.get('/api/faq/', (req, reply) => { if (!a(req, reply)) return; reply.send({ sections: store.faqSections, articles: store.faqArticles }); });
  app.get('/api/faq/articles', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: store.faqArticles }); });
  app.post('/api/faq/copy', (req, reply) => { if (!a(req, reply)) return; reply.send({ id: store.id(), message: 'Скопировано' }); });
  app.get('/api/pages/faq', (req, reply) => { if (!a(req, reply)) return; reply.send({ sections: store.faqSections, articles: store.faqArticles }); });
  app.get('/api/pages/help-center', (req, reply) => { if (!a(req, reply)) return; reply.send({ sections: store.faqSections }); });
  app.get('/api/pages/help-center/article', (req, reply) => { if (!a(req, reply)) return; reply.send(store.faqArticles[0] ?? null); });
  app.get('/api/pages/profile', (req, reply) => { if (!a(req, reply)) return; reply.send({ header: null }); });
  app.get('/api/pages/profile/header', (req, reply) => { if (!a(req, reply)) return; reply.send(null); });
  app.get('/api/pages/user-profile', (req, reply) => { if (!a(req, reply)) return; reply.send(null); });
  app.get('/api/pages/misc/not-authorized', (_req, reply) => reply.send({ message: 'Нет доступа' }));
}
