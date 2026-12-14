import React, { useEffect, useState } from 'react';
import {
  Volume2,
  ArrowRight,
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
  {
    id: 'wonder',
    label: 'Wonder',
    desc: 'Discover Python',
    icon: WonderIcon,
    ring: 'border-amber-400/80 bg-amber-500/15 shadow-[0_0_16px_rgba(251,191,36,0.28)]',
    idleRing: 'border-amber-400/40 bg-amber-500/10',
    labelColor: 'text-amber-300',
  },
  {
    id: 'story',
    label: 'Story',
    desc: 'Explore Python Installation & Online IDE',
    icon: StoryIcon,
    ring: 'border-sky-400/80 bg-sky-500/15 shadow-[0_0_16px_rgba(56,189,248,0.28)]',
    idleRing: 'border-sky-400/40 bg-sky-500/10',
    labelColor: 'text-sky-300',
  },
  {
    id: 'simulate',
    label: 'Simulate',
    desc: 'Prepare a Computer and Explore the IDE',
    icon: SimulateIcon,
    ring: 'border-blue-400/80 bg-blue-500/15 shadow-[0_0_16px_rgba(96,165,250,0.28)]',
    idleRing: 'border-blue-400/40 bg-blue-500/10',
    labelColor: 'text-blue-300',
  },
  {
    id: 'practice',
    label: 'Practice',
    desc: 'Play Python Coding Games',
    icon: PracticeIcon,
    ring: 'border-emerald-400/80 bg-emerald-500/15 shadow-[0_0_16px_rgba(52,211,153,0.28)]',
    idleRing: 'border-emerald-400/40 bg-emerald-500/10',
    labelColor: 'text-emerald-300',
  },
  {
    id: 'reflect',
    label: 'Reflect',
    desc: 'Test Your Knowledge & Earn Rewards',
    icon: ReflectIcon,
    ring: 'border-orange-400/80 bg-orange-500/15 shadow-[0_0_16px_rgba(251,146,60,0.28)]',
    idleRing: 'border-orange-400/40 bg-orange-500/10',
    labelColor: 'text-amber-300',
  },
];

const FEATURE_CARDS = [
  {
    icon: InstallCardIcon,
    badgeBg: 'bg-sky-500/15 border-sky-400/35',
    hoverBorder: 'hover:border-sky-400/45',
    titleColor: 'text-sky-300',
    title: 'Python Installation',
    subtitle: 'Get your computer ready',
  },
  {
    icon: OnlineIdeCardIcon,
    badgeBg: 'bg-violet-500/15 border-violet-400/35',
    hoverBorder: 'hover:border-violet-400/50',
    titleColor: 'text-violet-200',
    title: 'Online IDE',
    subtitle: 'Explore coding in your browser',
  },
  {
    icon: MissionsCardIcon,
    badgeBg: 'bg-amber-500/15 border-amber-400/35',
    hoverBorder: 'hover:border-amber-400/45',
    titleColor: 'text-amber-300',
    title: 'Python Missions',
    subtitle: 'Earn XP, stars and badges',
  },
];

const WELCOME_SPEECH =
  "Hey, Explorer! I'm Byte. Today, we're going on an exciting adventure to discover Python, prepare our computer and write our very first program!";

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

  const renderPhaseNode = (step, idx) => {
    const Icon = step.icon;
    const isCompleted = completedPhases.includes(step.id);
    const isUnlocked = idx <= unlockedPhaseIndex || isCompleted;
    const isActiveNext = idx === unlockedPhaseIndex && !isCompleted;

    return (
      <button
        key={step.id}
        type="button"
        disabled={!isUnlocked}
        onClick={() => isUnlocked && onSelectPhase(step.id)}
        className={`group flex flex-col items-center text-center w-28 sm:w-32 transition-all ${
          isUnlocked ? 'cursor-pointer hover:-translate-y-0.5' : 'cursor-not-allowed opacity-60'
        }`}
      >
        <div
          className={`relative w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all ${
            isCompleted
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.28)]'
              : isActiveNext
                ? step.ring
                : isUnlocked
                  ? `${step.idleRing} group-hover:scale-105`
                  : 'bg-[#120A33] border-white/15 opacity-75'
          }`}
        >
          {isCompleted ? (
            <span className="w-6 h-6 rounded-md bg-emerald-500 text-[#052E16] flex items-center justify-center">
              <Check className="w-4 h-4 stroke-[3]" />
            </span>
          ) : (
            <Icon className="w-6 h-6" />
          )}

          {!isUnlocked && (
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#1B1347] border border-white/20 flex items-center justify-center">
              <Lock className="w-2.5 h-2.5 text-indigo-300" />
            </span>
          )}
        </div>

        <span
          className={`text-xs font-extrabold mt-1.5 ${
            isCompleted ? 'text-emerald-300' : isActiveNext ? step.labelColor : 'text-white'
          }`}
        >
          {step.label}
        </span>
        <span className="text-[10px] text-indigo-200/85 leading-tight mt-0.5">{step.desc}</span>
      </button>
    );
  };

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col items-center text-center space-y-4 sm:space-y-5 py-1 animate-[fadeIn_0.25s_ease-out]">
      {/* Top Module Badge */}
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#191142]/90 border border-amber-400/35 px-4 py-1 text-[11px] font-extrabold tracking-wider text-amber-300 shadow-md">
        <Sparkles className="w-3 h-3" />
        <span>GRADE 4 CODING • PYTHON MODULE</span>
      </span>

      {/* Main Heading */}
      <div className="space-y-2">
        <h1 className="font-display text-3xl sm:text-4xl md:text-[2.85rem] font-bold text-white tracking-tight leading-tight">
          Byte&apos;s{' '}
          <span className="text-amber-400 drop-shadow-[0_0_14px_rgba(251,191,36,0.3)]">
            Python
          </span>{' '}
          <span className="text-sky-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.22)]">
            Adventure
          </span>
        </h1>

        {/* Byte Mascot Centered Below Heading */}
        <div className="flex justify-center pt-1">
          <ByteMascot
            mood={byteReacted ? 'cheering' : 'happy'}
            size={66}
            className="animate-float-slow"
          />
        </div>
      </div>

      {/* Rounded White Speech Bubble with Voice Button */}
      <div className="w-full max-w-2xl rounded-3xl sm:rounded-full bg-white text-[#1A103D] px-5 sm:px-6 py-3 shadow-[0_14px_34px_rgba(6,3,20,0.45)] flex items-center justify-between gap-3">
        <p className="text-xs sm:text-sm font-extrabold leading-snug text-center flex-1 text-[#24165E]">
          &quot;Hey, Explorer! I&apos;m Byte. Today, we&apos;re going on an exciting adventure to discover{' '}
          <span className="text-indigo-700 underline decoration-amber-400 decoration-2 underline-offset-2">
            Python
          </span>
          , prepare our{' '}
          <span className="text-sky-700">computer</span> and write our very first{' '}
          <span className="text-emerald-700">program</span>!&quot;
        </p>
        <button
          type="button"
          onClick={() => narrate(introNarration())}
          aria-label="Hear Byte's welcome voice"
          className="w-9 h-9 rounded-full bg-[#24165E] hover:bg-[#321F80] text-amber-300 flex items-center justify-center shrink-0 shadow-md transition-all active:scale-95"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      {/* Subheading */}
      <p className="text-xs sm:text-sm text-indigo-100/95 font-semibold max-w-lg leading-relaxed px-2">
        Discover <span className="text-sky-300 font-bold">Python</span>, prepare your computer, explore an{' '}
        <span className="text-amber-300 font-bold">Online IDE</span> and become a{' '}
        <span className="text-emerald-300 font-bold">Junior Python Coder</span>!
      </p>

      {/* Central Card: YOUR PYTHON LEARNING JOURNEY */}
      <section className="stage-card w-full max-w-2xl rounded-2xl p-4 sm:p-6 space-y-4">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-300/90">
          YOUR PYTHON LEARNING JOURNEY
        </p>

        {/* Row 1: Wonder -> Story -> Simulate */}
        <div className="flex flex-wrap items-start justify-center gap-3 sm:gap-4">
          {renderPhaseNode(JOURNEY_STEPS[0], 0)}
          <ArrowRight className="hidden sm:block w-4 h-4 text-indigo-400/55 mt-3.5 shrink-0" />
          {renderPhaseNode(JOURNEY_STEPS[1], 1)}
          <ArrowRight className="hidden sm:block w-4 h-4 text-indigo-400/55 mt-3.5 shrink-0" />
          {renderPhaseNode(JOURNEY_STEPS[2], 2)}
        </div>

        {/* Row 2: Practice -> Reflect */}
        <div className="flex flex-wrap items-start justify-center gap-3 sm:gap-6">
          {renderPhaseNode(JOURNEY_STEPS[3], 3)}
          <ArrowRight className="hidden sm:block w-4 h-4 text-indigo-400/55 mt-3.5 shrink-0" />
          {renderPhaseNode(JOURNEY_STEPS[4], 4)}
        </div>
      </section>

      {/* Main Yellow CTA */}
      <button
        type="button"
        onClick={handleStart}
        className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-sm sm:text-base px-8 py-3.5 shadow-[0_8px_26px_rgba(251,191,36,0.3)] transition-all hover:-translate-y-0.5 active:scale-95"
      >
        <Rocket className="w-4 h-4" />
        <span>Start Python Adventure! →</span>
      </button>

      {/* 3 Informational Feature Cards */}
      <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        {FEATURE_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className={`rounded-2xl bg-[#150D38]/85 border border-violet-400/20 ${card.hoverBorder} px-4 py-3.5 flex flex-col items-center text-center space-y-1.5 transition-all hover:-translate-y-0.5`}
            >
              <span className={`w-9 h-9 rounded-xl border flex items-center justify-center ${card.badgeBg}`}>
                <Icon className="w-5 h-5" />
              </span>
              <p className={`text-xs font-extrabold ${card.titleColor}`}>{card.title}</p>
              <p className="text-[11px] text-indigo-200/85">{card.subtitle}</p>
            </div>
          );
        })}
      </div>

      {/* Bottom Progress & Reset Strip */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1 pb-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#150D38]/90 border border-sky-400/20 px-3.5 py-1.5 text-[11px] font-bold text-indigo-100 tabular-nums">
          <ClipboardCheck className="w-3.5 h-3.5 text-sky-300" />
          <span>Learning Progress:</span>
          <span className="text-sky-300 font-extrabold">{completedPhases.length}/5</span>
          <span>Phases</span>
        </span>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#150D38]/90 border border-amber-400/20 px-3.5 py-1.5 text-[11px] font-bold text-indigo-100 tabular-nums">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span>XP Earned:</span>
          <span className="text-amber-300 font-extrabold">{xpEarned} XP</span>
        </span>

        <button
          type="button"
          onClick={handleFreshStart}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#150D38]/90 hover:bg-[#221656] border border-white/15 px-3.5 py-1.5 text-[11px] font-bold text-indigo-200/85 hover:text-white transition-all active:scale-95"
        >
          <RotateCcw className="w-3 h-3 text-violet-300" />
          <span>Start Fresh</span>
        </button>
      </div>
    </div>
  );
}
