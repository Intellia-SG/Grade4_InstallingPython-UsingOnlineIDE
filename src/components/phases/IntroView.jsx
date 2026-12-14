import React, { useEffect, useState } from 'react';
import {
  Volume2,
  RotateCcw,
  Zap,
  Check,
  Lock,
  Sparkles,
  Rocket,
  ClipboardCheck,
} from 'lucide-react';
import { ByteMascot } from '../common/ByteMascot.jsx';
import {
  WonderIcon,
  StoryIcon,
  SimulateIcon,
  PracticeIcon,
  ReflectIcon,
  InstallCardIcon,
  OnlineIdeCardIcon,
  MissionsCardIcon,
} from '../common/PhaseIcons.jsx';
import { getScoreTotals, loadRewardState } from '../../utils/rewardStore.js';
import { narrate, preloadNarration } from '../../utils/audio.js';
import { introNarration } from '../../utils/narration.js';

const JOURNEY_STEPS = [
  { id: 'wonder', label: 'Wonder', desc: 'Discover Python', icon: WonderIcon },
  { id: 'story', label: 'Story', desc: 'Explore Python Installation & Online IDE', icon: StoryIcon },
  { id: 'simulate', label: 'Simulate', desc: 'Prepare a Computer and Explore the IDE', icon: SimulateIcon },
  { id: 'practice', label: 'Practice', desc: 'Play Python Coding Games', icon: PracticeIcon },
  { id: 'reflect', label: 'Reflect', desc: 'Test Your Knowledge & Earn Rewards', icon: ReflectIcon },
];

const FEATURE_CARDS = [
  { icon: InstallCardIcon, title: 'Python Installation', subtitle: 'Get your computer ready' },
  { icon: OnlineIdeCardIcon, title: 'Online IDE', subtitle: 'Explore coding in your browser' },
  { icon: MissionsCardIcon, title: 'Python Missions', subtitle: 'Earn XP, stars and badges' },
];

export function IntroView({
  completedPhases,
  unlockedPhaseIndex,
  onSelectPhase,
  onStartAdventure,
  onResetProgress,
}) {
  const [byteReacted, setByteReacted] = useState(false);
  const [xpEarned, setXpEarned] = useState(() => getScoreTotals(loadRewardState()).xp);

  useEffect(() => {
    preloadNarration(introNarration());
    setXpEarned(getScoreTotals(loadRewardState()).xp);
  }, [completedPhases]);

  const handleStart = () => {
    setByteReacted(true);
    setTimeout(() => {
      onStartAdventure();
    }, 300);
  };

  const handleFreshStart = () => {
    onResetProgress();
    setXpEarned(0);
  };

  return (
    <div className="w-full max-w-[880px] mx-auto flex flex-col items-center text-center space-y-4 sm:space-y-5 py-1 sm:py-2 px-1 animate-[fadeIn_0.5s_ease]">
      {/* Reference .grade-badge-pill */}
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#00e5ff]/15 border border-[#00e5ff]/40 px-3 sm:px-4 py-1 sm:py-1.5 text-[11px] sm:text-sm font-extrabold tracking-wider text-[#00e5ff] uppercase">
        <Sparkles className="w-3.5 h-3.5 shrink-0" />
        <span>GRADE 4 CODING • PYTHON MODULE</span>
      </div>

      {/* Reference .hero-main-title + .hero-subtitle */}
      <div className="space-y-2 px-1">
        <h1 className="ref-hero-title text-[1.95rem] sm:text-5xl font-bold tracking-tight leading-tight">
          Byte&apos;s Python Adventure
        </h1>
        <p className="text-sm sm:text-xl font-bold text-[#00e5ff] max-w-2xl mx-auto leading-snug">
          Discover Python, prepare your computer, explore an Online IDE and become a Junior Python Coder!
        </p>
      </div>

      {/* Reference .hero-description-box glass card with Byte + welcome quote + voice button */}
      <div className="w-full max-w-[740px] glass-card rounded-2xl sm:rounded-[24px] px-4 sm:px-6 py-3.5 sm:py-4 flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-left">
        <ByteMascot
          mood={byteReacted ? 'cheering' : 'happy'}
          size={60}
          className="animate-float-slow shrink-0"
        />
        <p className="text-xs sm:text-base font-semibold leading-relaxed text-white/95 flex-1 text-center sm:text-left">
          &quot;Hey, Explorer! I&apos;m Byte. Today, we&apos;re going on an exciting adventure to discover Python, prepare our computer and write our very first program!&quot;
        </p>
        <button
          type="button"
          onClick={() => narrate(introNarration())}
          aria-label="Hear Byte's welcome voice"
          title="Hear Byte's welcome voice"
          className="w-10 h-10 rounded-full border-[1.5px] border-[#ffc107]/50 bg-[#170c45]/90 hover:border-[#ffd54f] hover:shadow-[0_0_16px_rgba(255,213,79,0.4)] text-[#ffd54f] flex items-center justify-center shrink-0 transition-all hover:scale-110 active:scale-95"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      {/* Reference .phase-cards-row (responsive across mobile, tablet, desktop) */}
      <div className="w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5">
        {JOURNEY_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isCompleted = completedPhases.includes(step.id);
          const isUnlocked = idx <= unlockedPhaseIndex || isCompleted;

          return (
            <button
              key={step.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onSelectPhase(step.id)}
              title={isUnlocked ? `Open ${step.label}` : `Complete previous phase to unlock ${step.label}`}
              className={`relative rounded-[16px] bg-[#1a0f47]/88 border p-3 sm:p-4 flex flex-col items-center text-center transition-all ${
                isCompleted
                  ? 'border-[#4caf50]/70 hover:-translate-y-1.5 hover:border-[#00e5ff] hover:shadow-[0_8px_24px_rgba(0,229,255,0.3)]'
                  : isUnlocked
                    ? 'border-violet-300/20 hover:-translate-y-1.5 hover:bg-[#261663]/95 hover:border-[#00e5ff] hover:shadow-[0_8px_24px_rgba(0,229,255,0.3)] cursor-pointer'
                    : 'border-white/10 opacity-60 cursor-not-allowed'
              }`}
            >
              {isCompleted && (
                <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-[#4caf50] text-white flex items-center justify-center">
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              )}
              {!isUnlocked && (
                <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-white/10 text-white/60 flex items-center justify-center">
                  <Lock className="w-3 h-3" />
                </span>
              )}

              <div className="w-10 h-10 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center mb-2.5">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-white leading-tight mb-1">
                {step.label}
              </h3>
              <span className="text-xs text-white/75 leading-snug">{step.desc}</span>
            </button>
          );
        })}
      </div>

      {/* Reference .btn-begin-journey (Sunset Orange Gradient Pill) */}
      <button
        type="button"
        onClick={handleStart}
        className="ref-btn-begin w-full sm:w-auto inline-flex items-center justify-center gap-2.5 sm:gap-3 rounded-full font-display text-base sm:text-xl font-bold px-6 sm:px-9 py-3 sm:py-3.5 active:scale-95"
      >
        <Rocket className="w-5 h-5 shrink-0" />
        <span>Start Python Adventure! →</span>
      </button>

      {/* Reference .bottom-feature-tags */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        {FEATURE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/15 px-4 py-2 text-xs sm:text-sm font-bold text-[#ffd54f]"
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{card.title}</span>
              <span className="text-white/65 font-semibold hidden sm:inline">• {card.subtitle}</span>
            </div>
          );
        })}
      </div>

      {/* Bottom Progress & Reset Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 pb-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121038]/90 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-white/90 tabular-nums">
          <ClipboardCheck className="w-3.5 h-3.5 text-[#00e5ff]" />
          <span>Learning Progress:</span>
          <span className="text-[#00e5ff] font-extrabold">{completedPhases.length}/5</span>
          <span>Phases</span>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#121038]/90 border border-white/15 px-3.5 py-1.5 text-xs font-bold text-white/90 tabular-nums">
          <Zap className="w-3.5 h-3.5 text-[#ffd54f]" />
          <span>XP Earned:</span>
          <span className="text-[#ffd54f] font-extrabold">{xpEarned} XP</span>
        </span>

        <button
          type="button"
          onClick={handleFreshStart}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#121038]/90 hover:bg-[#231e5a] border border-white/15 px-3.5 py-1.5 text-xs font-bold text-white/75 hover:text-white transition-all active:scale-95"
        >
          <RotateCcw className="w-3 h-3 text-[#00e5ff]" />
          <span>Start Fresh</span>
        </button>
      </div>
    </div>
  );
}
