import { audioMap } from './audioMap.js';

/**
 * ElevenLabs-only static asset audio playback engine.
 * - Matches the Intellia360 Grade 4 narration pipeline (no Web Speech API fallback).
 * - Never embeds or exposes API keys in frontend bundles.
 * - Preloads segment i+1 while segment i plays, and prevents overlapping playback.
 */

let isMuted = false;
let currentAudio = null;
let playbackSessionId = 0;
let speakingListeners = new Set();
let isCurrentlySpeaking = false;
const preloadCache = new Map();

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

export function getAudioUrl(text) {
  if (!text) return null;
  const trimmed = String(text).trim();
  const mappedPath = audioMap[trimmed];
  if (!mappedPath) return null;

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

export function preloadNarration(segments = []) {
  if (!Array.isArray(segments)) return;
  segments.forEach((seg) => {
    const text = typeof seg === 'string' ? seg : seg?.text;
    if (text) getAudioUrl(text);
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
 * Speaks a single string if pre-generated in audioMap.
 * Cancels any currently playing audio so narration never overlaps.
 */
export async function speak(text) {
  stopNarration();
  if (isMuted || !text) return;

  const url = getAudioUrl(text);
  if (!url) return;

  const sessionId = playbackSessionId;
  notifySpeaking(true);
  await playSingleUrl(url, sessionId);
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
    const nextSeg = segments[i + 1];
    const nextText = typeof nextSeg === 'string' ? nextSeg : nextSeg?.text;

    if (nextText) {
      getAudioUrl(nextText);
    }

    const url = getAudioUrl(text);
    if (url) {
      await playSingleUrl(url, sessionId);
    }
  }

  if (sessionId === playbackSessionId) {
    notifySpeaking(false);
  }
}
