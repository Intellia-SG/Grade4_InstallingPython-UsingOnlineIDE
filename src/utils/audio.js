import { audioMap } from './audioMap.js';
import { VOICE_ID, MODEL_ID, VOICE_SETTINGS } from './voiceConfig.js';

/**
 * ElevenLabs-only audio playback engine (no Web Speech API fallback):
 * 1. Exact lookup in pre-generated static audioMap (/assets/audio/*.mp3).
 * 2. In-memory elevenLabsCache for previously fetched dynamic segments.
 * 3. Serverless proxy (/api/elevenlabs) or direct ElevenLabs TTS API using
 *    VITE_ELEVENLABS_API_KEY and VITE_ELEVENLABS_VOICE_ID (default Xb7hH8MSUJpSbSDYk0k2).
 * 4. Preloads segment i+1 while segment i plays and cancels overlapping narration.
 */

let isMuted = false;
let currentAudio = null;
let playbackSessionId = 0;
let speakingListeners = new Set();
let isCurrentlySpeaking = false;
let elevenLabsAuthFailed = false;

const preloadCache = new Map();
const elevenLabsCache = new Map();
const inflightRequests = new Map();

function notifySpeaking(speaking) {
  isCurrentlySpeaking = speaking;
  speakingListeners.forEach((listener) => {
    try {
      listener(speaking);
    } catch {
      // Ignore listener errors
    }
  });
}

export function subscribeSpeaking(listener) {
  speakingListeners.add(listener);
  listener(isCurrentlySpeaking);
  return () => speakingListeners.delete(listener);
}

export function getMuted() {
  return isMuted;
}

export function setMuted(muted) {
  isMuted = Boolean(muted);
  if (isMuted) {
    stopNarration();
  }
  return isMuted;
}

export function toggleMuted() {
  return setMuted(!isMuted);
}

export function stopNarration() {
  playbackSessionId += 1;
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio.onended = null;
      currentAudio.onerror = null;
    } catch {
      // Ignore cleanup errors
    }
    currentAudio = null;
  }
  notifySpeaking(false);
}

function getCachedStaticUrl(text, style = 'statement') {
  if (!text) return null;
  const trimmed = String(text).trim();
  if (!trimmed) return null;

  const mappedPath = audioMap[trimmed];
  if (mappedPath) {
    if (!preloadCache.has(mappedPath)) {
      try {
        const audio = new Audio(mappedPath);
        audio.preload = 'auto';
        preloadCache.set(mappedPath, audio);
      } catch {
        return mappedPath;
      }
    }
    return mappedPath;
  }

  const cacheKey = `${style}|${trimmed}`;
  if (elevenLabsCache.has(cacheKey)) {
    return elevenLabsCache.get(cacheKey);
  }
  return null;
}

export async function getAudioUrl(text, style = 'statement') {
  if (!text) return null;
  const trimmed = String(text).trim();
  if (!trimmed) return null;

  const cached = getCachedStaticUrl(trimmed, style);
  if (cached) return cached;

  const cacheKey = `${style}|${trimmed}`;
  if (inflightRequests.has(cacheKey)) {
    return inflightRequests.get(cacheKey);
  }

  const reqPromise = (async () => {
    if (elevenLabsAuthFailed) return null;

    // 2a. Try Vercel / serverless proxy (/api/elevenlabs) if available
    try {
      const proxyRes = await fetch('/api/elevenlabs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: trimmed, style }),
      });
      if (proxyRes.ok) {
        const blob = await proxyRes.blob();
        const url = URL.createObjectURL(blob);
        elevenLabsCache.set(cacheKey, url);
        return url;
      }
    } catch {
      // Proxy unavailable in local dev or static hosting; try client env key next
    }

    // 2b. Direct ElevenLabs API request using .env.local VITE_ELEVENLABS_API_KEY & VOICE_ID
    const env = typeof import.meta !== 'undefined' ? import.meta.env : undefined;
    const apiKey = env?.VITE_ELEVENLABS_API_KEY || '';
    const voiceId = env?.VITE_ELEVENLABS_VOICE_ID || VOICE_ID;
    if (!apiKey) return null;

    try {
      const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: trimmed,
          model_id: MODEL_ID,
          voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
        }),
      });

      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        elevenLabsCache.set(cacheKey, url);
        return url;
      }

      if (res.status === 401 || res.status === 403) {
        elevenLabsAuthFailed = true;
      }
    } catch {
      // Silent skip on network failure (no browser Web Speech fallback)
    }
    return null;
  })().finally(() => {
    inflightRequests.delete(cacheKey);
  });

  inflightRequests.set(cacheKey, reqPromise);
  return reqPromise;
}

export function preloadNarration(segments = []) {
  if (!Array.isArray(segments)) return;
  segments.forEach((seg) => {
    const text = typeof seg === 'string' ? seg : seg?.text;
    const style = typeof seg === 'string' ? 'statement' : seg?.style || 'statement';
    if (text) {
      getAudioUrl(text, style).catch(() => {});
    }
  });
}

function playSingleUrl(url, sessionId) {
  return new Promise((resolve) => {
    if (isMuted || sessionId !== playbackSessionId || !url) {
      resolve();
      return;
    }

    try {
      const audio = new Audio(url);
      currentAudio = audio;

      const finish = () => {
        if (currentAudio === audio) {
          currentAudio = null;
        }
        resolve();
      };

      audio.onended = finish;
      audio.onerror = finish;

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(finish);
      }
    } catch {
      resolve();
    }
  });
}

/**
 * Speaks a single string via audioMap or dynamic ElevenLabs fallback.
 * Cancels any currently playing audio so narration never overlaps.
 */
export async function speak(text, style = 'statement') {
  stopNarration();
  if (isMuted || !text) return;

  const sessionId = playbackSessionId;
  notifySpeaking(true);

  const url = getCachedStaticUrl(text, style) || (await getAudioUrl(text, style));
  if (url && !isMuted && sessionId === playbackSessionId) {
    await playSingleUrl(url, sessionId);
  }

  if (sessionId === playbackSessionId) {
    notifySpeaking(false);
  }
}

/**
 * Plays an array of narration segments sequentially, preloading segment i+1
 * while segment i is playing.
 */
export async function narrate(segments = []) {
  stopNarration();
  if (isMuted || !Array.isArray(segments) || segments.length === 0) return;

  const sessionId = playbackSessionId;
  notifySpeaking(true);

  for (let i = 0; i < segments.length; i += 1) {
    if (isMuted || sessionId !== playbackSessionId) break;

    const currentSeg = segments[i];
    const text = typeof currentSeg === 'string' ? currentSeg : currentSeg?.text;
    const style = typeof currentSeg === 'string' ? 'statement' : currentSeg?.style || 'statement';

    const nextSeg = segments[i + 1];
    const nextText = typeof nextSeg === 'string' ? nextSeg : nextSeg?.text;
    const nextStyle = typeof nextSeg === 'string' ? 'statement' : nextSeg?.style || 'statement';
    if (nextText) {
      getAudioUrl(nextText, nextStyle).catch(() => {});
    }

    const url = getCachedStaticUrl(text, style) || (await getAudioUrl(text, style));
    if (url && !isMuted && sessionId === playbackSessionId) {
      await playSingleUrl(url, sessionId);
    }
  }

  if (sessionId === playbackSessionId) {
    notifySpeaking(false);
  }
}
