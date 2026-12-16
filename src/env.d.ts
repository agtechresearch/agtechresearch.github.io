/// <reference path="../.astro/types.d.ts" />

declare module 'node:fs' {
  interface BinaryBuffer extends Uint8Array {
    readUInt32BE(offset: number): number;
    readUInt16BE(offset: number): number;
  }
  export function existsSync(path: string | URL): boolean;
  export function readFileSync(path: string | URL): BinaryBuffer;
}
