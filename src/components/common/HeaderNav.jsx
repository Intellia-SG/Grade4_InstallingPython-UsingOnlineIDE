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

/**
 * Floating top navigation bar aligned with the Intellia360 Reference (.home-btn, .journey-bar, .audio-toggle-btn):
 * - Intro screen: top-right Python Lab glass pill + circular gold-bordered Audio toggle.
 * - Inside phases: Left Home glass pill | Center JourneyBar with 32px circular dots, connectors & audio button | Right Python Lab glass pill.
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
      <header className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-4 pb-1 flex items-center justify-end gap-2.5">
        <button
          type="button"
          onClick={onOpenLab}
          className="inline-flex items-center gap-2 rounded-full bg-[#121038]/90 hover:bg-[#231e5a] backdrop-blur-md border border-[#00e5ff]/40 px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-all hover:scale-105 active:scale-95"
        >
          <Terminal className="w-4 h-4 text-[#00e5ff]" />
          <span>Python Lab</span>
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={isMuted ? 'Enable Voice Audio' : 'Mute Voice Audio'}
          aria-pressed={!isMuted}
          title={isMuted ? 'Enable Voice Audio' : 'Mute Voice Audio'}
          className="w-11 h-11 rounded-full border-[1.5px] border-[#ffc107]/50 bg-[#121038]/90 backdrop-blur-md flex items-center justify-center shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all hover:scale-110 hover:border-[#ffd54f] hover:shadow-[0_0_20px_rgba(255,213,79,0.4)] active:scale-95"
        >
          {isMuted ? (
            <VolumeX className="w-5 h-5 text-[#ff6b6b]" />
          ) : (
            <Volume2 className="w-5 h-5 text-[#ffd54f]" />
          )}
        </button>
      </header>
    );
  }

  return (
    <header className="w-full max-w-6xl mx-auto px-3 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-2.5">
      {/* Left: Reference .home-btn glass pill */}
      <button
        type="button"
        onClick={onSelectHome}
        title="Return to Intro"
        className="order-1 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold border border-white/25 backdrop-blur-md bg-[#121038]/90 text-white hover:bg-[#231e5a] hover:scale-105 shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-all active:scale-95"
      >
        <Home className="w-4 h-4 text-white" />
        <span>Home</span>
      </button>

      {/* Center: Reference .journey-bar capsule */}
      <nav
        aria-label="Lesson Phases"
        className="order-3 lg:order-2 w-full lg:w-auto max-w-full flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar rounded-full bg-[#150b3d]/90 backdrop-blur-lg border border-violet-300/20 px-2.5 sm:px-5 py-2 shadow-[0_8px_32px_rgba(6,3,22,0.5)]"
      >
        <div className="flex items-center gap-1 sm:gap-2 min-w-max mx-auto">
          {PHASES.map((phase, idx) => {
            const Icon = PHASE_ICONS[phase.id];
            const isCompleted = completedPhases.includes(phase.id);
            const isCurrent = activeView === phase.id;
            const isUnlocked = idx <= unlockedPhaseIndex || isCompleted;
            const prevCompleted = idx > 0 && completedPhases.includes(PHASES[idx - 1].id);

            return (
              <React.Fragment key={phase.id}>
                {idx > 0 && (
                  <span
                    className={`hidden sm:inline-block w-5 h-[2px] rounded-full transition-colors ${
                      prevCompleted ? 'bg-[#4caf50]' : 'bg-white/20'
                    }`}
                  />
                )}
                <button
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && onSelectPhase(phase.id)}
                  title={isUnlocked ? `Switch to ${phase.label}` : `Complete previous phase to unlock ${phase.label}`}
                  className={`group inline-flex items-center gap-2 rounded-full px-1.5 py-0.5 text-xs sm:text-sm font-bold transition-all ${
                    !isUnlocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                  }`}
                >
                  <span
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border-[1.5px] flex items-center justify-center transition-all shrink-0 ${
                      isCurrent
                        ? 'bg-[#00e5ff] border-white text-[#0a0a2e] font-black shadow-[0_0_16px_rgba(0,229,255,0.8)]'
                        : isCompleted
                          ? 'bg-[#4caf50] border-[#81c784] text-white font-black'
                          : isUnlocked
                            ? 'bg-white/10 border-white/25 text-white group-hover:scale-110 group-hover:border-[#00e5ff] group-hover:shadow-[0_0_14px_rgba(0,229,255,0.5)]'
                            : 'bg-white/5 border-white/15 text-white/50'
                    }`}
                  >
                    {!isUnlocked ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : isCompleted && !isCurrent ? (
                      <Check className="w-4 h-4 stroke-[3]" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </span>

                  <span
                    className={`hidden min-[400px]:inline transition-colors ${
                      isCurrent
                        ? 'text-white font-extrabold'
                        : isCompleted
                          ? 'text-[#81c784]'
                          : isUnlocked
                            ? 'text-white/75 group-hover:text-white'
                            : 'text-white/45'
                    }`}
                  >
                    {phase.label}
                  </span>
                </button>
              </React.Fragment>
            );
          })}

          <span className="w-[1px] h-5 bg-white/15 mx-1" />

          {/* Circular gold-bordered .journey-audio-btn inside bar */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isMuted ? 'Enable Voice Audio' : 'Mute Voice Audio'}
            aria-pressed={!isMuted}
            title={isMuted ? 'Enable Voice Audio' : 'Mute Voice Audio'}
            className="w-8 h-8 rounded-full border-[1.5px] border-[#ffc107]/50 bg-[#121038]/90 inline-flex items-center justify-center transition-all hover:scale-110 hover:border-[#ffd54f] hover:shadow-[0_0_14px_rgba(255,213,79,0.4)] shrink-0"
          >
            {isMuted ? (
              <VolumeX className="w-4 h-4 text-[#ff6b6b]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#ffd54f]" />
            )}
          </button>
        </div>
      </nav>

      {/* Right: Python Lab glass pill */}
      <button
        type="button"
        onClick={onOpenLab}
        className="order-2 lg:order-3 inline-flex items-center gap-2 rounded-full bg-[#121038]/90 hover:bg-[#231e5a] backdrop-blur-md border border-[#00e5ff]/40 px-4 py-2 text-xs sm:text-sm font-extrabold text-white shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-all hover:scale-105 active:scale-95"
      >
        <Terminal className="w-4 h-4 text-[#00e5ff]" />
        <span>Python Lab</span>
      </button>
    </header>
  );
}
