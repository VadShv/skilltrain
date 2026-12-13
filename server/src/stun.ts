import { createServer } from 'stun';
import type { FastifyInstance } from 'fastify';

export function setupStun(app: FastifyInstance, port = 3478): void {
  try {
    const server = createServer({ type: 'udp4' });
    server.listen(port, '0.0.0.0', () => {
      app.log.info({ port }, 'STUN server listening');
    });
    server.on('error', (err: Error) => {
      app.log.warn({ err: err.message }, 'STUN server error');
    });
  } catch (err) {
    app.log.warn({ err: String(err) }, 'STUN server not started');
  }
}

export function iceServers(publicHost: string): unknown[] {
  return [
    { urls: `stun:${publicHost}:3478` },
    { urls: `turn:${publicHost}:3478`, username: 'skilltrain', credential: 'skilltrain' },
  ];
}
