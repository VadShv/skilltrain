import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';
import { generateLiveKitToken } from '../../livekit-proxy.ts';

export function registerVoiceAgent(app: FastifyInstance, _ctx: ApiCtx, deps: SectionDeps): void {
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, _ctx);
  app.get('/api/voice-agent/', (req, reply) => { if (!a(req, reply)) return; reply.send({ enabled: false }); });
  app.get('/api/voice-agent/connection-events', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.post('/api/voice-agent/connection-events', (req, reply) => { if (!a(req, reply)) return; reply.send({ success: true }); });
  app.get('/api/voice-agent/dialog-entry', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.post('/api/voice-agent/dialog-entry', (req, reply) => { if (!a(req, reply)) return; reply.send({ success: true }); });
  app.get('/api/voice-agent/session-errors', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/voice-agent/game-session/:gameId', (req, reply) => { if (!a(req, reply)) return; reply.send({ success: true, duration: 900, time_left: 900, start_time: null, status: 'waiting', ended_at: null, is_processed: false, has_results: false, session_id: null, session_status: null, new_session_screen: true, iceServers: [{ urls: 'stun:176.108.250.112:3478' }, { urls: 'stun:stun.l.google.com:19302' }, { urls: 'turn:openrelay.metered.ca:80', username: 'openrelay', credential: 'openrelay' }, { urls: 'turn:openrelay.metered.ca:443', username: 'openrelay', credential: 'openrelay' }, { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelay', credential: 'openrelay' }] }); });
  app.get('/api/voice-agent/game-state/:gameId', (req, reply) => { if (!a(req, reply)) return; reply.send({ state: 'idle', messages: [] }); });
  app.get('/api/voice-agent/game-history/:gameId', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/voice-agent/session-screen/:gameId', (req, reply) => { if (!a(req, reply)) return; reply.send({ mode: 'training', title: '', description: {}, videos: {}, competence: '', duration: 900, is_camera_required: false, interlocutor: {}, notes: null }); });
  app.get('/api/voice-agent/ai-profile-settings/:gameId', (req, reply) => { if (!a(req, reply)) return; reply.send({ profile: null }); });
  app.post('/api/voice-agent/agent-session/:gameId', (req, reply) => { if (!a(req, reply)) return; const gameId = (req.params as { gameId: string }).gameId; const { url, token, session_id } = generateLiveKitToken(gameId); reply.send({ success: true, session_id, url, token }); });
  app.post('/api/voice-agent/end-session/:sessionId', (req, reply) => { if (!a(req, reply)) return; reply.send({ success: true }); });
  app.put('/api/voice-agent/session-screen/:gameId/notes', (req, reply) => { if (!a(req, reply)) return; reply.code(204).send(); });
  app.get('/api/voice-agent/loop-avatars/:avatarId/v1/transitions.json', (req, reply) => { if (!a(req, reply)) return; reply.send({ transitions: [] }); });
  app.get('/api/voice-agent/loop-avatars/:avatarId/v1/:file', (req, reply) => { if (!a(req, reply)) return; reply.header('Content-Type', 'video/mp4').send(Buffer.alloc(0)); });
  app.get('/api/evaluations/:gameId', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/evaluations/:gameId/get-requests', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/evaluations/:gameId/video-comments', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.get('/api/game-results/:gameId/participant-protocol', (req, reply) => { if (!a(req, reply)) return; reply.send({ protocol: null }); });
  app.get('/api/games/:id/description', (req, reply) => { if (!a(req, reply)) return; reply.send({ description: '' }); });
  app.get('/api/games/:id/poster', (req, reply) => { if (!a(req, reply)) return; reply.send({ poster: null }); });
  app.get('/api/skills/:scenarioId/all', (req, reply) => { if (!a(req, reply)) return; reply.send({ data: [] }); });
  app.post('/broadcasting/auth', (req, reply) => { if (!a(req, reply)) return; const body = req.body as { channel_name?: string; socket_id?: string } | null; reply.send({ auth: 'v2lnf5ejsssucl8ohi8o:clone-auth-' + (body?.socket_id ?? '0') }); });
  app.post('/broadcasting/user-auth', (req, reply) => { if (!a(req, reply)) return; reply.send({ auth: 'v2lnf5ejsssucl8ohi8o:clone-user-auth' }); });
  app.post('/pusher/auth', (req, reply) => { if (!a(req, reply)) return; reply.send({ auth: 'v2lnf5ejsssucl8ohi8o:clone-auth' }); });
}
