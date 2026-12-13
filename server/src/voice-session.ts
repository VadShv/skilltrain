import { WebSocketServer, WebSocket } from 'ws';
import type { Server } from 'node:http';
import type { FastifyInstance } from 'fastify';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

interface VoiceSession {
  gameId: string;
  messages: { type: string; content: string; timestamp: number }[];
  currentIndex: number;
}

const sessions = new Map<string, VoiceSession>();

function loadDialogue(referenceDir: string, gameId: string): { type: string; content: string; timestamp: number }[] {
  const file = resolve(referenceDir, `voice-agent__game-history__${gameId}.json`);
  if (!existsSync(file)) return [];
  try {
    const data = JSON.parse(readFileSync(file, 'utf8')) as { type: string; content: string; timestamp?: number }[];
    return data.map((m, i) => ({ type: m.type, content: m.content, timestamp: m.timestamp ?? i }));
  } catch { return []; }
}

export function setupVoiceSession(app: FastifyInstance, referenceDir: string): void {
  const server = app.server as Server;
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url ?? '', `http://${req.headers.host ?? 'localhost'}`);
    if (url.pathname.startsWith('/ai-agent/') || url.pathname.startsWith('/voice-session/')) {
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit('connection', ws, req);
      });
    }
  });

  wss.on('connection', (ws: WebSocket, req) => {
    const url = new URL(req.url ?? '', `http://${req.headers.host ?? 'localhost'}`);
    const sessionId = url.pathname.split('/').pop() ?? 'default';
    app.log.info({ sessionId }, 'Voice session WS connected');

    ws.on('message', (data) => {
      try {
        const msg = JSON.parse(data.toString());
        handleVoiceMessage(ws, msg, sessionId, referenceDir, app);
      } catch { /* ignore */ }
    });

    ws.on('close', () => {
      sessions.delete(sessionId);
      app.log.info({ sessionId }, 'Voice session WS closed');
    });

    ws.on('error', () => { /* ignore */ });
  });
}

function handleVoiceMessage(ws: WebSocket, msg: { type?: string; [key: string]: unknown }, sessionId: string, referenceDir: string, app: FastifyInstance): void {
  const type = msg.type ?? '';

  switch (type) {
    case 'start-session': {
      const gameId = String(msg.gameId ?? '');
      const dialogue = loadDialogue(referenceDir, gameId);
      sessions.set(sessionId, { gameId, messages: dialogue, currentIndex: 0 });
      ws.send(JSON.stringify({ type: 'session-started', sessionId, messageCount: dialogue.length }));
      if (dialogue.length > 0 && dialogue[0]?.type === 'ai') {
        ws.send(JSON.stringify({ type: 'ai-message', content: dialogue[0].content, timestamp: 0 }));
      }
      app.log.info({ sessionId, gameId, messages: dialogue.length }, 'Voice session started');
      break;
    }

    case 'user-message': {
      const session = sessions.get(sessionId);
      if (!session) return;
      const userText = String(msg.content ?? '');
      // Find next AI message after current index
      const nextAiIndex = session.messages.findIndex((m, i) => i > session.currentIndex && m.type === 'ai');
      if (nextAiIndex !== -1) {
        session.currentIndex = nextAiIndex;
        const nextAi = session.messages[nextAiIndex];
        if (nextAi) {
          ws.send(JSON.stringify({ type: 'ai-message', content: nextAi.content, timestamp: nextAi.timestamp }));
        }
      } else {
        ws.send(JSON.stringify({ type: 'session-complete' }));
      }
      break;
    }

    case 'sdp-offer': {
      const sdp = String(msg.sdp ?? '');
      ws.send(JSON.stringify({
        type: 'sdp-answer',
        sdp: sdp.replace('a=recvonly', 'a=sendrecv').replace('offer', 'answer'),
      }));
      break;
    }

    case 'ice-candidate': {
      ws.send(JSON.stringify({ type: 'ice-candidate', candidate: msg.candidate }));
      break;
    }

    case 'end-session': {
      sessions.delete(sessionId);
      ws.send(JSON.stringify({ type: 'session-ended' }));
      break;
    }

    case 'ping': {
      ws.send(JSON.stringify({ type: 'pong' }));
      break;
    }
  }
}
