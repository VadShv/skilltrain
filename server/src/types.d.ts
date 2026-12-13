declare module 'stun' {
  import type { EventEmitter } from 'node:events';
  export interface StunServer extends EventEmitter {
    listen(port: number, host?: string, callback?: () => void): void;
    close(callback?: () => void): void;
    on(event: 'error', listener: (err: Error) => void): this;
    on(event: 'listening', listener: () => void): this;
  }
  export function createServer(options?: { type?: 'udp4' | 'udp6'; socket?: unknown }): StunServer;
  export function createMessage(): unknown;
}

declare module 'ws' {
  import type { EventEmitter } from 'node:events';
  import type { Server as HttpServer, IncomingMessage } from 'node:http';
  export class WebSocket extends EventEmitter {
    send(data: string | Buffer | Uint8Array, callback?: (err?: Error) => void): void;
    close(code?: number, reason?: string | Buffer): void;
    on(event: 'message', listener: (data: Buffer, isBinary: boolean) => void): this;
    on(event: 'close', listener: (code: number, reason: Buffer) => void): this;
    on(event: 'error', listener: (err: Error) => void): this;
    on(event: string, listener: (...args: unknown[]) => void): this;
  }
  export class WebSocketServer extends EventEmitter {
    constructor(options?: { noServer?: boolean; server?: HttpServer; path?: string });
    handleUpgrade(req: IncomingMessage, socket: unknown, head: Buffer, callback: (ws: WebSocket) => void): void;
    on(event: 'connection', listener: (ws: WebSocket, req: IncomingMessage) => void): this;
    on(event: 'error', listener: (err: Error) => void): this;
    on(event: string, listener: (...args: unknown[]) => void): this;
    close(callback?: () => void): void;
  }
}
