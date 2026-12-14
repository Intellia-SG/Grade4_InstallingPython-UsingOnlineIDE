import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Sparkles,
  Award,
  Zap,
} from 'lucide-react';
import { StageCard, VoiceButton } from '../../common/UIPrimitives.jsx';
import { ByteMascot } from '../../common/ByteMascot.jsx';
import { narrate } from '../../../utils/audio.js';
import { gameNarration } from '../../../utils/narration.js';

const DIFFICULTY_STYLES = {
  Easy: 'bg-emerald-500/20 border-emerald-400/45 text-emerald-300',
  Medium: 'bg-sky-500/20 border-sky-400/45 text-sky-300',
  'Medium–Hard': 'bg-violet-500/25 border-violet-400/50 text-violet-200',
  Hard: 'bg-amber-500/20 border-amber-400/45 text-amber-300',
};

export function StarRating({ count = 0, max = 3, size = 'sm' }) {
  const dim = size === 'lg' ? 'w-6 h-6' : size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5';
  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${count} of ${max} stars`}>
      {Array.from({ length: max }).map((_, idx) => (
        <Star
          key={idx}
          className={`${dim} ${
            idx < count ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.6)]' : 'text-slate-600'
          }`}
        />
      ))}
    </div>
  );
}

/**
 * Dedicated workspace frame for each of the 10 Carnival missions.
 * Provides consistent Back, progress, Byte story banner, Voice, and Next Mission controls
 * while leaving each game's inner layout completely unique.
 */
export function GameShell({
  mission,
  byteMood = 'happy',
  byteMessage,
  earnedStars,
  totalStars = 0,
  totalXp = 0,
  onBack,
  onNextMission,
  hasNextMission,
  onGoToReflect,
  children,
}) {
  const diffStyle = DIFFICULTY_STYLES[mission.difficulty] || DIFFICULTY_STYLES.Easy;

  return (
    <StageCard accentColor={mission.signature ? 'amber' : 'emerald'}>
      {/* Top Bar: Back + Mission Pill + Progress + Voice */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1347] hover:bg-[#291D66] border border-white/15 px-3.5 py-1.5 text-xs font-extrabold text-indigo-100 transition-all active:scale-95"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Carnival Hub</span>
          </button>

          <span className={`rounded-full border px-3 py-1 text-[11px] font-extrabold ${diffStyle}`}>
            {mission.difficulty}
          </span>

          {mission.signature && (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-400/50 px-3 py-1 text-[11px] font-extrabold text-amber-300">
              <Sparkles className="w-3 h-3" />
              Signature Mission
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#120A33] border border-amber-400/35 px-3 py-1 text-xs font-extrabold text-amber-300 tabular-nums">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            Stars: {totalStars} / 30
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#120A33] border border-sky-400/35 px-3 py-1 text-xs font-extrabold text-sky-300 tabular-nums">
            <Zap className="w-3.5 h-3.5 text-sky-300" />
            XP: {totalXp}
          </span>
          <span className="rounded-full bg-[#120A33] border border-violet-400/30 px-3 py-1 text-xs font-extrabold text-indigo-200 tabular-nums">
            Mission {mission.id} of 10
          </span>
          <VoiceButton
            variant="subtle"
            label="Voice"
            onClick={() => narrate(gameNarration(mission.id))}
          />
        </div>
      </div>

      {/* Title & Byte Story Banner */}
      <div className="rounded-2xl bg-[#1C144A]/90 border border-violet-400/30 p-3.5 sm:p-4 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <ByteMascot
            mood={earnedStars > 0 ? 'cheering' : byteMood}
            size={54}
            className="shrink-0"
          />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg">{mission.emoji}</span>
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                Game {mission.id}: {mission.title}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-indigo-100 font-semibold mt-0.5">
              {byteMessage || mission.story}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
          <div className="rounded-xl bg-[#110930] border border-white/10 px-3 py-1.5 text-center">
            <p className="text-[10px] font-bold uppercase text-indigo-300">Mission Stars</p>
            <StarRating count={earnedStars || 0} size="md" />
          </div>
        </div>
      </div>

      {/* Main Game Workspace */}
      <div>{children}</div>

      {/* Completion Celebration Footer */}
      {earnedStars > 0 && (
        <div className="mt-5 rounded-2xl bg-gradient-to-r from-emerald-500/20 via-violet-500/20 to-amber-500/20 border border-emerald-400/45 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-emerald-500/25 border border-emerald-400 flex items-center justify-center">
              <Award className="w-5 h-5 text-amber-300" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-emerald-200 flex items-center gap-2">
                <span>Mission {mission.id} Complete!</span>
                <StarRating count={earnedStars} size="sm" />
              </p>
              <p className="text-xs text-indigo-100 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-amber-300" />
                Total Score: {totalXp} XP • {totalStars}/30 Stars! Replay anytime or move ahead.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasNextMission ? (
              <button
                type="button"
                onClick={onNextMission}
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-5 py-2.5 shadow-lg transition-all active:scale-95"
              >
                <span>Next Mission</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onGoToReflect}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#052E16] font-extrabold text-xs sm:text-sm px-5 py-2.5 shadow-lg transition-all active:scale-95"
              >
                <span>Go to Reflect &amp; Final Badge</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </StageCard>
  );
}
