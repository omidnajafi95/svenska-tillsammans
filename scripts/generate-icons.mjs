/**
 * Generates the PWA icons as real PNG files, with no image library.
 *
 * Run with:  npm run icons
 *
 * The artwork is two overlapping speech bubbles - one Persian-warm cream, one
 * sage - on the app's terracotta. It is drawn with signed-distance functions so
 * it scales to any size, and encoded as a minimal PNG (IHDR + IDAT + IEND)
 * using Node's built-in zlib.
 *
 * Change COLORS or the draw() function and re-run to restyle the icon.
 */

import { deflateSync } from 'node:zlib';
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

const COLORS = {
  bg: [207, 109, 75, 255], // clay-500
  bubbleA: [251, 249, 245, 255], // sand-50
  bubbleB: [161, 192, 164, 255], // sage-300
};

/* ------------------------------ PNG encoding ------------------------------ */

const CRC_TABLE = (() => {
  const table = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c;
  }
  return table;
})();

function crc32(buffer) {
  let c = 0xffffffff;
  for (let i = 0; i < buffer.length; i++) c = CRC_TABLE[(c ^ buffer[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  const typeAndData = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(typeAndData), 0);
  return Buffer.concat([length, typeAndData, crc]);
}

/** rgba: Uint8Array of width*height*4. */
function encodePng(width, height, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // colour type: RGBA
  ihdr[10] = 0; // deflate
  ihdr[11] = 0; // adaptive filtering
  ihdr[12] = 0; // no interlace

  // Each scanline is prefixed with filter type 0 (none).
  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    Buffer.from(rgba.buffer, y * stride, stride).copy(raw, y * (stride + 1) + 1);
  }

  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

/* -------------------------------- drawing -------------------------------- */

/** Distance from point to a rounded rectangle, negative inside. */
function roundedRectDistance(px, py, cx, cy, halfW, halfH, radius) {
  const dx = Math.abs(px - cx) - (halfW - radius);
  const dy = Math.abs(py - cy) - (halfH - radius);
  const outside = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  return outside + Math.min(Math.max(dx, dy), 0) - radius;
}

function circleDistance(px, py, cx, cy, radius) {
  return Math.hypot(px - cx, py - cy) - radius;
}

/** Alpha coverage for an SDF, smoothed over roughly one pixel. */
function coverage(distance, feather) {
  if (distance <= -feather) return 1;
  if (distance >= feather) return 0;
  return 0.5 - distance / (2 * feather);
}

function blend(dst, i, color, alpha) {
  if (alpha <= 0) return;
  const a = Math.min(1, alpha);
  for (let c = 0; c < 3; c++) {
    dst[i + c] = Math.round(dst[i + c] * (1 - a) + color[c] * a);
  }
  dst[i + 3] = Math.round(dst[i + 3] * (1 - a) + color[3] * a);
}

/**
 * @param {number} size    pixel size of the square icon
 * @param {boolean} maskable  full-bleed background (no rounded corners), and
 *                            artwork shrunk into the safe zone
 */
function draw(size, maskable) {
  const rgba = new Uint8Array(size * size * 4); // transparent
  const feather = 0.8;
  const s = size / 512; // everything below is authored at 512

  // Maskable icons are cropped to a circle by the launcher, so the artwork
  // must stay inside the middle 80 %.
  const artScale = maskable ? 0.78 : 1;
  const center = size / 2;

  const bgRadius = maskable ? 0 : 112 * s;
  const bgHalf = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      const px = x + 0.5;
      const py = y + 0.5;

      // Background
      const bgDistance = maskable
        ? -1
        : roundedRectDistance(px, py, center, center, bgHalf, bgHalf, bgRadius);
      blend(rgba, i, COLORS.bg, coverage(bgDistance, feather));

      // Helper to map authored 512-space coordinates into the current icon.
      const map = (v) => center + (v - 256) * s * artScale;
      const scale = (v) => v * s * artScale;

      // Big cream speech bubble
      const bubbleA = Math.min(
        roundedRectDistance(px, py, map(228), map(228), scale(132), scale(104), scale(46)),
        // the little tail
        circleDistance(px, py, map(150), map(342), scale(30)),
      );
      blend(rgba, i, COLORS.bubbleA, coverage(bubbleA, feather));

      // Smaller sage bubble, overlapping bottom-right
      const bubbleB = Math.min(
        roundedRectDistance(px, py, map(322), map(330), scale(96), scale(74), scale(34)),
        circleDistance(px, py, map(384), map(408), scale(22)),
      );
      blend(rgba, i, COLORS.bubbleB, coverage(bubbleB, feather));
    }
  }

  return rgba;
}

/* --------------------------------- main ---------------------------------- */

mkdirSync(OUT_DIR, { recursive: true });

const targets = [
  { file: 'icon-192.png', size: 192, maskable: false },
  { file: 'icon-512.png', size: 512, maskable: false },
  { file: 'icon-180.png', size: 180, maskable: false }, // apple-touch-icon
  { file: 'icon-maskable-512.png', size: 512, maskable: true },
];

for (const target of targets) {
  const rgba = draw(target.size, target.maskable);
  const png = encodePng(target.size, target.size, rgba);
  writeFileSync(join(OUT_DIR, target.file), png);
  console.log(`wrote public/${target.file} (${target.size}x${target.size}, ${png.length} bytes)`);
}
