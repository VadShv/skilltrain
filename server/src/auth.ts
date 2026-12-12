import { SignJWT, jwtVerify } from 'jose';
import type { Config } from './config.ts';

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'employee' | 'expert' | 'observer';
  organizationId: number;
  avatar?: string | null;
}

const alg = 'HS256';

export async function issueToken(config: Config, user: AuthUser): Promise<string> {
  return new SignJWT({ ...user })
    .setProtectedHeader({ alg })
    .setIssuedAt()
    .setIssuer(config.publicUrl)
    .setAudience('skilltrain')
    .setSubject(String(user.id))
    .setExpirationTime('7d')
    .sign(config.jwtSecret);
}

export async function verifyToken(config: Config, token: string): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, config.jwtSecret, {
      issuer: config.publicUrl,
      audience: 'skilltrain',
    });
    return payload as unknown as AuthUser;
  } catch {
    return null;
  }
}

export const DEMO_USERS: AuthUser[] = [
  { id: 1, name: 'Админ Астра', email: 'admin@example.com', role: 'admin', organizationId: 1 },
  { id: 2, name: 'Менеджер Астра', email: 'manager@example.com', role: 'manager', organizationId: 1 },
  { id: 3, name: 'Сотрудник Астра', email: 'employee@example.com', role: 'employee', organizationId: 1 },
  { id: 4, name: 'Эксперт Астра', email: 'expert@example.com', role: 'expert', organizationId: 1 },
  { id: 5, name: 'Наблюдатель Астра', email: 'observer@example.com', role: 'observer', organizationId: 1 },
];
