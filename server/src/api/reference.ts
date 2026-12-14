import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { Config } from '../config.ts';

const ORIGIN = 'https://astra.skillstrainer.ru';

export class ReferenceData {
  private files = new Map<string, unknown>();
  private byPath = new Map<string, unknown>();

  constructor(referenceDir: string) {
    if (!existsSync(referenceDir)) return;
    for (const file of readdirSync(referenceDir)) {
      if (!file.endsWith('.json') || file.startsWith('_')) continue;
      try {
        const data = JSON.parse(readFileSync(resolve(referenceDir, file), 'utf8'));
        this.files.set(file, data);
        const path = file.replace(/\.json$/, '').replace(/__/g, '/');
        this.byPath.set(`/api/${path}`, data);
      } catch {
        // skip invalid
      }
    }
  }

  get(path: string): unknown | undefined {
    return this.byPath.get(path);
  }

  size(): number {
    return this.byPath.size;
  }
}

export async function registerReferenceData(app: FastifyInstance, config: Config): Promise<ReferenceData> {
  const ref = new ReferenceData(config.referenceDir);
  app.log.info({ count: ref.size() }, 'референсные ответы загружены');
  return ref;
}

export function serveReference(ref: ReferenceData, req: FastifyRequest, reply: FastifyReply): boolean {
  const url = req.url.split('?')[0]!;
  let path = url;
  if (!path.startsWith('/api/')) return false;
  if (path.endsWith('/') && path.length > 5) path = path.slice(0, -1);
  let data = ref.get(path);
  if (data !== undefined) {
    reply.send(data);
    return true;
  }
  const parts = path.split('/').filter(Boolean);
  for (let i = parts.length - 1; i >= 2; i--) {
    const generic = '/' + parts.slice(0, i).join('/') + '/' + parts.slice(i + 1).join('/');
    data = ref.get(generic);
    if (data !== undefined) {
      reply.send(data);
      return true;
    }
  }
  return false;
}
