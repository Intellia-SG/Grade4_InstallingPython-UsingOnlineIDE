import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { audioMap } from '../src/utils/audioMap.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const AUDIO_DIR = path.join(ROOT, 'public', 'assets', 'audio');

if (!fs.existsSync(AUDIO_DIR)) {
  console.log('No audio directory to clean.');
  process.exit(0);
}

const activeFiles = new Set(Object.values(audioMap).map((url) => path.basename(url)));
let removed = 0;

for (const file of fs.readdirSync(AUDIO_DIR)) {
  if (file.endsWith('.mp3') && !activeFiles.has(file)) {
    fs.unlinkSync(path.join(AUDIO_DIR, file));
    removed += 1;
    console.log(`Removed orphaned audio: ${file}`);
  }
}

console.log(`Cleanup complete. Removed ${removed} orphaned file(s).`);
