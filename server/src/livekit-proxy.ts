import type { FastifyInstance } from 'fastify';
import { WebSocketServer, WebSocket } from 'ws';
import { createHmac, randomUUID } from 'node:crypto';

const LIVEKIT_URL = 'ws://127.0.0.1:7880';
const LIVEKIT_API_KEY = 'APIkeySecret';
const LIVEKIT_API_SECRET = 'secret1234567890123456789012345678901234567890';

function base64url(data: string | Buffer): string {
  return Buffer.from(data).toString('base64url');
}

function createLiveKitToken(roomName: string, identity: string): string {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  const payload = {
    iss: LIVEKIT_API_KEY,
    sub: identity,
    aud: 'livekit',
    nbf: now,
    exp: now + 3600,
    video: {
      room: roomName,
      roomJoin: true,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    },
    sid: randomUUID(),
  };
  const headerEncoded = base64url(JSON.stringify(header));
  const payloadEncoded = base64url(JSON.stringify(payload));
  const data = `${headerEncoded}.${payloadEncoded}`;
  const signature = createHmac('sha256', LIVEKIT_API_SECRET).update(data).digest('base64url');
  return `${data}.${signature}`;
}

export function setupLiveKitProxy(app: FastifyInstance): void {
  const wss = new WebSocketServer({ noServer: true });

  app.server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url ?? '', `http://${req.headers.host}`);
    if (url.pathname.startsWith('/livekit')) {
      wss.handleUpgrade(req, socket, head, (ws) => {
        const targetUrl = LIVEKIT_URL + url.pathname.replace('/livekit', '') + url.search;
        const targetWs = new WebSocket(targetUrl);
        targetWs.on('open', () => {
          ws.on('message', (data) => targetWs.send(data));
          targetWs.on('message', (data) => ws.send(data));
          ws.on('close', () => targetWs.close());
          targetWs.on('close', () => ws.close());
          ws.on('error', () => targetWs.close());
          targetWs.on('error', () => ws.close());
        });
        targetWs.on('error', () => {
          ws.close();
        });
      });
    }
  });
}

export function generateLiveKitToken(gameId: string): { url: string; token: string; session_id: string } {
  const roomName = `game-${gameId}`;
  const identity = `player-${randomUUID()}`;
  const token = createLiveKitToken(roomName, identity);
  const session_id = randomUUID();
  return {
    url: `wss://${typeof window !== 'undefined' ? window.location.hostname : '176.108.250.112'}:3360/livekit`,
    token,
    session_id,
  };
}
