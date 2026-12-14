import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  Star,
  Zap,
  Trophy,
  Sparkles,
  Award,
  Terminal,
  RotateCcw,
} from 'lucide-react';
import { StageCard, VoiceButton } from '../common/UIPrimitives.jsx';
import { ReflectIcon } from '../common/PhaseIcons.jsx';
import { ByteMascot, ExplorerBadgeSvg } from '../common/ByteMascot.jsx';
import {
  getAchievementStatuses,
  getScoreTotals,
  loadRewardState,
  saveRewardState,
} from '../../utils/rewardStore.js';
import { narrate, preloadNarration } from '../../utils/audio.js';
import { reflectNarration, finalBadgeNarration } from '../../utils/narration.js';

const QUICK_QUESTIONS = [
  {
    id: 'q1',
    question: 'What do we need to do to use Python directly on our computer?',
    options: ['Install Python', 'Play a game', 'Open a music player'],
    correct: 'Install Python',
    rightFeedback: 'Yes! Installing Python lets our computer understand and run Python directly!',
    tryFeedback: 'Good try! Think about what sets Python up on a computer.',
  },
  {
    id: 'q2',
    question: 'What is an Online IDE used for?',
    options: ['Writing and running code in a browser', 'Watching movies', 'Drawing pictures'],
    correct: 'Writing and running code in a browser',
    rightFeedback: 'Spot on! An Online IDE lets us write and run Python code right inside a web browser!',
    tryFeedback: 'Almost! Remember what Pixel showed Byte in a web browser!',
  },
];

export function ReflectView({ onOpenLab, onBadgeEarned }) {
  const [rewardState, setRewardState] = useState(() => loadRewardState());
  const [showCelebration, setShowCelebration] = useState(false);

  // Sync latest saved progress whenever Reflect mounts & preload Reflect audio
  useEffect(() => {
    setRewardState(loadRewardState());
    preloadNarration([...reflectNarration(), ...finalBadgeNarration()]);
  }, []);

  const totals = getScoreTotals(rewardState);
  const achievements = getAchievementStatuses(rewardState);
  const unlockedBadgeCount = achievements.filter((a) => a.unlocked).length;

  const answers = rewardState.reflectAnswers || {};
  const bothAnswered = Boolean(answers.q1 && answers.q2);
  const bothCorrect =
    answers.q1 === QUICK_QUESTIONS[0].correct && answers.q2 === QUICK_QUESTIONS[1].correct;

  const nextXpMilestone = totals.xp < 60 ? 60 : totals.xp < 120 ? 120 : 240;
  const xpProgressPct = Math.min(100, Math.round((totals.xp / nextXpMilestone) * 100));

  const handleSelectChip = (qId, option) => {
    setRewardState((prev) => {
      const next = {
        ...prev,
        reflectAnswers: { ...(prev.reflectAnswers || {}), [qId]: option },
      };
      saveRewardState(next);
      return next;
    });
  };

  const handleCompleteAdventure = () => {
    setRewardState((prev) => {
      const next = { ...prev, adventureCompleted: true };
      saveRewardState(next);
      return next;
    });
    setShowCelebration(true);
    onBadgeEarned();
  };

  // --- FINAL CELEBRATION SCREEN ---
  if (showCelebration) {
    const updatedAchievements = getAchievementStatuses(rewardState);
    const unlockedList = updatedAchievements.filter((a) => a.unlocked);

    return (
      <StageCard accentColor="orange">
        <div className="rounded-3xl bg-gradient-to-br from-violet-600/25 via-[#160D3B] to-emerald-500/20 border border-amber-400/50 p-6 sm:p-8 text-center space-y-5">
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center justify-center gap-4">
              <ByteMascot mood="cheering" size={76} className="animate-bounce-soft" />
              <ExplorerBadgeSvg className="w-28 h-28 animate-float-slow" />
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-400/60 px-4 py-1 text-xs font-extrabold text-amber-300">
              <Trophy className="w-4 h-4" />
              YOU ARE A PYTHON SUPERSTAR!
            </span>

            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white max-w-2xl">
              &quot;You did it, Explorer! You discovered Python, explored an Online IDE and completed your coding adventure!&quot;
            </h2>
          </div>

          {/* Summary Score Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-[#110930] border border-sky-400/40 p-3.5">
              <p className="text-[11px] font-bold uppercase text-sky-300">Total XP</p>
              <p className="text-2xl font-extrabold text-white mt-0.5 tabular-nums">{totals.xp} XP</p>
            </div>
            <div className="rounded-2xl bg-[#110930] border border-amber-400/40 p-3.5">
              <p className="text-[11px] font-bold uppercase text-amber-300">Stars Earned</p>
              <p className="text-2xl font-extrabold text-amber-300 mt-0.5 tabular-nums">
                {totals.totalStars} / {totals.maxStars} ⭐
              </p>
            </div>
            <div className="rounded-2xl bg-[#110930] border border-emerald-400/40 p-3.5">
              <p className="text-[11px] font-bold uppercase text-emerald-300">Games Completed</p>
              <p className="text-2xl font-extrabold text-emerald-300 mt-0.5 tabular-nums">
                {totals.completedCount} / {totals.totalGames}
              </p>
            </div>
          </div>

          {/* Unlocked Badges Row */}
          <div className="max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-extrabold uppercase tracking-wider text-indigo-200">
              Unlocked Achievement Badges ({unlockedList.length}/{updatedAchievements.length})
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {unlockedList.map((badge) => (
                <span
                  key={badge.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/45 px-3 py-1 text-xs font-extrabold text-emerald-100"
                >
                  <span>{badge.icon}</span>
                  <span>{badge.title}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <VoiceButton
              label="Hear Celebration"
              onClick={() => narrate(finalBadgeNarration())}
            />
            <button
              type="button"
              onClick={onOpenLab}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-sm px-6 py-3 shadow-lg transition-all active:scale-95"
            >
              <Terminal className="w-4 h-4" />
              <span>Keep Coding in Python Lab</span>
            </button>
            <button
              type="button"
              onClick={() => setShowCelebration(false)}
              className="inline-flex items-center gap-2 rounded-full bg-[#21164F] hover:bg-[#2C1E66] border border-white/15 text-indigo-100 font-bold text-sm px-5 py-3 transition-all"
            >
              <RotateCcw className="w-4 h-4 text-sky-300" />
              <span>Back to Achievement Dashboard</span>
            </button>
          </div>
        </div>
      </StageCard>
    );
  }

  return (
    <StageCard accentColor="orange">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-orange-500/15 border border-orange-400/40 flex items-center justify-center shrink-0">
            <ReflectIcon className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-orange-300">
              PHASE 5 — REFLECT &amp; ACHIEVEMENTS
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              You&apos;re a Python Superstar!
            </h1>
            <p className="text-xs sm:text-sm text-indigo-100 font-semibold">
              Look at your amazing achievements and share what you discovered with Byte!
            </p>
          </div>
        </div>

        <VoiceButton
          label="Hear Byte"
          onClick={() => narrate(reflectNarration())}
        />
      </div>

      {/* Byte Trophy Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#1F154D]/90 border border-violet-400/35 p-4 mb-5">
        <div className="flex items-center gap-3.5">
          <ByteMascot mood={bothCorrect ? 'cheering' : 'happy'} size={58} className="shrink-0" />
          <p className="text-xs sm:text-sm font-bold text-white leading-snug">
            &quot;Wow, Explorer! You have completed your Python adventure. Let&apos;s see how many stars and points you collected!&quot;
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/15 border border-amber-400/40 px-3.5 py-1.5 text-xs font-extrabold text-amber-300 shrink-0 self-start sm:self-center">
          <Trophy className="w-4 h-4" />
          <span>{unlockedBadgeCount}/8 Badges</span>
        </div>
      </div>

      {/* 3 PROMINENT LIVE SCOREBOARD CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* CARD 1: MISSIONS COMPLETED */}
        <div className="sub-panel rounded-2xl p-4 border border-emerald-400/35 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              Missions Completed
            </span>
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="font-display text-3xl font-bold text-white tabular-nums">
            {totals.completedCount} / {totals.totalGames}
          </p>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-indigo-200">
              <span>Carnival Completion</span>
              <span className="text-emerald-300 tabular-nums">{totals.completionPct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#0D0726] overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${totals.completionPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* CARD 2: STARS EARNED */}
        <div className="sub-panel rounded-2xl p-4 border border-amber-400/35 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Stars Earned
            </span>
            <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
          </div>
          <p className="font-display text-3xl font-bold text-amber-300 tabular-nums">
            {totals.totalStars} / {totals.maxStars}
          </p>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-indigo-200">
              <span>Star Collector Goal (15+)</span>
              <span className="text-amber-300 tabular-nums">
                {Math.round((totals.totalStars / totals.maxStars) * 100)}%
              </span>
            </div>
            <div className="h-2 rounded-full bg-[#0D0726] overflow-hidden">
              <div
                className="h-full bg-amber-400 transition-all duration-500"
                style={{ width: `${Math.round((totals.totalStars / totals.maxStars) * 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* CARD 3: EXPLORER XP */}
        <div className="sub-panel rounded-2xl p-4 border border-sky-400/35 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
              Explorer Points
            </span>
            <Zap className="w-5 h-5 text-amber-300 animate-pulse" />
          </div>
          <p className="font-display text-3xl font-bold text-sky-200 tabular-nums">
            {totals.xp} XP
          </p>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] font-bold text-indigo-200">
              <span>Next Goal: {nextXpMilestone} XP</span>
              <span className="text-sky-300 tabular-nums">{xpProgressPct}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#0D0726] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-violet-400 transition-all duration-500"
                style={{ width: `${xpProgressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* MY PYTHON ACHIEVEMENT COLLECTION (8 REAL BADGES) */}
      <div className="mb-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg sm:text-xl font-bold text-amber-300 flex items-center gap-2">
            <Award className="w-5 h-5" />
            <span>My Python Achievement Collection</span>
          </h2>
          <span className="text-xs font-bold text-indigo-200">
            {unlockedBadgeCount} of {achievements.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {achievements.map((badge) => (
            <div
              key={badge.id}
              className={`rounded-2xl border p-3.5 transition-all ${
                badge.unlocked
                  ? 'bg-gradient-to-br from-emerald-500/15 to-violet-600/20 border-emerald-400/55 shadow-[0_0_16px_rgba(16,185,129,0.18)]'
                  : 'bg-[#120A33]/75 border-white/10 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-1.5">
                <span className={`text-2xl ${badge.unlocked ? '' : 'grayscale opacity-70'}`}>
                  {badge.icon}
                </span>
                {badge.unlocked ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/25 px-2 py-0.5 text-[10px] font-extrabold text-emerald-200">
                    <CheckCircle2 className="w-3 h-3" /> Unlocked
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-bold text-indigo-300">
                    <Lock className="w-3 h-3" /> Locked
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm font-extrabold text-white">{badge.title}</p>
              <p className="text-[11px] text-indigo-200 mt-0.5">{badge.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* THINK ABOUT IT! (2 QUICK CHIP QUESTIONS) */}
      <div className="sub-panel rounded-2xl p-4 sm:p-5 space-y-4 mb-5 border border-violet-400/35">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>Think About It! (2 Quick Questions)</span>
          </h2>
          <span className="text-xs font-bold text-sky-300">Tap a chip to answer—you can change anytime!</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {QUICK_QUESTIONS.map((q, idx) => {
            const picked = answers[q.id];
            const isCorrect = picked === q.correct;
            return (
              <div key={q.id} className="rounded-2xl bg-[#110930] border border-white/10 p-4 space-y-3">
                <p className="text-xs sm:text-sm font-extrabold text-amber-300">
                  {idx + 1}. {q.question}
                </p>

                {/* Answer Field showing selected chip */}
                <div className="rounded-xl bg-[#080B1A] border border-indigo-400/30 px-3 py-2 text-xs font-bold flex items-center justify-between">
                  <span className={picked ? (isCorrect ? 'text-emerald-300' : 'text-amber-200') : 'text-slate-400'}>
                    {picked ? `My Answer: ${picked}` : 'Tap an answer chip below...'}
                  </span>
                  {picked && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </div>

                {/* Clickable Answer Chips */}
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt) => {
                    const active = picked === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectChip(q.id, opt)}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition-all active:scale-95 ${
                          active && opt === q.correct
                            ? 'bg-emerald-500 text-[#052E16] border-emerald-300'
                            : active
                              ? 'bg-amber-400 text-[#1A103D] border-amber-200'
                              : 'bg-[#1B1347] border-white/15 text-indigo-100 hover:border-sky-400'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <div className="flex items-center gap-2 text-[11px] font-semibold">
                    <ByteMascot mood={isCorrect ? 'cheering' : 'curious'} size={28} className="shrink-0" />
                    <span className={isCorrect ? 'text-emerald-300' : 'text-amber-200'}>
                      {isCorrect ? q.rightFeedback : q.tryFeedback}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* FINAL CELEBRATION CTA */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-indigo-200">
          {bothCorrect
            ? 'Awesome answers! Click "Complete My Adventure!" to celebrate!'
            : bothAnswered
              ? 'Ready to celebrate—or check your answers above first!'
              : 'Answer both quick questions above to unlock your final celebration!'}
        </p>

        <button
          type="button"
          disabled={!bothAnswered}
          onClick={handleCompleteAdventure}
          className={`inline-flex items-center gap-2 rounded-full font-extrabold text-sm px-6 py-3 transition-all active:scale-95 ${
            bothAnswered
              ? 'bg-amber-400 hover:bg-amber-300 text-[#1A103D] shadow-lg shadow-amber-500/25'
              : 'bg-amber-400/35 text-amber-100/60 cursor-not-allowed'
          }`}
        >
          <Trophy className="w-4 h-4" />
          <span>Complete My Adventure!</span>
        </button>
      </div>
    </StageCard>
  );
}
