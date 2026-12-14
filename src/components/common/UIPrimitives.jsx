import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, Lightbulb, CheckCircle2, AlertCircle } from 'lucide-react';
import { getMuted, subscribeMuted, subscribeSpeaking } from '../../utils/audio.js';

/**
 * Primary translucent glass card matching Intellia360 Reference (.glass-card).
 */
export function StageCard({ children, accentColor = 'cyan', className = '' }) {
  const glowMap = {
    violet: 'bg-[#00e5ff] shadow-[0_0_12px_rgba(0,229,255,0.65)]',
    amber: 'bg-[#ffd54f] shadow-[0_0_12px_rgba(255,213,79,0.65)]',
    cyan: 'bg-[#00e5ff] shadow-[0_0_12px_rgba(0,229,255,0.65)]',
    blue: 'bg-[#00e5ff] shadow-[0_0_12px_rgba(0,229,255,0.65)]',
    emerald: 'bg-[#00e676] shadow-[0_0_12px_rgba(0,230,118,0.65)]',
    orange: 'bg-[#ffd54f] shadow-[0_0_12px_rgba(255,213,79,0.65)]',
  };

  return (
    <div
      className={`glass-card relative w-full max-w-[1100px] mx-auto rounded-2xl sm:rounded-[24px] p-3.5 sm:p-6 md:p-7 animate-[fadeIn_0.35s_ease] ${className}`}
    >
      <div className="flex justify-center -mt-1 mb-3">
        <span className={`h-1 w-14 rounded-full ${glowMap[accentColor] || glowMap.cyan}`} />
      </div>
      {children}
    </div>
  );
}

/**
 * Narration voice button styled with Reference gold/glass tokens.
 */
export function VoiceButton({ onClick, label = 'Hear Voice', variant = 'yellow', className = '' }) {
  const [speaking, setSpeaking] = useState(false);
  const [muted, setMutedState] = useState(getMuted());

  useEffect(() => {
    const unsubSpeak = subscribeSpeaking(setSpeaking);
    const unsubMute = subscribeMuted(setMutedState);
    return () => {
      unsubSpeak();
      unsubMute();
    };
  }, []);
  const baseStyles =
    variant === 'yellow'
      ? 'bg-[#ffd54f] hover:bg-[#ffe082] text-[#0a0a2e] font-extrabold shadow-[0_4px_15px_rgba(0,0,0,0.3)]'
      : 'bg-white/[0.08] hover:bg-white/[0.16] text-[#ffd54f] border border-[#ffd54f]/45 font-bold';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm transition-all active:scale-95 ${baseStyles} ${
        speaking ? 'ring-2 ring-[#00e5ff]/80 animate-pulse' : ''
      } ${className}`}
      title={muted ? 'Audio is currently muted in the top bar' : 'Play voice narration'}
    >
      {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
      <span>{label}</span>
    </button>
  );
}

/**
 * Tip banner styled with subtle dark glass and gold label.
 */
export function TipBanner({ text, className = '' }) {
  return (
    <div
      className={`flex items-start gap-2.5 rounded-2xl bg-[#0e0b2c]/85 border border-white/15 px-4 py-3 text-xs sm:text-sm text-white/90 ${className}`}
    >
      <Lightbulb className="w-4 h-4 text-[#ffd54f] shrink-0 mt-0.5" />
      <p>
        <span className="font-extrabold text-[#ffd54f]">Tip: </span>
        {text}
      </p>
    </div>
  );
}

/**
 * Immediate feedback banner matching Reference semantic palette (#00e676, #00e5ff, #ef5350).
 */
export function FeedbackBanner({ type = 'success', title, message, className = '' }) {
  const isSuccess = type === 'success';
  const isInfo = type === 'info';

  const style = isSuccess
    ? 'bg-[#00e676]/15 border-[#00e676]/55 text-white'
    : isInfo
      ? 'bg-[#00e5ff]/12 border-[#00e5ff]/45 text-white'
      : 'bg-[#ef5350]/15 border-[#ef5350]/55 text-white';

  return (
    <div className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm transition-all ${style} ${className}`}>
      {isSuccess ? (
        <CheckCircle2 className="w-5 h-5 text-[#00e676] shrink-0 mt-0.5" />
      ) : isInfo ? (
        <Lightbulb className="w-5 h-5 text-[#00e5ff] shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="w-5 h-5 text-[#ef5350] shrink-0 mt-0.5" />
      )}
      <div>
        {title && <p className="font-extrabold">{title}</p>}
        <p className="text-xs sm:text-sm text-white/90">{message}</p>
      </div>
    </div>
  );
}
