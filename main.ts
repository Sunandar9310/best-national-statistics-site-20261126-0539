// AngkaNusa — Indonesia in Numbers: the entry program (Node 22, stdlib only).
//
// It hands the static site in: copies app/ and screenshots/ from beside this
// file into the output directory and writes /output/dossier.json with the
// kit's vendored library, so the judge reads exactly the site that ships.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The program refuses to write a dossier it knows the gate would refuse:
// wrong number of screenshots, an oversized screenshot, or an app/ past its
// caps. It writes the same bytes on every run: no timestamps, no randomness,
// files copied in sorted order.

import { cp, mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SCREENSHOT_LIMIT = 4;
const SCREENSHOT_MIN = 3;
const SCREENSHOT_MAX_BYTES = 262144; // 256 KiB, the gate's cap
const APP_MAX_FILES = 993;
const APP_MAX_BYTES = 16777216; // 16 MiB, the gate's cap

async function countApp(dir) {
  let files = 0;
  let bytes = 0;
  const entries = (await readdir(dir, { withFileTypes: true })).sort((a, b) =>
    a.name.localeCompare(b.name));
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const sub = await countApp(path);
      files += sub.files;
      bytes += sub.bytes;
    } else if (entry.isFile()) {
      files += 1;
      bytes += (await stat(path)).size;
    } else {
      throw new Error('app/ holds a non-file entry: ' + path);
    }
  }
  return { files, bytes };
}

async function checkScreenshots(dir) {
  const names = (await readdir(dir)).sort();
  const shots = names.filter((n) => !n.startsWith('.'));
  if (shots.length < SCREENSHOT_MIN || shots.length > SCREENSHOT_LIMIT) {
    throw new Error('screenshots/ must hold 3 or 4 images, found ' + shots.length);
  }
  for (const name of shots) {
    const ext = extname(name).toLowerCase();
    if (ext !== '.png' && ext !== '.jpg' && ext !== '.jpeg') {
      throw new Error('screenshot is not a PNG or JPEG: ' + name);
    }
    const size = (await stat(join(dir, name))).size;
    if (size > SCREENSHOT_MAX_BYTES) {
      throw new Error('screenshot over 256 KiB: ' + name + ' (' + size + ' bytes)');
    }
  }
  return shots;
}

async function handIn() {
  const appDir = join(here, 'app');
  const shotsDir = join(here, 'screenshots');

  const app = await countApp(appDir);
  if (app.files > APP_MAX_FILES) {
    throw new Error('app/ holds ' + app.files + ' files, over the 993 cap');
  }
  if (app.bytes > APP_MAX_BYTES) {
    throw new Error('app/ is ' + app.bytes + ' bytes, over the 16 MiB cap');
  }
  const shots = await checkScreenshots(shotsDir);

  await mkdir(out, { recursive: true });
  await cp(appDir, join(out, 'app'), { recursive: true });
  await mkdir(join(out, 'screenshots'), { recursive: true });
  await cp(shotsDir, join(out, 'screenshots'), { recursive: true });

  // The scorer rebuilds the dossier with the same library and compares it
  // byte for byte, so these options are the gate's own caps, not a choice.
  const dossier = buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  await writeFile(join(out, 'dossier.json'), dossier);

  console.log(
    'AngkaNusa handed in: app/ ' + app.files + ' files, ' + app.bytes +
    ' bytes; ' + shots.length + ' screenshots; dossier ' + dossier.length + ' bytes.',
  );
}

await handIn();
