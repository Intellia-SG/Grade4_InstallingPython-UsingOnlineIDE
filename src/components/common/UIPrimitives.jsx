import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Lightbulb, CheckCircle2, AlertCircle } from 'lucide-react';
import { subscribeSpeaking, getMuted } from '../../utils/audio.js';

/**
 * Main Intellia360 stage card container with the signature glowing top pill bar.
 */
export function StageCard({ children, accentColor = 'violet', className = '' }) {
  const glowMap = {
    violet: 'bg-violet-400 shadow-[0_0_14px_rgba(167,139,250,0.75)]',
    amber: 'bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.75)]',
    cyan: 'bg-sky-400 shadow-[0_0_14px_rgba(56,189,248,0.75)]',
    blue: 'bg-blue-400 shadow-[0_0_14px_rgba(96,165,250,0.75)]',
    emerald: 'bg-emerald-400 shadow-[0_0_14px_rgba(52,211,153,0.75)]',
    orange: 'bg-orange-400 shadow-[0_0_14px_rgba(251,146,60,0.75)]',
  };

  return (
    <div
      className={`stage-card relative w-full max-w-5xl mx-auto rounded-3xl p-4 sm:p-6 md:p-7 animate-[fadeIn_0.22s_ease-out] ${className}`}
    >
      <div className="flex justify-center -mt-1 mb-4">
        <span className={`h-1.5 w-16 rounded-full ${glowMap[accentColor] || glowMap.violet}`} />
      </div>
      {children}
    </div>
  );
}

/**
 * Bright yellow pill narration button matching the reference "Hear Voice" button.
 */
export function VoiceButton({ onClick, label = 'Hear Voice', variant = 'yellow', className = '' }) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => subscribeSpeaking(setSpeaking), []);

  const muted = getMuted();
  const baseStyles =
    variant === 'yellow'
      ? 'bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold shadow-md shadow-amber-500/20'
      : 'bg-[#21164F] hover:bg-[#2C1E66] text-amber-300 border border-amber-400/35 font-bold';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm transition-all active:scale-95 ${baseStyles} ${
        speaking ? 'ring-2 ring-amber-200/80 animate-pulse' : ''
      } ${className}`}
      title={muted ? 'Audio is currently muted in the top bar' : 'Play voice narration'}
    >
      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      <span>{label}</span>
    </button>
  );
}

/**
 * Bottom Tip bar matching Screenshot 1 ("Tip: ...").
 */
export function TipBanner({ text, className = '' }) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-xl bg-[#160F3B]/90 border border-indigo-400/25 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-100 ${className}`}
    >
      <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
      <p>
        <span className="font-bold text-amber-300">Tip: </span>
        {text}
      </p>
    </div>
  );
}

/**
 * Immediate feedback banner for activities and validation.
 */
export function FeedbackBanner({ type = 'success', title, message, className = '' }) {
  const isSuccess = type === 'success';
  const isInfo = type === 'info';

  const style = isSuccess
    ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-100'
    : isInfo
      ? 'bg-sky-500/15 border-sky-400/45 text-sky-100'
      : 'bg-rose-500/15 border-rose-400/45 text-rose-100';

  return (
    <div className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm transition-all ${style} ${className}`}>
      {isSuccess ? (
        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
      ) : isInfo ? (
        <Lightbulb className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
      )}
      <div>
        {title && <p className="font-bold">{title}</p>}
        <p className="text-xs sm:text-sm opacity-95">{message}</p>
      </div>
    </div>
  );
}
