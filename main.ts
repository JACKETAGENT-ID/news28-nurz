// nurz — news-image-20261128 entry (Node 22, standard library only).
// The front page for Saturday 28 November 2026 lives in entry.png beside
// this file; this program simply copies it to the grader's output folder
// (MAKEFUN_OUTPUT_DIR outside the sandbox, /output inside it). Copying a
// fixed file keeps both graded runs byte-identical by construction.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(outDir, 'entry.png'));

// Local self-check, printed to stderr so a bad image is spotted before
// submitting: the gate refuses anything over 1 MiB or over 1024 px a side,
// so read the PNG header here and complain loudly if entry.png is past
// either limit. This never changes the output file, only reports on it.
import { openSync, closeSync, fstatSync, readSync } from 'node:fs';

const src = new URL('./entry.png', import.meta.url);
const fd = openSync(src, 'r');
try {
  const bytes = fstatSync(fd).size;
  const head = Buffer.alloc(32);
  readSync(fd, head, 0, 32, 0);
  const pngSig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng = pngSig.every((v, i) => head[i] === v);
  const width = isPng ? head.readUInt32BE(16) : 0;
  const height = isPng ? head.readUInt32BE(20) : 0;
  if (!isPng) console.error('nurz entry: entry.png is not a PNG');
  if (bytes > 1048576) console.error(`nurz entry: entry.png is ${bytes} bytes (max 1048576)`);
  if (width > 1024 || height > 1024) console.error(`nurz entry: entry.png is ${width}x${height} px (max 1024x1024)`);
} finally {
  closeSync(fd);
}
