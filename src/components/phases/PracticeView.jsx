import React, { useEffect, useRef, useState } from 'react';
import {
  Star,
  Zap,
  Trophy,
  Play,
  Award,
  CheckCircle2,
  ArrowRight,
  Compass,
  Cpu,
  Crown,
} from 'lucide-react';
import { CARNIVAL_LEVELS, CARNIVAL_MISSIONS } from '../../data/carnivalMissions.js';
import { StageCard, VoiceButton } from '../common/UIPrimitives.jsx';
import { PracticeIcon } from '../common/PhaseIcons.jsx';
import { ByteMascot, ExplorerBadgeSvg } from '../common/ByteMascot.jsx';
import { GameShell, StarRating } from './practice/GameShell.jsx';
import { RewardPopupModal } from './practice/RewardPopupModal.jsx';
import {
  Game1PythonTreasureHunt,
  Game2MatchComputerTools,
  Game3InstallationStepRace,
} from './practice/games/Level1Games.jsx';
import {
  Game4OSDetective,
  Game5FixInstallMachine,
  Game7EditorOrOutput,
} from './practice/games/Level2Games.jsx';
import { Game6BuildOnlineIDE } from './practice/games/Game6BuildOnlineIDE.jsx';
import { Game8CodeBlockBuilder } from './practice/games/Game8CodeBlockBuilder.jsx';
import {
  Game9GuessComputerAnswer,
  Game10UltimateBugRescue,
} from './practice/games/Level3Games.jsx';
import {
  applyMissionCompletion,
  getScoreTotals,
  loadRewardState,
  saveRewardState,
} from '../../utils/rewardStore.js';
import { narrate, preloadNarration, stopNarration } from '../../utils/audio.js';
import { playSuccessSfx } from '../../utils/sfx.js';
import { gameNarration } from '../../utils/narration.js';

export function PracticeView({ onCompletePhase }) {
  const [activeMissionId, setActiveMissionId] = useState(null);
  const [rewardState, setRewardState] = useState(() => loadRewardState());
  const [activePopupReward, setActivePopupReward] = useState(null);
  const [replayNonce, setReplayNonce] = useState(0);
  const [byteMood, setByteMood] = useState('happy');
  const [byteMessage, setByteMessage] = useState('');

  // Prevents duplicate completion events within a single open run of a mission
  const runCompletedRef = useRef(false);

  useEffect(() => {
    saveRewardState(rewardState);
  }, [rewardState]);

  useEffect(() => {
    preloadNarration(gameNarration(activeMissionId || 'carnival'));
  }, [activeMissionId]);

  const totals = getScoreTotals(rewardState);
  const { completedCount, totalStars, xp: totalXP, completionPct: progressPercent } = totals;

  const currentRank =
    completedCount >= 7
      ? 'Level 3 – Coding Champion'
      : completedCount >= 3
        ? 'Level 2 – Smart Coder'
        : 'Level 1 – Little Explorer';

  const recommendedMission =
    CARNIVAL_MISSIONS.find((m) => !rewardState.completedMissions.includes(m.id)) ||
    CARNIVAL_MISSIONS[CARNIVAL_MISSIONS.length - 1];

  const openMission = (id) => {
    stopNarration();
    runCompletedRef.current = false;
    setActivePopupReward(null);
    const mission = CARNIVAL_MISSIONS.find((m) => m.id === id);
    setActiveMissionId(id);
    setByteMood('curious');
    setByteMessage(mission?.byteIntro || '');
  };

  const handleCompleteMission = (missionId, stats) => {
    if (runCompletedRef.current) return;
    runCompletedRef.current = true;
    playSuccessSfx();

    setRewardState((prev) => {
      const { nextState, rewardSummary } = applyMissionCompletion(prev, missionId, stats);
      saveRewardState(nextState);
      setActivePopupReward(rewardSummary);
      return nextState;
    });
  };

  const handleReplayCurrentMission = () => {
    runCompletedRef.current = false;
    setActivePopupReward(null);
    setReplayNonce((n) => n + 1);
    const mission = CARNIVAL_MISSIONS.find((m) => m.id === activeMissionId);
    setByteMood('curious');
    setByteMessage(mission?.byteIntro || '');
  };

  const setByteState = (mood, msg) => {
    setByteMood(mood);
    setByteMessage(msg);
  };

  // --- DEDICATED GAME SCREEN ---
  if (activeMissionId !== null) {
    const mission = CARNIVAL_MISSIONS.find((m) => m.id === activeMissionId);
    const hasNext = activeMissionId < CARNIVAL_MISSIONS.length;
    const earnedStars = rewardState.starsByMission[activeMissionId] || 0;

    const renderGame = () => {
      const commonProps = {
        onComplete: (stats) => handleCompleteMission(activeMissionId, stats),
        setByteState,
      };
      switch (activeMissionId) {
        case 1:
          return <Game1PythonTreasureHunt key={replayNonce} {...commonProps} />;
        case 2:
          return <Game2MatchComputerTools key={replayNonce} {...commonProps} />;
        case 3:
          return <Game3InstallationStepRace key={replayNonce} {...commonProps} />;
        case 4:
          return <Game4OSDetective key={replayNonce} {...commonProps} />;
        case 5:
          return <Game5FixInstallMachine key={replayNonce} {...commonProps} />;
        case 6:
          return <Game6BuildOnlineIDE key={replayNonce} {...commonProps} />;
        case 7:
          return <Game7EditorOrOutput key={replayNonce} {...commonProps} />;
        case 8:
          return <Game8CodeBlockBuilder key={replayNonce} {...commonProps} />;
        case 9:
          return <Game9GuessComputerAnswer key={replayNonce} {...commonProps} />;
        case 10:
          return <Game10UltimateBugRescue key={replayNonce} {...commonProps} />;
        default:
          return null;
      }
    };

    return (
      <>
        <GameShell
          mission={mission}
          byteMood={byteMood}
          byteMessage={byteMessage}
          earnedStars={earnedStars}
          totalStars={totalStars}
          totalXp={totalXP}
          onBack={() => {
            stopNarration();
            setActivePopupReward(null);
            setActiveMissionId(null);
          }}
          hasNextMission={hasNext}
          onNextMission={() => openMission(activeMissionId + 1)}
          onGoToReflect={onCompletePhase}
        >
          {renderGame()}
        </GameShell>

        <RewardPopupModal
          reward={activePopupReward}
          hasNextMission={hasNext}
          onNextMission={() => openMission(activeMissionId + 1)}
          onGoToReflect={() => {
            setActivePopupReward(null);
            onCompletePhase();
          }}
          onReplay={handleReplayCurrentMission}
          onClose={() => setActivePopupReward(null)}
        />
      </>
    );
  }

  // --- PRACTICE CARNIVAL HUB ---
  const explorerUnlocked = completedCount >= 5 || totalStars >= 15;
  const championUnlocked = completedCount === 10;

  return (
    <StageCard accentColor="emerald">
      {/* A. WELCOME HEADER + LIVE SCOREBOARD BADGES */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div className="flex items-center gap-3.5">
          <ByteMascot
            mood={championUnlocked ? 'cheering' : 'happy'}
            size={62}
            className="animate-float-slow shrink-0"
          />
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-widest text-emerald-300">
              <PracticeIcon className="w-3.5 h-3.5" />
              <span>PHASE 4 — PRACTICE ARCADE</span>
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
              Byte&apos;s Coding Carnival
            </h1>
            <p className="text-xs sm:text-sm font-bold text-amber-300">
              10 exciting missions. One coding adventure!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-[#120A33] border border-amber-400/40 px-3.5 py-1.5 text-xs font-extrabold text-amber-300 tabular-nums">
            ⭐ Stars: {totalStars} / 30
          </span>
          <span className="rounded-full bg-[#120A33] border border-sky-400/40 px-3.5 py-1.5 text-xs font-extrabold text-sky-300 tabular-nums">
            ⚡ XP: {totalXP}
          </span>
          <VoiceButton
            label="Hear Voice"
            onClick={() => narrate(gameNarration('carnival'))}
          />
          <button
            type="button"
            onClick={onCompletePhase}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#24185B] hover:bg-[#31217A] border border-violet-400/35 px-4 py-2 text-xs font-extrabold text-indigo-100 transition-all"
          >
            <span>Reflect Phase</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* B. JOURNEY PROGRESS STRIP */}
      <div className="sub-panel rounded-2xl p-4 mb-5 space-y-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-xl bg-[#110930] border border-white/10 px-3 py-2">
            <p className="text-[10px] font-bold uppercase text-indigo-300">Missions</p>
            <p className="text-base sm:text-lg font-extrabold text-white tabular-nums">
              {completedCount} / 10
            </p>
          </div>
          <div className="rounded-xl bg-[#110930] border border-amber-400/25 px-3 py-2">
            <p className="text-[10px] font-bold uppercase text-amber-300">Stars Earned</p>
            <p className="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-1 tabular-nums">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{totalStars} / 30</span>
            </p>
          </div>
          <div className="rounded-xl bg-[#110930] border border-sky-400/25 px-3 py-2">
            <p className="text-[10px] font-bold uppercase text-sky-300">XP Points</p>
            <p className="text-base sm:text-lg font-extrabold text-sky-200 flex items-center gap-1 tabular-nums">
              <Zap className="w-4 h-4 text-sky-400" />
              <span>{totalXP} XP</span>
            </p>
          </div>
          <div className="rounded-xl bg-[#110930] border border-emerald-400/25 px-3 py-2">
            <p className="text-[10px] font-bold uppercase text-emerald-300">Current Rank</p>
            <p className="text-xs sm:text-sm font-extrabold text-emerald-200 truncate">{currentRank}</p>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex justify-between text-[11px] font-bold text-indigo-200">
            <span>Carnival Adventure Progress (+10 XP / game • +5 XP perfect • Milestone bonuses!)</span>
            <span className="text-emerald-300 tabular-nums">{progressPercent}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-[#0D0726] border border-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-400 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* C. FEATURED MISSION SPOTLIGHT */}
      <div className="rounded-2xl bg-gradient-to-r from-[#211554] via-[#1B1348] to-[#14204D] border border-amber-400/45 p-4 sm:p-5 mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-[#100930] border border-amber-400/50 flex items-center justify-center text-3xl shrink-0 shadow-lg">
            {recommendedMission.emoji}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-400 text-[#1A103D] px-2.5 py-0.5 text-[10px] font-extrabold uppercase">
                {completedCount === 10 ? 'Replay Mission' : 'Recommended Next'}
              </span>
              <span className="text-xs font-bold text-sky-300">
                Mission {recommendedMission.id} • {recommendedMission.difficulty}
              </span>
              {recommendedMission.signature && (
                <span className="text-[11px] font-extrabold text-amber-300">⭐ Signature Mission</span>
              )}
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              {recommendedMission.title}
            </h2>
            <p className="text-xs sm:text-sm text-indigo-100 max-w-2xl">
              {recommendedMission.story}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => openMission(recommendedMission.id)}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-sm px-6 py-3 shadow-lg shadow-amber-500/25 shrink-0 transition-all active:scale-95"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>Start Mission</span>
        </button>
      </div>

      {/* D. MISSION JOURNEY — 3 DISTINCT LEVEL LAYOUTS */}
      <div className="space-y-5 mb-6">
        {/* LEVEL 1 – LITTLE EXPLORER */}
        <section className="rounded-2xl bg-[#120B34]/90 border border-emerald-400/30 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Compass className="w-5 h-5 text-emerald-400" />
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-emerald-300">
                  {CARNIVAL_LEVELS[0].title}
                </h3>
                <p className="text-[11px] text-indigo-200">{CARNIVAL_LEVELS[0].subtitle}</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-0.5 text-[11px] font-bold text-emerald-200">
              Games 1–3 • Easy
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {CARNIVAL_MISSIONS.filter((m) => m.level === 1).map((m) => {
              const stars = rewardState.starsByMission[m.id] || 0;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => openMission(m.id)}
                  className={`group rounded-2xl border p-3.5 text-left flex items-center gap-3 transition-all active:scale-95 ${
                    stars > 0
                      ? 'bg-emerald-500/15 border-emerald-400/50 hover:bg-emerald-500/20'
                      : 'bg-[#191244] border-white/15 hover:border-emerald-400'
                  }`}
                >
                  <span className="w-12 h-12 rounded-full bg-[#0E0829] border-2 border-emerald-400/60 flex items-center justify-center text-2xl shrink-0 group-hover:scale-105 transition-transform">
                    {m.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[10px] font-extrabold uppercase text-emerald-300">
                        Step {m.id}
                      </span>
                      <StarRating count={stars} />
                    </div>
                    <p className="text-xs sm:text-sm font-extrabold text-white truncate">{m.title}</p>
                    <p className="text-[11px] text-indigo-200/80 truncate">{m.mechanic}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* LEVEL 2 – SMART CODER */}
        <section className="rounded-2xl bg-[#120B34]/90 border border-sky-400/35 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Cpu className="w-5 h-5 text-sky-400" />
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-sky-300">
                  {CARNIVAL_LEVELS[1].title}
                </h3>
                <p className="text-[11px] text-indigo-200">{CARNIVAL_LEVELS[1].subtitle}</p>
              </div>
            </div>
            <span className="rounded-full bg-sky-500/15 border border-sky-400/35 px-3 py-0.5 text-[11px] font-bold text-sky-200">
              Games 4–7 • Medium
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CARNIVAL_MISSIONS.filter((m) => m.level === 2).map((m) => {
              const stars = rewardState.starsByMission[m.id] || 0;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => openMission(m.id)}
                  className={`rounded-2xl border p-4 text-left flex items-center justify-between gap-3 transition-all active:scale-95 ${
                    m.signature
                      ? 'md:col-span-2 bg-gradient-to-r from-sky-500/20 via-[#1B1452] to-amber-400/15 border-amber-400/60 hover:border-amber-300 shadow-lg'
                      : stars > 0
                        ? 'bg-emerald-500/15 border-emerald-400/45'
                        : 'bg-[#181143] border-white/15 hover:border-sky-400'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-12 h-12 rounded-xl bg-[#0D0826] border border-sky-400/40 flex items-center justify-center text-2xl shrink-0">
                      {m.emoji}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-extrabold uppercase text-sky-300">
                          Mission {m.id}
                        </span>
                        {m.signature && (
                          <span className="rounded-full bg-amber-400 text-[#1A103D] px-2 py-0.5 text-[10px] font-extrabold">
                            ⭐ SIGNATURE ACTIVITY
                          </span>
                        )}
                      </div>
                      <p className="text-sm font-extrabold text-white truncate">{m.title}</p>
                      <p className="text-[11px] text-indigo-200 truncate">{m.mechanic}</p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <StarRating count={stars} />
                    <span className="text-[11px] font-extrabold text-amber-300">
                      {stars > 0 ? 'Replay →' : 'Play →'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* LEVEL 3 – CODING CHAMPION */}
        <section className="rounded-2xl bg-[#120B34]/90 border border-amber-400/35 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-amber-300">
                  {CARNIVAL_LEVELS[2].title}
                </h3>
                <p className="text-[11px] text-indigo-200">{CARNIVAL_LEVELS[2].subtitle}</p>
              </div>
            </div>
            <span className="rounded-full bg-amber-400/15 border border-amber-400/35 px-3 py-0.5 text-[11px] font-bold text-amber-200">
              Games 8–10 • Hard
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {CARNIVAL_MISSIONS.filter((m) => m.level === 3).map((m) => {
              const stars = rewardState.starsByMission[m.id] || 0;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => openMission(m.id)}
                  className={`rounded-2xl border p-4 text-left flex flex-col justify-between gap-3 transition-all active:scale-95 ${
                    m.signature
                      ? 'bg-gradient-to-br from-violet-600/30 to-sky-500/15 border-amber-400/60 hover:border-amber-300'
                      : m.finalChallenge
                        ? 'bg-gradient-to-br from-rose-500/20 to-amber-500/15 border-rose-400/50 hover:border-amber-300'
                        : 'bg-[#181143] border-white/15 hover:border-amber-400'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-2xl">{m.emoji}</span>
                    <StarRating count={stars} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 mb-0.5">
                      <span className="text-[10px] font-extrabold uppercase text-amber-300">
                        Mission {m.id}
                      </span>
                      {m.signature && (
                        <span className="rounded-full bg-amber-400 text-[#1A103D] px-2 py-0.5 text-[9px] font-extrabold">
                          SIGNATURE
                        </span>
                      )}
                      {m.finalChallenge && (
                        <span className="rounded-full bg-rose-500 text-white px-2 py-0.5 text-[9px] font-extrabold">
                          FINAL BOSS
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-extrabold text-white">{m.title}</p>
                    <p className="text-[11px] text-indigo-200 mt-0.5">{m.mechanic}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* E. ACHIEVEMENTS BAR */}
      <div className="sub-panel rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className={explorerUnlocked ? 'opacity-100' : 'opacity-40 grayscale'}>
            <ExplorerBadgeSvg className="w-14 h-14 shrink-0" />
          </div>
          <div>
            <p className="text-xs sm:text-sm font-extrabold text-white flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-300" />
              <span>Carnival Achievements</span>
            </p>
            <p className="text-xs text-indigo-200">
              {championUnlocked
                ? '🏆 Coding Carnival Champion! All 10 missions conquered!'
                : explorerUnlocked
                  ? '✅ Python Explorer Badge Unlocked! Finish all 10 for Carnival Champion!'
                  : 'Earn 15 Stars or complete 5 missions to unlock the Python Explorer Badge!'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-extrabold ${
              explorerUnlocked
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-white/5 border-white/10 text-indigo-300'
            }`}
          >
            {explorerUnlocked && <CheckCircle2 className="w-3.5 h-3.5" />}
            <span>Python Explorer</span>
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-extrabold ${
              championUnlocked
                ? 'bg-amber-400/25 border-amber-400 text-amber-200'
                : 'bg-white/5 border-white/10 text-indigo-300'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>Carnival Champion ({completedCount}/10)</span>
          </span>
        </div>
      </div>
    </StageCard>
  );
}
