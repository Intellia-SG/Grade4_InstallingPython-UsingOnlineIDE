import React, { useEffect, useState } from 'react';
import { RotateCcw, Globe, Laptop, Play } from 'lucide-react';
import { ByteMascot, PythonLogoSvg } from '../../common/ByteMascot.jsx';

/**
 * Consistent friendly Pixel robot companion for Scenes 3 & 5.
 * Matches Byte's 2D vector proportions in soft lavender & mint tones.
 */
function PixelMascot({ size = 56, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" className={className} aria-label="Pixel robot">
      <line x1="48" y1="18" x2="48" y2="9" stroke="#5EEAD4" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="48" cy="7" r="4" fill="#5EEAD4" />
      <rect x="14" y="32" width="7" height="20" rx="3.5" fill="#5EEAD4" />
      <rect x="75" y="32" width="7" height="20" rx="3.5" fill="#5EEAD4" />
      <rect x="21" y="18" width="54" height="44" rx="14" fill="#8B5CF6" stroke="#C4B5FD" strokeWidth="2" />
      <rect x="28" y="26" width="40" height="28" rx="9" fill="#0F172A" />
      <circle cx="39" cy="39" r="3.2" fill="#5EEAD4" />
      <circle cx="57" cy="39" r="3.2" fill="#5EEAD4" />
      <path d="M41 47 Q48 52 55 47" stroke="#5EEAD4" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <rect x="42" y="62" width="12" height="5" rx="2" fill="#64748B" />
      <rect x="29" y="66" width="38" height="22" rx="10" fill="#7C3AED" stroke="#C4B5FD" strokeWidth="1.8" />
    </svg>
  );
}

/* ============================================================================
   SCENE 1 – BYTE HAS A DREAM
============================================================================ */
export function Scene1Illustration() {
  const [screenLit, setScreenLit] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setScreenLit(true), 450);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="rounded-2xl bg-[#110930] border border-violet-400/30 p-5 flex flex-col items-center justify-center min-h-[250px]">
      <div className="flex items-end justify-center gap-4 w-full max-w-sm">
        <ByteMascot mood="curious" size={84} className="animate-float-slow shrink-0" />

        {/* Computer Desk & Lighting Monitor */}
        <div className="flex-1 flex flex-col items-center">
          <div
            className={`w-full max-w-[200px] h-32 rounded-2xl border-2 p-3 flex flex-col items-center justify-center transition-all duration-700 ${
              screenLit
                ? 'bg-[#091229] border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                : 'bg-[#080B18] border-slate-600'
            }`}
          >
            {screenLit ? (
              <div className="flex flex-col items-center gap-1.5 animate-[fadeIn_0.5s_ease-out]">
                <PythonLogoSvg size={42} />
                <span className="font-mono text-[11px] font-bold text-sky-300">Python Language</span>
              </div>
            ) : (
              <span className="font-mono text-xs text-slate-400">Waking up screen...</span>
            )}
          </div>
          <div className="w-6 h-3 bg-slate-600" />
          <div className="w-20 h-2 bg-slate-500 rounded-full" />
        </div>
      </div>
      <div className="w-full max-w-sm h-2.5 rounded-full bg-[#2A1D66] mt-2" />
    </div>
  );
}

/* ============================================================================
   SCENE 2 – GETTING PYTHON READY (Animated 5-Step Sequence)
============================================================================ */
const INSTALL_SEQ = [
  { label: 'Computer', emoji: '💻' },
  { label: 'Python Website', emoji: '🌐' },
  { label: 'Download', emoji: '⬇️' },
  { label: 'Installation', emoji: '⚙️' },
  { label: 'Ready!', emoji: '✅' },
];

export function Scene2Illustration() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step >= INSTALL_SEQ.length - 1) return undefined;
    const t = setTimeout(() => setStep((s) => s + 1), 700);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className="rounded-2xl bg-[#110930] border border-sky-400/30 p-5 flex flex-col justify-between min-h-[250px] space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
          Simple Installation Journey
        </span>
        <button
          type="button"
          onClick={() => setStep(0)}
          className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-bold text-indigo-100"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>

      {/* 5-Stage Animated Chain */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 items-center">
        {INSTALL_SEQ.map((item, idx) => {
          const active = idx === step;
          const passed = idx <= step;
          return (
            <div
              key={item.label}
              className={`rounded-xl border p-2 text-center transition-all duration-300 ${
                active
                  ? 'bg-amber-400/20 border-amber-400 scale-105'
                  : passed
                    ? 'bg-emerald-500/15 border-emerald-400/50'
                    : 'bg-[#090D1F] border-white/10 opacity-45'
              }`}
            >
              <div className="text-xl">{item.emoji}</div>
              <p className="text-[10px] font-bold text-white mt-1 leading-tight">{item.label}</p>
            </div>
          );
        })}
      </div>

      {/* Byte Smiling Beside Ready PC */}
      <div className="flex items-center justify-center gap-4 pt-1">
        <ByteMascot mood={step === 4 ? 'cheering' : 'happy'} size={66} />
        <div className="rounded-xl bg-[#090D1F] border border-emerald-400/40 px-4 py-2.5 flex items-center gap-2.5">
          <PythonLogoSvg size={28} />
          <div>
            <p className="text-xs font-extrabold text-emerald-300">
              {step === 4 ? 'Python Ready to Use!' : `Step ${step + 1}: ${INSTALL_SEQ[step].label}`}
            </p>
            <p className="text-[11px] text-indigo-200">
              {step === 4 ? 'Computer can run Python programs!' : 'Moving smoothly...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   SCENE 3 – ANOTHER WAY: ONLINE IDE (Highlighted Browser Workspace)
============================================================================ */
export function Scene3Illustration() {
  const [focusIdx, setFocusIdx] = useState(0);
  const parts = ['Browser', 'Code Editor', 'Run Button', 'Output Window'];

  useEffect(() => {
    const timer = setInterval(() => {
      setFocusIdx((i) => (i + 1) % parts.length);
    }, 1700);
    return () => clearInterval(timer);
  }, [parts.length]);

  const currentFocus = parts[focusIdx];

  return (
    <div className="rounded-2xl bg-[#110930] border border-sky-400/30 p-4 space-y-3 min-h-[250px] flex flex-col justify-between">
      {/* Browser Mockup */}
      <div className="rounded-xl bg-[#080B1A] border border-indigo-400/35 overflow-hidden">
        {/* Browser Address Bar */}
        <div
          className={`flex items-center justify-between px-3 py-2 border-b border-white/10 transition-all ${
            currentFocus === 'Browser' ? 'bg-sky-500/20' : 'bg-[#161D3B]'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-sky-300 font-bold">
            <Globe className="w-3.5 h-3.5" />
            Browser: online-ide.py
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-0.5 text-[11px] font-extrabold transition-all ${
              currentFocus === 'Run Button'
                ? 'bg-amber-400 text-[#1A103D] scale-105'
                : 'bg-emerald-500 text-[#052E16]'
            }`}
          >
            <Play className="w-3 h-3 fill-current" /> Run Button
          </span>
        </div>

        {/* Code Editor & Output Split */}
        <div className="grid grid-cols-2 divide-x divide-white/10 text-xs font-mono">
          <div
            className={`p-3 transition-all ${
              currentFocus === 'Code Editor' ? 'bg-violet-500/20' : ''
            }`}
          >
            <p className="text-[10px] font-sans font-extrabold text-sky-300 mb-1">Code Editor</p>
            <p className="text-sky-100">print(&quot;Hi!&quot;)</p>
          </div>
          <div
            className={`p-3 transition-all ${
              currentFocus === 'Output Window' ? 'bg-emerald-500/20' : ''
            }`}
          >
            <p className="text-[10px] font-sans font-extrabold text-emerald-300 mb-1">
              Output Window
            </p>
            <p className="text-emerald-300 font-bold">&gt; Hi!</p>
          </div>
        </div>
      </div>

      {/* Byte & Pixel Conversing */}
      <div className="flex items-center justify-between gap-2 px-2">
        <div className="flex items-center gap-2">
          <ByteMascot mood="curious" size={50} />
          <PixelMascot size={50} />
        </div>
        <span className="rounded-full bg-sky-500/15 border border-sky-400/35 px-3 py-1 text-[11px] font-bold text-sky-200">
          Highlighting: <strong className="text-amber-300">{currentFocus}</strong>
        </span>
      </div>
    </div>
  );
}

/* ============================================================================
   SCENE 4 – BYTE WRITES HIS FIRST PROGRAM (Animated Typing -> Run -> Output)
============================================================================ */
const FULL_LINE = 'print("Hello, Explorer!")';

export function Scene4Illustration() {
  const [typedLen, setTypedLen] = useState(0);
  const [phase, setPhase] = useState('typing'); // 'typing' | 'running' | 'done'

  useEffect(() => {
    if (phase === 'typing') {
      if (typedLen < FULL_LINE.length) {
        const t = setTimeout(() => setTypedLen((n) => n + 1), 65);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => setPhase('running'), 450);
      return () => clearTimeout(t);
    }
    if (phase === 'running') {
      const t = setTimeout(() => setPhase('done'), 550);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [phase, typedLen]);

  const replay = () => {
    setTypedLen(0);
    setPhase('typing');
  };

  return (
    <div className="rounded-2xl bg-[#110930] border border-emerald-400/35 p-4 space-y-3 min-h-[250px] flex flex-col justify-between">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
          Live Story Animation
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-bold text-indigo-100"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Replay</span>
        </button>
      </div>

      {/* Coding Workspace */}
      <div className="rounded-xl bg-[#080B1A] border border-indigo-400/35 overflow-hidden">
        <div className="flex items-center justify-between bg-[#161D3B] px-3 py-2 border-b border-white/10">
          <span className="font-mono text-xs text-indigo-200">hello_explorer.py</span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1 text-xs font-extrabold transition-all ${
              phase === 'running'
                ? 'bg-amber-400 text-[#1A103D] scale-95'
                : phase === 'done'
                  ? 'bg-emerald-500 text-[#052E16]'
                  : 'bg-emerald-500/40 text-emerald-100'
            }`}
          >
            <Play className="w-3 h-3 fill-current" />
            <span>{phase === 'running' ? 'Pressing Run...' : 'Run'}</span>
          </span>
        </div>

        <div className="p-3 font-mono text-xs sm:text-sm text-sky-200 border-b border-white/10 min-h-[46px]">
          <span className="text-slate-500 mr-3">1</span>
          <span>{FULL_LINE.slice(0, typedLen)}</span>
          {phase === 'typing' && <span className="inline-block w-1.5 h-4 bg-amber-300 ml-0.5 animate-pulse align-middle" />}
        </div>

        <div className="bg-[#050814] p-3 font-mono text-xs sm:text-sm min-h-[50px]">
          {phase === 'done' ? (
            <span className="text-emerald-300 font-extrabold">&gt; Hello, Explorer!</span>
          ) : (
            <span className="text-slate-500">Output Window waiting...</span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 px-1">
        <ByteMascot mood={phase === 'done' ? 'cheering' : 'working'} size={48} />
        <p className="text-xs font-bold text-indigo-100">
          {phase === 'done'
            ? 'Byte cheered when "Hello, Explorer!" appeared!'
            : 'Watch Byte type print("Hello, Explorer!") and press Run...'}
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   SCENE 5 – TWO WAYS, ONE PYTHON ADVENTURE (Side-by-Side Visuals)
============================================================================ */
export function Scene5Illustration() {
  return (
    <div className="rounded-2xl bg-[#110930] border border-amber-400/35 p-4 space-y-3 min-h-[250px] flex flex-col justify-between">
      {/* Side-by-Side Comparison Scenes */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#181143] border border-violet-400/40 p-3 text-center space-y-1.5">
          <div className="w-10 h-10 rounded-xl bg-[#0D0826] border border-violet-400/40 flex items-center justify-center mx-auto">
            <Laptop className="w-5 h-5 text-amber-300" />
          </div>
          <p className="text-xs font-extrabold text-amber-300">Installed Python</p>
          <p className="text-[11px] text-indigo-200 leading-snug">Python prepared on a computer</p>
        </div>

        <div className="rounded-xl bg-[#181143] border border-sky-400/40 p-3 text-center space-y-1.5">
          <div className="w-10 h-10 rounded-xl bg-[#0D0826] border border-sky-400/40 flex items-center justify-center mx-auto">
            <Globe className="w-5 h-5 text-sky-300" />
          </div>
          <p className="text-xs font-extrabold text-sky-300">Online IDE</p>
          <p className="text-[11px] text-indigo-200 leading-snug">Python coding inside a browser</p>
        </div>
      </div>

      {/* Byte & Pixel Smiling Together */}
      <div className="flex items-center justify-center gap-4 pt-1">
        <ByteMascot mood="cheering" size={68} className="animate-bounce-soft" />
        <PythonLogoSvg size={34} />
        <PixelMascot size={62} />
      </div>
    </div>
  );
}
