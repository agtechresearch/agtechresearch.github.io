import { existsSync, readFileSync } from 'node:fs';

const dimensionCache = new Map<string, { width: number; height: number }>();

const matchesAscii = (
  buf: Uint8Array,
  offset: number,
  expected: string
): boolean => {
  if (offset + expected.length > buf.length) return false;
  for (let i = 0; i < expected.length; i++) {
    if (buf[offset + i] !== expected.charCodeAt(i)) return false;
  }
  return true;
};

const readUInt16LE = (buf: Uint8Array, offset: number): number =>
  buf[offset] | (buf[offset + 1] << 8);

const readUInt32LE = (buf: Uint8Array, offset: number): number =>
  (buf[offset] |
    (buf[offset + 1] << 8) |
    (buf[offset + 2] << 16) |
    (buf[offset + 3] << 24)) >>>
  0;

export function getPublicImageDimensions(
  publicSrc: string
): { width: number; height: number } | undefined {
  if (!publicSrc || !publicSrc.startsWith('/')) return undefined;
  const cached = dimensionCache.get(publicSrc);
  if (cached) return cached;

  const fileUrl = new URL(`../../public${publicSrc}`, import.meta.url);
  if (!existsSync(fileUrl)) return undefined;

  const buf = readFileSync(fileUrl);

  // PNG: bytes 16..23 contain big-endian width & height in IHDR
  if (
    buf.length >= 24 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47
  ) {
    const dims = {
      width: buf.readUInt32BE(16),
      height: buf.readUInt32BE(20),
    };
    dimensionCache.set(publicSrc, dims);
    return dims;
  }

  // JPEG: scan SOF0..SOF15 markers (excluding DHT 0xC4, JPG 0xC8, DAC 0xCC)
  if (buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      if (marker === 0xff) {
        offset++;
        continue;
      }
      if (
        marker >= 0xc0 &&
        marker <= 0xcf &&
        marker !== 0xc4 &&
        marker !== 0xc8 &&
        marker !== 0xcc
      ) {
        const dims = {
          height: buf.readUInt16BE(offset + 5),
          width: buf.readUInt16BE(offset + 7),
        };
        dimensionCache.set(publicSrc, dims);
        return dims;
      }
      if (marker === 0xd9 || marker === 0xda) break;
      const segLen = buf.readUInt16BE(offset + 2);
      if (segLen < 2) break;
      offset += 2 + segLen;
    }
  }

  // WebP: RIFF container ('RIFF'....'WEBP') with VP8X, VP8, or VP8L chunks
  if (
    buf.length >= 20 &&
    matchesAscii(buf, 0, 'RIFF') &&
    matchesAscii(buf, 8, 'WEBP')
  ) {
    let offset = 12;
    while (offset + 8 <= buf.length) {
      const chunkSize = readUInt32LE(buf, offset + 4);
      const payload = offset + 8;

      if (matchesAscii(buf, offset, 'VP8X') && payload + 10 <= buf.length) {
        const dims = {
          width:
            1 +
            (buf[payload + 4] |
              (buf[payload + 5] << 8) |
              (buf[payload + 6] << 16)),
          height:
            1 +
            (buf[payload + 7] |
              (buf[payload + 8] << 8) |
              (buf[payload + 9] << 16)),
        };
        dimensionCache.set(publicSrc, dims);
        return dims;
      }

      if (
        matchesAscii(buf, offset, 'VP8 ') &&
        payload + 10 <= buf.length &&
        buf[payload + 3] === 0x9d &&
        buf[payload + 4] === 0x01 &&
        buf[payload + 5] === 0x2a
      ) {
        const dims = {
          width: readUInt16LE(buf, payload + 6) & 0x3fff,
          height: readUInt16LE(buf, payload + 8) & 0x3fff,
        };
        dimensionCache.set(publicSrc, dims);
        return dims;
      }

      if (
        matchesAscii(buf, offset, 'VP8L') &&
        payload + 5 <= buf.length &&
        buf[payload] === 0x2f
      ) {
        const bits = readUInt32LE(buf, payload + 1);
        const dims = {
          width: (bits & 0x3fff) + 1,
          height: ((bits >>> 14) & 0x3fff) + 1,
        };
        dimensionCache.set(publicSrc, dims);
        return dims;
      }

      offset = payload + chunkSize + (chunkSize & 1);
    }
  }

  return undefined;
}
