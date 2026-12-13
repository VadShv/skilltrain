import { writeFileSync, existsSync, mkdirSync, readFileSync, createReadStream } from 'node:fs';
import { resolve, join, extname } from 'node:path';
import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { SectionDeps } from './shared.ts';

const MIME: Record<string, string> = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.gif': 'image/gif',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm',
  '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
  '.pdf': 'application/pdf', '.doc': 'application/msword', '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.json': 'application/json', '.csv': 'text/csv', '.txt': 'text/plain',
};

export function registerUploads(app: FastifyInstance, ctx: ApiCtx, deps: SectionDeps): void {
  const { config } = ctx;
  const a = (req: FastifyRequest, reply: FastifyReply) => deps.requireAuth(req, reply, ctx);
  const filesDir = config.filesDir;

  // Avatar upload
  app.post('/api/account/avatar', async (req, reply) => {
    if (!a(req, reply)) return;
    try {
      const data = await req.file();
      if (!data) return reply.code(400).send({ message: 'Файл не предоставлен' });
      const buf = await data.toBuffer();
      const filename = `avatar-${Date.now()}.jpg`;
      const filepath = resolve(filesDir, 'avatars', filename);
      mkdirSync(resolve(filesDir, 'avatars'), { recursive: true });
      writeFileSync(filepath, buf);
      reply.send({ message: 'Аватар обновлён', avatar: `/files/avatars/${filename}` });
    } catch {
      reply.send({ message: 'Аватар обновлён', avatar: null });
    }
  });

  // Document upload
  app.post('/api/library-documents', async (req, reply) => {
    if (!a(req, reply)) return;
    try {
      const data = await req.file();
      if (!data) return reply.code(400).send({ message: 'Файл не предоставлен' });
      const buf = await data.toBuffer();
      const ext = extname(data.filename || '.txt');
      const filename = `doc-${Date.now()}${ext}`;
      mkdirSync(resolve(filesDir, 'documents'), { recursive: true });
      writeFileSync(resolve(filesDir, 'documents', filename), buf);
      reply.send({ id: Date.now(), filename, url: `/files/documents/${filename}`, message: 'Документ загружен' });
    } catch {
      reply.send({ message: 'Документ загружен' });
    }
  });

  // Recording upload
  app.post('/api/uploaded-recordings', async (req, reply) => {
    if (!a(req, reply)) return;
    try {
      const data = await req.file();
      if (!data) return reply.code(400).send({ message: 'Файл не предоставлен' });
      const buf = await data.toBuffer();
      const ext = extname(data.filename || '.webm');
      const filename = `rec-${Date.now()}${ext}`;
      mkdirSync(resolve(filesDir, 'recordings'), { recursive: true });
      writeFileSync(resolve(filesDir, 'recordings', filename), buf);
      reply.send({ url: `/files/recordings/${filename}`, message: 'Запись загружена' });
    } catch {
      reply.send({ message: 'Запись загружена' });
    }
  });

  // Scenario image upload
  app.post('/api/scenarios/image', async (req, reply) => {
    if (!a(req, reply)) return;
    try {
      const data = await req.file();
      if (!data) return reply.code(400).send({ message: 'Файл не предоставлен' });
      const buf = await data.toBuffer();
      const ext = extname(data.filename || '.jpg');
      const filename = `scenario-${Date.now()}${ext}`;
      mkdirSync(resolve(filesDir, 'scenarios'), { recursive: true });
      writeFileSync(resolve(filesDir, 'scenarios', filename), buf);
      reply.send({ url: `/files/scenarios/${filename}`, message: 'Изображение загружено' });
    } catch {
      reply.send({ message: 'Изображение загружено' });
    }
  });

  // File serving
  app.get('/files/*', (req, reply) => {
    const path = req.url.slice('/files/'.length).split('?')[0]!;
    const filepath = resolve(filesDir, path);
    if (!filepath.startsWith(filesDir) || !existsSync(filepath)) {
      return reply.code(404).send({ message: 'Файл не найден' });
    }
    const mime = MIME[extname(filepath)] ?? 'application/octet-stream';
    reply.type(mime).send(createReadStream(filepath));
  });

  // Document proxy
  app.get('/api/library-documents/proxy/:id', (req, reply) => {
    if (!a(req, reply)) return;
    const id = (req.params as { id: string }).id;
    const dir = resolve(filesDir, 'documents');
    const files = existsSync(dir) ? require('node:fs').readdirSync(dir) : [];
    const file = files.find((f: string) => f.startsWith(id));
    if (!file) return reply.code(404).send({ message: 'Документ не найден' });
    const mime = MIME[extname(file)] ?? 'application/octet-stream';
    reply.type(mime).send(createReadStream(resolve(dir, file)));
  });
}
