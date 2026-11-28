// Indonesia in Numbers — entry program for the make.fun national statistics
// site bounty (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS
// and JavaScript that a browser opens with no build step and no network. This
// program is the hand-in. It copies app/ and screenshots/ into the output
// directory and writes dossier.json there with buildDossier from the vendored
// make.fun library — byte for byte the dossier the scorer rebuilds, which is
// why vendor/makefun-frontend.ts must stay exactly as the kit shipped it.
//
// Run it the way the grader does, or locally with an output override:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's published caps for this bounty: at most 4 screenshots of
// 256 KiB each, at most 993 files and 16 MiB under app/, dossier text
// capped at 160 KiB. Passing them to buildDossier makes it refuse here
// anything the scorer would refuse there.
const GATE_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(root, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(root, 'screenshots');
if (existsSync(shotsDir)) {
  cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

const dossier = buildDossier(outputDir, GATE_CAPS);
writeFileSync(join(outputDir, 'dossier.json'), dossier);
