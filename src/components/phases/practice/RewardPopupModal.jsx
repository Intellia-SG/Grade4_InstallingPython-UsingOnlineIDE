import React, { useEffect, useState } from 'react';
import {
  Zap,
  Star,
  ArrowRight,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { ByteMascot } from '../../common/ByteMascot.jsx';
import { StarRating } from './GameShell.jsx';

const CONFETTI_BITS = [
  { left: '10%', color: 'bg-amber-400', delay: '0s' },
  { left: '22%', color: 'bg-emerald-400', delay: '0.15s' },
  { left: '36%', color: 'bg-sky-400', delay: '0.08s' },
  { left: '52%', color: 'bg-violet-400', delay: '0.22s' },
  { left: '68%', color: 'bg-amber-300', delay: '0.1s' },
  { left: '82%', color: 'bg-emerald-300', delay: '0.18s' },
  { left: '90%', color: 'bg-sky-300', delay: '0.05s' },
];

function getCelebrationCopy(reward) {
  if (!reward) return { headline: 'YAY! YOU DID IT!', note: 'Byte is super proud of you!' };

  if (reward.milestoneBonusAwarded >= 50) {
    return {
      headline: 'PYTHON GAME CHAMPION!',
      note: 'You completed all 10 missions!',
    };
  }
  if (reward.milestoneBonusAwarded >= 25) {
    return {
      headline: 'HALF-WAY HERO!',
      note: 'You earned a 25 XP bonus!',
    };
  }
  if (reward.milestoneBonusAwarded >= 15) {
    return {
      headline: '3 MISSIONS COMPLETE!',
      note: 'Byte is proud of you!',
    };
  }
  if (reward.perfectBonusAwarded > 0) {
    return {
      headline: 'AMAZING! PERFECT MISSION!',
      note: 'Extra 5 XP for you!',
    };
  }
  if (!reward.isReplay) {
    return {
      headline: 'HURRAY! MISSION COMPLETED!',
      note: 'You earned 10 XP!',
    };
  }
  return {
    headline: 'GREAT PRACTICE REPLAY!',
    note: 'Completion XP already collected—awesome coding practice!',
  };
}

export function RewardPopupModal({
  reward,
  hasNextMission,
  onNextMission,
  onGoToReflect,
  onReplay,
  onClose,
}) {
  const [displayXp, setDisplayXp] = useState(0);

  useEffect(() => {
    if (!reward) return undefined;
    setDisplayXp(0);
    const target = reward.totalXpDelta;
    if (target <= 0) return undefined;

    let current = 0;
    const step = Math.max(1, Math.ceil(target / 14));
    const timer = setInterval(() => {
      current = Math.min(target, current + step);
      setDisplayXp(current);
      if (current >= target) clearInterval(timer);
    }, 35);

    return () => clearInterval(timer);
  }, [reward]);

  if (!reward) return null;

  const { headline, note } = getCelebrationCopy(reward);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Mission Reward Celebration"
    >
      <div className="stage-card relative w-full max-w-md rounded-3xl p-5 sm:p-6 text-center space-y-4 overflow-hidden animate-[fadeIn_0.22s_ease-out]">
        <div className="flex justify-center -mt-1 mb-1">
          <span className="h-1.5 w-14 rounded-full bg-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.75)]" />
        </div>
        {/* Subtle floating confetti & stars */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 overflow-hidden" aria-hidden="true">
          {CONFETTI_BITS.map((bit, i) => (
            <span
              key={i}
              style={{ left: bit.left, animationDelay: bit.delay }}
              className={`absolute top-2 w-2 h-2 rounded-full ${bit.color} animate-bounce`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close reward popup"
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-indigo-100"
        >
          <X className="w-4 h-4" />
        </button>

        {/* TOP: Celebrating Byte */}
        <div className="flex flex-col items-center pt-1">
          <div className="relative">
            <ByteMascot mood="cheering" size={78} className="animate-bounce-soft" />
            <Sparkles className="w-5 h-5 text-amber-300 absolute -top-1 -right-2 animate-pulse" />
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-amber-300 mt-2">
            {headline}
          </h3>
          <p className="text-xs sm:text-sm font-bold text-white mt-0.5">
            You completed <span className="text-sky-300">{reward.missionTitle}</span>!
          </p>
          <p className="text-xs text-emerald-300 font-semibold mt-0.5">{note}</p>
        </div>

        {/* REWARD BADGES */}
        <div className="rounded-2xl bg-[#110930] border border-violet-400/35 p-4 space-y-3">
          <div className="flex items-center justify-center gap-4">
            {/* Animated XP Box */}
            <div className="flex items-center gap-2 rounded-xl bg-sky-500/15 border border-sky-400/40 px-4 py-2">
              <Zap className="w-5 h-5 text-amber-300 animate-pulse" />
              <div className="text-left">
                <p className="text-[10px] font-bold uppercase text-sky-300">XP Earned</p>
                <p className="text-lg font-extrabold text-white tabular-nums">
                  +{displayXp} XP
                </p>
              </div>
            </div>

            {/* Stars Box */}
            <div className="rounded-xl bg-amber-400/15 border border-amber-400/40 px-4 py-2 text-left">
              <p className="text-[10px] font-bold uppercase text-amber-300 flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400" />
                {reward.newStarsGained > 0
                  ? `+${reward.newStarsGained} Star${reward.newStarsGained > 1 ? 's' : ''} Earned!`
                  : 'Mission Stars'}
              </p>
              <div className="mt-0.5">
                <StarRating count={reward.earnedStars} size="md" />
              </div>
            </div>
          </div>

          {/* Separate Bonus Breakdown Pills */}
          {(reward.perfectBonusAwarded > 0 || reward.milestoneBonusAwarded > 0) && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              {reward.perfectBonusAwarded > 0 && (
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/50 px-3 py-1 text-[11px] font-extrabold text-emerald-200">
                  🌟 PERFECT PERFORMANCE! +{reward.perfectBonusAwarded} BONUS XP
                </span>
              )}
              {reward.milestoneBonusAwarded > 0 && (
                <span className="rounded-full bg-amber-400/25 border border-amber-400 px-3 py-1 text-[11px] font-extrabold text-amber-200">
                  🏆 {reward.milestoneLabel} +{reward.milestoneBonusAwarded} BONUS XP
                </span>
              )}
            </div>
          )}
        </div>

        {/* Friendly Byte Message */}
        <p className="text-xs font-bold text-indigo-100">
          &quot;You&apos;re getting better at Python every time!&quot; — Byte 🤖
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 pt-1">
          {hasNextMission ? (
            <button
              type="button"
              onClick={onNextMission}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-6 py-2.5 shadow-lg transition-all active:scale-95"
            >
              <span>Play Next Mission</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onGoToReflect}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#052E16] font-extrabold text-xs sm:text-sm px-6 py-2.5 shadow-lg transition-all active:scale-95"
            >
              <span>View Reflect Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onReplay}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-full bg-[#24185B] hover:bg-[#31217A] border border-white/15 text-indigo-100 font-bold text-xs sm:text-sm px-5 py-2.5 transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay Game</span>
          </button>
        </div>
      </div>
    </div>
  );
}
