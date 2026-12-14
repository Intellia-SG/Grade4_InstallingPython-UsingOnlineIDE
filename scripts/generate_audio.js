import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import { VOICE_ID as DEFAULT_VOICE_ID, MODEL_ID, VOICE_SETTINGS } from '../src/utils/voiceConfig.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

function loadEnvLocal() {
  const envPath = path.join(ROOT, '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^["']|["']$/g, '');
    if (val) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || process.env.ELEVENLABS_API_KEY;
const VOICE_ID = process.env.VITE_ELEVENLABS_VOICE_ID || DEFAULT_VOICE_ID;
const STYLE_SETTINGS = VOICE_SETTINGS;
const FORCE_REGENERATE = process.argv.includes('--force');

const phrases = [
  // Intro (Home Speech Bubble Voice)
  {
    text: "Hey, Explorer! I'm Byte. Today, we're going on an exciting adventure to discover Python, prepare our computer and write our very first program!",
    style: 'statement',
  },
  // Wonder (Hear Voice button only)
  { text: 'Hello, Explorer! Welcome to my coding corner!', style: 'statement' },
  {
    text: 'Have you ever wondered how a computer understands the instructions we give it? I have a little computer, but something is missing. I want to teach it Python! But first, I need to discover how Python gets into a computer and where we can write our code. Will you explore this little mystery with me?',
    style: 'question',
  },
  // Story (Main scene paragraphs for Story Voice)
  {
    text: 'One beautiful morning, Byte had an exciting idea to make a little program that displays messages for his friends. He discovered computers need instructions—so he decided to learn Python, a programming language for giving instructions to computers!',
    style: 'statement',
  },
  {
    text: 'Byte learned that before using an installed Python environment, he needed to install Python on his computer. He visited the official Python website, downloaded the installer, and followed the simple setup steps!',
    style: 'statement',
  },
  {
    text: 'Byte met his friend Pixel writing Python inside a web browser. Pixel explained that an Online IDE is a website-based coding workspace where we write and run Python online—and an internet connection is generally needed!',
    style: 'statement',
  },
  {
    text: 'Byte opened an Online IDE and typed print("Hello, Explorer!") into the code editor. When he clicked the Run button, the output window displayed: Hello, Explorer!',
    style: 'statement',
  },
  {
    text: 'Byte realized both paths open the world of coding: he can install Python directly on his computer, or open an Online IDE in a web browser to write and run Python online. Byte thanked Pixel and smiled!',
    style: 'statement',
  },
  // Simulate (Voice button per mission + Celebration)
  {
    text: "Byte's computer is ready, but Python is not available yet. Click the computer parts below to explore what we need!",
    style: 'statement',
  },
  {
    text: 'Complete each step yourself—click the buttons to safely simulate installing Python!',
    style: 'instruction',
  },
  {
    text: "Pixel says: Let's open an Online IDE! Explore how Python works inside a web browser!",
    style: 'statement',
  },
  {
    text: 'Edit the message inside the quotation marks or pick a quick message, then click Run!',
    style: 'instruction',
  },
  {
    text: 'You did it, Junior Computer Engineer! You prepared a computer, explored Python installation, discovered an Online IDE and ran your first Python program!',
    style: 'celebration',
  },
  // Practice Carnival (Hear Voice on Hub + Voice per mission)
  {
    text: "Byte's Coding Carnival: 10 exciting missions. One coding adventure!",
    style: 'encouragement',
  },
  {
    text: 'Byte has lost his Python tool somewhere on the computer! Can you find it and pack it into his Coding Toolbox?',
    style: 'question',
  },
  {
    text: 'Byte found some computer tools but forgot what they do! Connect each tool to its job.',
    style: 'statement',
  },
  {
    text: 'Byte is ready to install Python, but the steps are all mixed up! Put Steps 1–6 in the right order.',
    style: 'instruction',
  },
  {
    text: 'Byte received three mystery computers! Use your detective magnifying glass to identify Windows, macOS, and Linux.',
    style: 'question',
  },
  {
    text: 'Something is stuck in Byte’s installation machine! Choose the right setup option and finish the virtual install.',
    style: 'statement',
  },
  {
    text: 'Wow! Byte discovered an Online IDE, but his coding workspace is empty! Build it, explore it, and run real Python!',
    style: 'encouragement',
  },
  {
    text: 'Byte mixed up his written Python code and the computer’s answers! Sort every card into the right zone.',
    style: 'instruction',
  },
  {
    text: 'Byte wants to send a message to the computer, but his Python instruction broke into pieces! Snap the blocks together and run 3 levels!',
    style: 'statement',
  },
  {
    text: "Byte's computer is thinking! Read each Python print() command and predict what appears on the screen.",
    style: 'question',
  },
  {
    text: "Oh no! Byte's coding lab has 3 sneaky bugs! Become a Bug Detective, fix each broken line, and earn your Explorer Badge!",
    style: 'question',
  },
  // Reflect (Hear Byte + Final Celebration)
  {
    text: "Wow, Explorer! You have completed your Python adventure. Let's see how many stars and points you collected!",
    style: 'encouragement',
  },
  {
    text: 'You did it, Explorer! You discovered Python, explored an Online IDE and completed your coding adventure!',
    style: 'celebration',
  },
];

function makeFilename(text, index) {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 32);
  const hash = crypto.createHash('md5').update(text).digest('hex').slice(0, 6);
  return `audio_${slug}_${index}_${hash}.mp3`;
}

async function generate() {
  const audioDir = path.join(ROOT, 'public', 'assets', 'audio');
  fs.mkdirSync(audioDir, { recursive: true });

  const audioMapPath = path.join(ROOT, 'src', 'utils', 'audioMap.js');
  const mapObj = {};

  if (!API_KEY) {
    console.warn('No ElevenLabs API key found in .env.local. Skipping API generation.');
    return;
  }

  for (let i = 0; i < phrases.length; i += 1) {
    const { text, style } = phrases[i];
    const filename = makeFilename(text, i);
    const outFile = path.join(audioDir, filename);
    const publicUrl = `/assets/audio/${filename}`;

    if (!FORCE_REGENERATE && fs.existsSync(outFile) && fs.statSync(outFile).size > 0) {
      mapObj[text] = publicUrl;
      continue;
    }

    const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'xi-api-key': API_KEY,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        model_id: MODEL_ID,
        voice_settings: voiceSettings,
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`Failed for phrase ${i} (${response.status}): ${errText}`);
      if (errText.includes('quota_exceeded')) {
        console.error(
          'Stopping early: the ElevenLabs account in .env.local has 0 credits remaining.'
        );
        // Preserve existing MP3 mappings for remaining phrases instead of wiping audioMap.js
        for (let j = i; j < phrases.length; j += 1) {
          const remText = phrases[j].text;
          const remFile = makeFilename(remText, j);
          const remOut = path.join(audioDir, remFile);
          if (fs.existsSync(remOut) && fs.statSync(remOut).size > 0) {
            mapObj[remText] = `/assets/audio/${remFile}`;
          }
        }
        break;
      }
      if (fs.existsSync(outFile) && fs.statSync(outFile).size > 0) {
        mapObj[text] = publicUrl;
      }
      continue;
    }

    const arrayBuf = await response.arrayBuffer();
    fs.writeFileSync(outFile, Buffer.from(arrayBuf));
    mapObj[text] = publicUrl;
    console.log(`Generated: ${filename}`);
  }

  const content = `// Auto-generated by scripts/generate_audio.js\nexport const audioMap = ${JSON.stringify(
    mapObj,
    null,
    2
  )};\n`;
  fs.writeFileSync(audioMapPath, content, 'utf8');
  console.log(`Updated ${audioMapPath} with ${Object.keys(mapObj).length} entries.`);
}

generate().catch((err) => {
  console.error('Audio generation failed:', err);
  process.exit(1);
});
