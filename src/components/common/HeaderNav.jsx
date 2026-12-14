import React from 'react';
import {
  Home,
  Volume2,
  VolumeX,
  Terminal,
  Check,
  Lock,
} from 'lucide-react';
import { PHASES } from '../../data/moduleContent.js';
import {
  WonderIcon,
  StoryIcon,
  SimulateIcon,
  PracticeIcon,
  ReflectIcon,
} from './PhaseIcons.jsx';

const PHASE_ICONS = {
  wonder: WonderIcon,
  story: StoryIcon,
  simulate: SimulateIcon,
  practice: PracticeIcon,
  reflect: ReflectIcon,
};

const PHASE_ACCENTS = {
  wonder: {
    activeBtn: 'bg-amber-500/20 border border-amber-300/75 text-white shadow-[0_0_14px_rgba(251,191,36,0.3)]',
    badge: 'bg-amber-400/15 border-amber-400/45',
    numActive: 'bg-amber-400 text-[#1A103D]',
  },
  story: {
    activeBtn: 'bg-sky-500/20 border border-sky-300/75 text-white shadow-[0_0_14px_rgba(56,189,248,0.3)]',
    badge: 'bg-sky-400/15 border-sky-400/45',
    numActive: 'bg-sky-400 text-[#091834]',
  },
  simulate: {
    activeBtn: 'bg-blue-500/20 border border-blue-300/75 text-white shadow-[0_0_14px_rgba(96,165,250,0.3)]',
    badge: 'bg-blue-400/15 border-blue-400/45',
    numActive: 'bg-blue-400 text-[#091834]',
  },
  practice: {
    activeBtn: 'bg-emerald-500/20 border border-emerald-300/75 text-white shadow-[0_0_14px_rgba(52,211,153,0.3)]',
    badge: 'bg-emerald-400/15 border-emerald-400/45',
    numActive: 'bg-emerald-400 text-[#052E16]',
  },
  reflect: {
    activeBtn: 'bg-orange-500/20 border border-orange-300/75 text-white shadow-[0_0_14px_rgba(251,146,60,0.3)]',
    badge: 'bg-orange-400/15 border-orange-400/45',
    numActive: 'bg-amber-400 text-[#1A103D]',
  },
};

/**
 * Floating top navigation bar faithfully matching the Intellia360 Grade 4 shell:
 * - On Home ('intro'): clean top-right Python Lab + Voice toggle only (matching screenshot).
 * - Inside phases: Left Home pill | Center 5-step phase stepper | Right Python Lab + Voice toggle.
 */
export function HeaderNav({
  activeView,
  unlockedPhaseIndex,
  completedPhases,
  onSelectHome,
  onSelectPhase,
  onOpenLab,
  isMuted,
  onToggleMute,
}) {
  if (activeView === 'intro') {
    return (
      <header className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-3.5 pb-1 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={onOpenLab}
          className="inline-flex items-center gap-2 rounded-full bg-[#191246]/90 hover:bg-[#241B61] backdrop-blur-md border border-sky-400/40 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-sky-200 shadow-lg transition-all active:scale-95"
        >
          <span className="w-5 h-5 rounded-full bg-gradient-to-br from-sky-400/25 to-violet-500/25 border border-sky-400/45 flex items-center justify-center shrink-0">
            <Terminal className="w-3 h-3 text-sky-300" />
          </span>
          <span>Python Lab</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Unmute voice narration' : 'Mute voice narration'}
          aria-pressed={!isMuted}
          className={`w-9 h-9 rounded-full border backdrop-blur-md flex items-center justify-center shadow-lg transition-all active:scale-95 ${
            isMuted
              ? 'bg-[#451428]/90 border-rose-500/45 text-rose-200 hover:bg-[#5B1A34]'
              : 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/30'
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </header>
    );
  }

  return (
    <header className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-3.5 pb-2 flex flex-wrap items-center justify-between gap-2.5">
      {/* Left: Home pill */}
      <button
        type="button"
        onClick={onSelectHome}
        className="order-1 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold border backdrop-blur-md bg-[#170F3D]/85 border-violet-300/25 text-indigo-100 hover:bg-[#231757] hover:border-violet-300/50 shadow-lg transition-all active:scale-95"
      >
        <span className="w-5 h-5 rounded-full bg-violet-400/20 border border-violet-300/40 flex items-center justify-center shrink-0">
          <Home className="w-3 h-3 text-violet-200" />
        </span>
        <span>Home</span>
      </button>

      {/* Center: Phase Stepper Pill + Mute Toggle */}
      <nav
        aria-label="Lesson Phases"
        className="order-3 lg:order-2 w-full lg:w-auto flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar rounded-full bg-[#130B33]/90 backdrop-blur-md border border-violet-400/25 px-2.5 py-1.5 shadow-xl"
      >
        <div className="flex items-center gap-1 sm:gap-1.5 min-w-max">
          {PHASES.map((phase, idx) => {
            const Icon = PHASE_ICONS[phase.id];
            const accent = PHASE_ACCENTS[phase.id] || PHASE_ACCENTS.wonder;
            const isCompleted = completedPhases.includes(phase.id);
            const isCurrent = activeView === phase.id;
            const isUnlocked = idx <= unlockedPhaseIndex || isCompleted;

            return (
              <React.Fragment key={phase.id}>
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && onSelectPhase(phase.id)}
                  title={isUnlocked ? `Open ${phase.label}` : `Complete previous phase to unlock ${phase.label}`}
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold transition-all ${
                    isCurrent
                      ? accent.activeBtn
                      : isCompleted
                        ? 'text-emerald-200 hover:bg-white/10'
                        : isUnlocked
                          ? 'text-indigo-100 hover:bg-white/10'
                          : 'text-indigo-300/45 cursor-not-allowed'
                  }`}
                >
                  {isCompleted && !isCurrent ? (
                    <span className="w-4 h-4 rounded-full bg-emerald-500 text-[#052E16] flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  ) : !isUnlocked ? (
                    <Lock className="w-3 h-3 text-indigo-400/50" />
                  ) : (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                        isCurrent ? accent.numActive : 'bg-white/10 text-indigo-200'
                      }`}
                    >
                      {phase.number}
                    </span>
                  )}
                  <span
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                      isUnlocked ? accent.badge : 'bg-white/5 border-white/10 opacity-60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span>{phase.label}</span>
                </button>
                {idx < PHASES.length - 1 && (
                  <span className="hidden sm:inline-block w-3 h-[1.5px] bg-violet-400/25 rounded-full" />
                )}
              </React.Fragment>
            );
          })}

          <span className="w-[1px] h-4 bg-white/15 mx-1" />

          {/* Audio toggle pill inside stepper */}
          <button
            type="button"
            onClick={onToggleMute}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold border transition-all ${
              isMuted
                ? 'bg-[#451428]/90 border-rose-500/45 text-rose-200 hover:bg-[#5B1A34]'
                : 'bg-emerald-500/20 border-emerald-400/45 text-emerald-200 hover:bg-emerald-500/30'
            }`}
            aria-pressed={!isMuted}
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            <span>{isMuted ? 'Muted' : 'Voice On'}</span>
          </button>
        </div>
      </nav>

      {/* Right: Python Lab pill */}
      <button
        type="button"
        onClick={onOpenLab}
        className="order-2 lg:order-3 inline-flex items-center gap-2 rounded-full bg-[#191246]/90 hover:bg-[#241B61] backdrop-blur-md border border-sky-400/40 px-3.5 py-1.5 text-xs sm:text-sm font-bold text-sky-200 shadow-lg transition-all active:scale-95"
      >
        <span className="w-5 h-5 rounded-full bg-gradient-to-br from-sky-400/25 to-violet-500/25 border border-sky-400/45 flex items-center justify-center shrink-0">
          <Terminal className="w-3 h-3 text-sky-300" />
        </span>
        <span>Python Lab</span>
      </button>
    </header>
  );
}
