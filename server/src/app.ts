import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { readFileSync } from 'node:fs';
import type { Config } from './config.ts';
import { registerWeb } from './web.ts';
import { registerApi } from './api/registry.ts';
import { setupWebSocket } from './websocket.ts';
import { setupStun } from './stun.ts';
import { setupVoiceSession } from './voice-session.ts';
import { setupLiveKitProxy } from './livekit-proxy.ts';

export async function buildApp(config: Config): Promise<FastifyInstance> {
  const { default: Fastify } = await import('fastify');
  const httpsOptions = config.tlsCert && config.tlsKey
    ? { https: { key: readFileSync(config.tlsKey), cert: readFileSync(config.tlsCert) } }
    : {};
  const app = Fastify({ trustProxy: true, logger: { level: 'info' }, ...httpsOptions });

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
  await app.register(import('@fastify/multipart'));
  await registerWeb(app, config.webDir, config.publicUrl);
  setupWebSocket(app);
  setupStun(app);
  setupVoiceSession(app, config.referenceDir);
  setupLiveKitProxy(app);

  return app;
}
