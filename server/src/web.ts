import { readFileSync, existsSync } from 'node:fs';
import { resolve, extname, basename } from 'node:path';
import type { FastifyInstance } from 'fastify';
import fastifyStatic from '@fastify/static';

const ORIGIN = 'https://astra.skillstrainer.ru';

export function patchedIndexHtml(webDir: string, publicUrl: string): string {
  let html = readFileSync(resolve(webDir, 'index.html'), 'utf8');
  html = html.replaceAll(ORIGIN, '');
  html = html.replaceAll('href="/loader.css', 'href="/loader.css');
  html = html.replaceAll('/build/assets/', '/assets/');
  html = html.replaceAll('/ru/', '/ru/');
  // Inject locale fix + voice STT/TTS bridge
  const scripts = '<script src="/locale-fix.js"></script><script src="/voice-bridge.js"></script>';
  if (!html.includes('locale-fix.js')) {
    html = html.replace('</head>', scripts + '</head>');
  }
  return html;
}

const MIME: Record<string, string> = {
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

export async function registerWeb(app: FastifyInstance, webDir: string, publicUrl: string): Promise<void> {
  const indexHtml = patchedIndexHtml(webDir, publicUrl);

  await app.register(fastifyStatic, {
    root: webDir,
    prefix: '/',
    decorateReply: false,
  });

  app.get('/loader.css', (_req, reply) => {
    const css = readFileSync(resolve(webDir, 'loader.css'), 'utf8');
    reply.type('text/css; charset=utf-8').send(css);
  });

  app.get('/', (_req, reply) => {
    reply.type('text/html; charset=utf-8').send(indexHtml);
  });

  app.setNotFoundHandler((req, reply) => {
    const url = req.url.split('?')[0]!;
    if (url.startsWith('/api/') || url.startsWith('/sanctum/') || url.startsWith('/broadcasting/')) {
      return reply.code(404).send({ message: 'Not found', url });
    }
    if (url.startsWith('/assets/') || url.startsWith('/ru/') || url.startsWith('/build/')) {
      const rel = url.replace(/^\/build\//, '/assets/');
      const path = resolve(webDir, rel.slice(1));
      if (existsSync(path)) {
        return reply.type(MIME[extname(path)] ?? 'application/octet-stream').send(readFileSync(path));
      }
    }
    reply.type('text/html; charset=utf-8').send(indexHtml);
  });
}
