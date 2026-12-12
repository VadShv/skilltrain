import type { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import type { ApiCtx } from '../registry.ts';
import type { AuthUser } from '../../auth.ts';

export interface SectionDeps {
  requireAuth: (req: FastifyRequest, reply: FastifyReply, ctx: ApiCtx) => AuthUser | null;
}

export function ok(reply: FastifyReply, data: unknown): void {
  reply.send(data);
}

export function paged<T>(items: T[], req: FastifyRequest): { data: T[]; total: number; per_page: number; current_page: number } {
  const url = new URL(`http://x${req.url}`);
  const page = Math.max(1, Number(url.searchParams.get('page') ?? '1'));
  const perPage = Math.max(1, Number(url.searchParams.get('per_page') ?? url.searchParams.get('perPage') ?? '15'));
  const start = (page - 1) * perPage;
  return { data: items.slice(start, start + perPage), total: items.length, per_page: perPage, current_page: page };
}
