import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { Config } from './config.ts';
import { registerWeb } from './web.ts';
import { registerApi } from './api/registry.ts';

export async function buildApp(config: Config): Promise<FastifyInstance> {
  const { default: Fastify } = await import('fastify');
  const app = Fastify({ trustProxy: true, logger: { level: 'info' } });

  app.addHook('onRequest', (req, reply, done) => {
    const origin = req.headers.origin;
    if (origin) reply.header('Access-Control-Allow-Origin', origin);
    reply.header('Access-Control-Allow-Credentials', 'true');
    reply.header('Access-Control-Allow-Headers', 'Authorization, Content-Type, X-XSRF-TOKEN, X-Requested-With, Accept');
    reply.header('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') return reply.code(204).send();
    done();
  });

  app.addHook('onRequest', (req, reply, done) => {
    reply.header('X-Frame-Options', 'SAMEORIGIN');
    reply.header('X-Content-Type-Options', 'nosniff');
    reply.header('X-Robots-Tag', 'noindex, nofollow, noarchive');
    done();
  });

  await registerApi(app, config);
  await registerWeb(app, config.webDir, config.publicUrl);

  return app;
}
