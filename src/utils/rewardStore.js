import { CARNIVAL_MISSIONS } from '../data/carnivalMissions.js';

export const REWARD_STORAGE_KEY = 'intellia360_g4_carnival_progress_v1';
const APP_PROGRESS_KEY = 'intellia360_g4_python_install_ide_v1';
const WONDER_PROGRESS_KEY = 'intellia360_g4_wonder_discoveries_v1';
const STORY_PROGRESS_KEY = 'intellia360_g4_story_chapters_v1';

export const TOTAL_GAMES = CARNIVAL_MISSIONS.length; // 10
export const MAX_STARS = TOTAL_GAMES * 3; // 30
export const MAX_XP = 240; // 10*10 + 10*5 + 15 + 25 + 50

export const DEFAULT_REWARD_STATE = {
  xp: 0,
  starsByMission: {}, // { [missionId]: 1 | 2 | 3 }
  completedMissions: [], // unique mission IDs [1..10]
  perfectMissions: [], // unique mission IDs that earned +5 perfect bonus
  milestoneBonuses: [], // ['m3', 'm5', 'm10']
  reflectAnswers: {}, // { q1: string, q2: string }
  adventureCompleted: false,
};

export function calculateStars({ usedHint = false, mistakes = 0 } = {}) {
  if (!usedHint && mistakes === 0) return 3;
  if (mistakes <= 2) return 2;
  return 1;
}

export function loadRewardState() {
  try {
    const raw = localStorage.getItem(REWARD_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_REWARD_STATE };
    const parsed = JSON.parse(raw);

    // Migrate cleanly if older shape only had starsByMission
    const starsByMission =
      parsed.starsByMission && typeof parsed.starsByMission === 'object'
        ? parsed.starsByMission
        : {};
    const completedMissions = Array.isArray(parsed.completedMissions)
      ? Array.from(new Set(parsed.completedMissions.map(Number).filter((n) => n >= 1 && n <= TOTAL_GAMES)))
      : Object.entries(starsByMission)
          .filter(([, s]) => Number(s) > 0)
          .map(([id]) => Number(id));

    const perfectMissions = Array.isArray(parsed.perfectMissions)
      ? Array.from(new Set(parsed.perfectMissions.map(Number)))
      : completedMissions.filter((id) => starsByMission[id] === 3);

    const milestoneBonuses = Array.isArray(parsed.milestoneBonuses)
      ? Array.from(new Set(parsed.milestoneBonuses))
      : [
          ...(completedMissions.length >= 3 ? ['m3'] : []),
          ...(completedMissions.length >= 5 ? ['m5'] : []),
          ...(completedMissions.length >= 10 ? ['m10'] : []),
        ];

    const xp =
      typeof parsed.xp === 'number'
        ? parsed.xp
        : computeMinimumExpectedXp(completedMissions, perfectMissions, milestoneBonuses);

    return {
      xp,
      starsByMission,
      completedMissions,
      perfectMissions,
      milestoneBonuses,
      reflectAnswers:
        parsed.reflectAnswers && typeof parsed.reflectAnswers === 'object'
          ? parsed.reflectAnswers
          : {},
      adventureCompleted: Boolean(parsed.adventureCompleted),
    };
  } catch {
    return { ...DEFAULT_REWARD_STATE };
  }
}

function computeMinimumExpectedXp(completedMissions, perfectMissions, milestoneBonuses) {
  let xp = completedMissions.length * 10 + perfectMissions.length * 5;
  if (milestoneBonuses.includes('m3')) xp += 15;
  if (milestoneBonuses.includes('m5')) xp += 25;
  if (milestoneBonuses.includes('m10')) xp += 50;
  return xp;
}

export function saveRewardState(state) {
  try {
    localStorage.setItem(REWARD_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage errors
  }
}

/**
 * Pure transition for recording a Practice game completion.
 * - Base completion (+10 XP) awarded ONLY on first completion of missionId.
 * - Perfect bonus (+5 XP) awarded ONLY once per missionId if earned 3 stars.
 * - Milestone bonuses (+15 for 3, +25 for 5, +50 for 10) awarded ONLY once each.
 * - Replaying an already completed mission awards 0 duplicate completion XP.
 */
export function applyMissionCompletion(prevState, missionId, stats = { usedHint: false, mistakes: 0 }) {
  const id = Number(missionId);
  const earnedStars = calculateStars(stats);
  const prevStars = prevState.starsByMission[id] || 0;
  const isFirstCompletion = !prevState.completedMissions.includes(id);

  const nextCompleted = isFirstCompletion
    ? [...prevState.completedMissions, id]
    : prevState.completedMissions;

  const nextStarsByMission = {
    ...prevState.starsByMission,
    [id]: Math.max(prevStars, earnedStars),
  };

  let baseXpAwarded = 0;
  let perfectBonusAwarded = 0;
  let milestoneBonusAwarded = 0;
  let milestoneLabel = null;

  if (isFirstCompletion) {
    baseXpAwarded = 10;
  }

  let nextPerfect = prevState.perfectMissions;
  if (earnedStars === 3 && !prevState.perfectMissions.includes(id)) {
    perfectBonusAwarded = 5;
    nextPerfect = [...prevState.perfectMissions, id];
  }

  let nextMilestones = [...prevState.milestoneBonuses];
  const count = nextCompleted.length;

  if (count >= 3 && !nextMilestones.includes('m3')) {
    nextMilestones.push('m3');
    milestoneBonusAwarded += 15;
    milestoneLabel = '3 MISSIONS COMPLETE!';
  }
  if (count >= 5 && !nextMilestones.includes('m5')) {
    nextMilestones.push('m5');
    milestoneBonusAwarded += 25;
    milestoneLabel = 'HALF-WAY HERO!';
  }
  if (count >= 10 && !nextMilestones.includes('m10')) {
    nextMilestones.push('m10');
    milestoneBonusAwarded += 50;
    milestoneLabel = 'PYTHON GAME CHAMPION!';
  }

  const totalXpDelta = baseXpAwarded + perfectBonusAwarded + milestoneBonusAwarded;
  const newStarsGained = Math.max(0, nextStarsByMission[id] - prevStars);

  const nextState = {
    ...prevState,
    xp: prevState.xp + totalXpDelta,
    starsByMission: nextStarsByMission,
    completedMissions: nextCompleted,
    perfectMissions: nextPerfect,
    milestoneBonuses: nextMilestones,
  };

  const missionMeta = CARNIVAL_MISSIONS.find((m) => m.id === id);

  return {
    nextState,
    rewardSummary: {
      missionId: id,
      missionTitle: missionMeta?.title || `Mission ${id}`,
      isReplay: !isFirstCompletion,
      earnedStars,
      newStarsGained,
      baseXpAwarded,
      perfectBonusAwarded,
      milestoneBonusAwarded,
      milestoneLabel,
      totalXpDelta,
      completedCount: count,
    },
  };
}

export function getScoreTotals(state) {
  const completedCount = state.completedMissions.length;
  const totalStars = Object.values(state.starsByMission).reduce((sum, s) => sum + (Number(s) || 0), 0);
  const completionPct = Math.round((completedCount / TOTAL_GAMES) * 100);
  return {
    completedCount,
    totalGames: TOTAL_GAMES,
    completionPct,
    totalStars,
    maxStars: MAX_STARS,
    xp: state.xp,
    maxXp: MAX_XP,
  };
}

/**
 * Reads cross-phase completion status safely from existing localStorage keys
 * without modifying Wonder, Story, Simulate, or App.jsx.
 */
export function getAchievementStatuses(rewardState) {
  let completedPhases = [];
  let wonderDone = false;
  let storyDone = false;
  let ch4Done = false;

  try {
    const appRaw = localStorage.getItem(APP_PROGRESS_KEY);
    if (appRaw) {
      const appParsed = JSON.parse(appRaw);
      if (Array.isArray(appParsed.completedPhases)) {
        completedPhases = appParsed.completedPhases;
      }
    }
  } catch {
    // Ignore
  }

  try {
    const wRaw = localStorage.getItem(WONDER_PROGRESS_KEY);
    if (wRaw) {
      const wParsed = JSON.parse(wRaw);
      wonderDone = [1, 2, 3, 4, 5].every((id) => Boolean(wParsed[id]));
    }
  } catch {
    // Ignore
  }

  try {
    const sRaw = localStorage.getItem(STORY_PROGRESS_KEY);
    if (sRaw) {
      const sParsed = JSON.parse(sRaw);
      storyDone = [1, 2, 3, 4, 5].every((id) => Boolean(sParsed[id]));
      ch4Done = Boolean(sParsed[4]);
    }
  } catch {
    // Ignore
  }

  const totals = getScoreTotals(rewardState);
  const completedMissions = rewardState.completedMissions || [];

  const wonderUnlocked = completedPhases.includes('wonder') || wonderDone;
  const storyUnlocked = completedPhases.includes('story') || storyDone;
  const simulateUnlocked = completedPhases.includes('simulate');
  const setupSuperstar = simulateUnlocked || completedMissions.includes(5);
  const onlineIdeExplorer = simulateUnlocked || completedMissions.includes(6);
  const firstCodeHero =
    ch4Done ||
    simulateUnlocked ||
    completedMissions.includes(6) ||
    completedMissions.includes(8);
  const gameChampion = totals.completedCount === TOTAL_GAMES;
  const starCollector = totals.totalStars >= 15;
  const bytesBestFriend =
    Boolean(rewardState.adventureCompleted) &&
    wonderUnlocked &&
    storyUnlocked &&
    (simulateUnlocked || totals.completedCount >= 1);

  return [
    {
      id: 'python-explorer',
      title: 'Python Explorer',
      desc: 'Completed the Wonder phase.',
      icon: '🔭',
      unlocked: wonderUnlocked,
    },
    {
      id: 'story-adventurer',
      title: 'Story Adventurer',
      desc: 'Completed the Story phase.',
      icon: '📖',
      unlocked: storyUnlocked,
    },
    {
      id: 'setup-superstar',
      title: 'Setup Superstar',
      desc: 'Completed the Python installation simulation.',
      icon: '🛠️',
      unlocked: setupSuperstar,
    },
    {
      id: 'ide-explorer',
      title: 'Online IDE Explorer',
      desc: 'Successfully explored the Online IDE.',
      icon: '💻',
      unlocked: onlineIdeExplorer,
    },
    {
      id: 'first-code-hero',
      title: 'First Code Hero',
      desc: 'Successfully ran your first Python program.',
      icon: '🚀',
      unlocked: firstCodeHero,
    },
    {
      id: 'game-champion',
      title: 'Game Champion',
      desc: 'Completed all 10 Practice games.',
      icon: '🏆',
      unlocked: gameChampion,
    },
    {
      id: 'star-collector',
      title: 'Star Collector',
      desc: 'Earned 15 or more stars in the Carnival.',
      icon: '⭐',
      unlocked: starCollector,
    },
    {
      id: 'bytes-best-friend',
      title: "Byte's Best Friend",
      desc: 'Completed the entire Python adventure!',
      icon: '🤖',
      unlocked: bytesBestFriend,
    },
  ];
}
