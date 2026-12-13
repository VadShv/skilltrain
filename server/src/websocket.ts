import { WebSocketServer } from 'ws';
import type { Server } from 'node:http';
import type { FastifyInstance } from 'fastify';

const PUSHER_KEY = 'v2lnf5ejsssucl8ohi8o';

interface ClientState {
  channels: Map<string, string>;
}

export function setupWebSocket(app: FastifyInstance): void {
  const server = app.server as Server;
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (req, socket, head) => {
    const url = new URL(req.url ?? '', `http://${req.headers.host ?? 'localhost'}`);
    if (url.pathname.startsWith(`/app/${PUSHER_KEY}`) || url.pathname === '/app/') {
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit('connection', ws, req);
      });
    }
    // Don't destroy - let other handlers process
  });

  wss.on('connection', (ws) => {
    const state: ClientState = { channels: new Map() };
    app.log.info('WebSocket client connected');

    ws.on('message', (data) => {
      try {
        const msg = JSON.parse(data.toString());
        handlePusherMessage(ws, msg, state, app);
      } catch {
        // ignore non-JSON
      }
    });

    ws.on('close', () => {
      app.log.info({ channels: state.channels.size }, 'WebSocket client disconnected');
    });

    ws.on('error', () => { /* ignore */ });
  });
}

function handlePusherMessage(ws: import('ws').WebSocket, msg: { event?: string; data?: Record<string, unknown>; channel?: string }, state: ClientState, app: FastifyInstance): void {
  const event = msg.event ?? '';

  switch (event) {
    case 'pusher:subscribe': {
      const channel = (msg.data?.channel as string) ?? '';
      state.channels.set(channel, 'subscribed');
      ws.send(JSON.stringify({
        event: 'pusher:subscription_succeeded',
        channel,
        data: {},
      }));
      app.log.debug({ channel }, 'WS subscribe');
      break;
    }

    case 'pusher:unsubscribe': {
      const channel = (msg.data?.channel as string) ?? '';
      state.channels.delete(channel);
      app.log.debug({ channel }, 'WS unsubscribe');
      break;
    }

    case 'pusher:ping': {
      ws.send(JSON.stringify({ event: 'pusher:pong', data: {} }));
      break;
    }

    case 'pusher:user-auth': {
      ws.send(JSON.stringify({
        event: 'pusher:user-auth-succeeded',
        data: { user_data: JSON.stringify({ id: 'clone-user' }) },
      }));
      break;
    }

    default: {
      // Echo back unknown events for client-triggered events
      if (event.startsWith('client-')) {
        const channel = msg.channel ?? '';
        ws.send(JSON.stringify({
          event,
          channel,
          data: msg.data ?? {},
        }));
      }
    }
  }
}
