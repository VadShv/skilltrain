import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

export interface Config {
  host: string;
  port: number;
  publicUrl: string;
  webDir: string;
  referenceDir: string;
  filesDir: string;
  jwtSecret: Uint8Array;
  demoPassword: string;
  tlsCert: string | null;
  tlsKey: string | null;
}

function env(name: string, fallback: string): string {
  const v = process.env[name];
  return v && v.length > 0 ? v : fallback;
}

export function loadConfig(): Config {
  const port = Number.parseInt(env('ST_PORT', '3360'), 10);
  const publicUrl = env('ST_PUBLIC_URL', `http://localhost:${port}`);
  return {
    host: env('ST_HOST', '0.0.0.0'),
    port,
    publicUrl,
    webDir: resolve(root, 'web'),
    referenceDir: resolve(root, 'data', 'reference'),
    filesDir: resolve(root, 'data', 'files'),
    jwtSecret: new TextEncoder().encode(env('ST_JWT_SECRET', 'skilltrain-clone-dev-secret-change-me')),
    demoPassword: env('ST_DEMO_PASSWORD', 'Germany2026!'),
    tlsCert: env('ST_TLS_CERT', '') || null,
    tlsKey: env('ST_TLS_KEY', '') || null,
  };
}

export function readReference<T>(config: Config, name: string): T | null {
  try {
    return JSON.parse(readFileSync(resolve(config.referenceDir, name), 'utf8')) as T;
  } catch {
    return null;
  }
}
