import { existsSync, readFileSync } from 'node:fs';

const dimensionCache = new Map<string, { width: number; height: number }>();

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

  return undefined;
}
