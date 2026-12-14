import { getMuted } from './audio.js';

/**
 * Lightweight Web Audio API sound-effects synthesizer for Intellia360 Grade 4.
 * - Zero external dependencies, zero latency, works offline.
 * - Respects the global Mute toggle in HeaderNav (`getMuted()`).
 * - Distinct sounds:
 *   1) playClickSfx(): crisp bubbly "tug/pop" tactile button click
 *   2) playSuccessSfx(): cheerful 2-note mission-reward ding
 *   3) playPhaseCompleteSfx(): distinct 4-note ascending fanfare when a phase completes
 */

let audioCtx = null;
let pendingClickTimer = null;
let suppressClickUntil = 0;

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTactilePop() {
  if (getMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    // Soft bubbly "tug" pop: quick pitch sweep with gentle rounded decay
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(590, now + 0.032);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.065);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.13, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.075);
  } catch {
    // Ignore audio context errors
  }
}

/**
 * Plays the tactile button click sound unless a higher-priority completion
 * chime was triggered in the same interaction tick.
 */
export function playClickSfx() {
  if (getMuted()) return;
  if (performance.now() < suppressClickUntil) return;

  if (pendingClickTimer) {
    clearTimeout(pendingClickTimer);
  }
  pendingClickTimer = setTimeout(() => {
    pendingClickTimer = null;
    if (performance.now() < suppressClickUntil || getMuted()) return;
    playTactilePop();
  }, 12);
}

function cancelPendingClick() {
  suppressClickUntil = performance.now() + 180;
  if (pendingClickTimer) {
    clearTimeout(pendingClickTimer);
    pendingClickTimer = null;
  }
}

/**
 * Plays a cheerful 2-note chime when a Practice game or mini-reward is earned.
 */
export function playSuccessSfx() {
  cancelPendingClick();
  if (getMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const notes = [659.25, 880]; // E5 -> A5
    notes.forEach((freq, i) => {
      const t = now + i * 0.09;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.16, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.24);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.26);
    });
  } catch {
    // Ignore audio context errors
  }
}

/**
 * Plays a distinct 4-note ascending celebration fanfare when a phase completes.
 */
export function playPhaseCompleteSfx() {
  cancelPendingClick();
  if (getMuted()) return;
  const ctx = getContext();
  if (!ctx) return;

  try {
    const now = ctx.currentTime;
    const fanfareNotes = [523.25, 659.25, 783.99, 1046.5]; // C5 -> E5 -> G5 -> C6
    fanfareNotes.forEach((freq, i) => {
      const t = now + i * 0.085;
      const isLast = i === fanfareNotes.length - 1;
      const duration = isLast ? 0.42 : 0.2;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = isLast ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(isLast ? 0.19 : 0.14, t + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + duration + 0.02);
    });
  } catch {
    // Ignore audio context errors
  }
}
