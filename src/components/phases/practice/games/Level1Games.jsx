import React, { useState } from 'react';
import {
  HelpCircle,
  RotateCcw,
  CheckCircle2,
  ArrowUp,
  ArrowDown,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { G1_DESKTOP_ITEMS, G2_PAIRS, G3_INSTALL_STEPS } from '../../../../data/carnivalMissions.js';
import { FeedbackBanner } from '../../../common/UIPrimitives.jsx';
import { ByteMascot, PythonLogoSvg } from '../../../common/ByteMascot.jsx';

/* ============================================================================
   GAME 1 – PYTHON TREASURE HUNT (Easy • Object Discovery & Drag-and-Drop)
============================================================================ */
export function Game1PythonTreasureHunt({ onComplete, setByteState }) {
  const [selectedId, setSelectedId] = useState(null);
  const [dragOverBox, setDragOverBox] = useState(false);
  const [found, setFound] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const tryDropItem = (itemId) => {
    setDragOverBox(false);
    const item = G1_DESKTOP_ITEMS.find((i) => i.id === itemId);
    if (!item || found) return;

    if (item.isTarget) {
      setFound(true);
      setByteState('cheering', 'Fantastic! You found Python and packed it safely!');
      setFeedback({
        type: 'success',
        title: 'Fantastic! You found Python! 🎉',
        message: 'Python is a programming language with the blue and yellow logo.',
      });
      onComplete({ usedHint, mistakes });
    } else {
      setMistakes((m) => m + 1);
      setByteState('oops', item.hint);
      setFeedback({
        type: 'error',
        title: `${item.label} bounced back!`,
        message: item.hint,
      });
    }
  };

  const reset = () => {
    setSelectedId(null);
    setFound(false);
    setShowHint(false);
    setFeedback(null);
    setByteState('curious', 'Drag the Python icon from the desktop into my Coding Toolbox!');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-bold text-indigo-100">
          🔍 Drag the <span className="text-amber-300">Python icon</span> onto Byte&apos;s Coding Toolbox (or tap an icon, then tap the toolbox)!
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setUsedHint(true);
              setShowHint((h) => !h);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 border border-amber-400/40 px-3 py-1.5 text-xs font-bold text-amber-200"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-full bg-[#24185B] px-3 py-1.5 text-xs font-bold text-indigo-200 hover:text-white"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {showHint && (
        <FeedbackBanner
          type="info"
          title="Treasure Hint"
          message="Look for the icon with two curved blue and yellow snakes—it is labeled Python!"
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Simulated Computer Desktop */}
        <div className="md:col-span-7 rounded-2xl bg-[#0B1024] border border-indigo-400/30 p-4 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-sky-300 border-b border-white/10 pb-2">
            <span>🖥️ Byte&apos;s Computer Desktop</span>
            <span className="text-indigo-300">6 Desktop Icons</span>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {G1_DESKTOP_ITEMS.map((item) => {
              const hidden = found && item.isTarget;
              const selected = selectedId === item.id;
              return (
                <div
                  key={item.id}
                  draggable={!found}
                  onDragStart={(e) => {
                    setSelectedId(item.id);
                    e.dataTransfer.setData('text/plain', item.id);
                  }}
                  onClick={() => !found && setSelectedId(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !found) setSelectedId(item.id);
                  }}
                  className={`rounded-2xl border p-3 text-center select-none transition-all ${
                    hidden
                      ? 'opacity-25 scale-90 border-emerald-400/30 bg-emerald-500/10'
                      : selected
                        ? 'bg-amber-400/20 border-amber-400 ring-2 ring-amber-300/60 cursor-grab active:cursor-grabbing'
                        : 'bg-[#17113E] border-white/15 hover:border-sky-400/60 cursor-grab active:cursor-grabbing'
                  }`}
                >
                  <div className="flex justify-center text-3xl">
                    {item.id === 'python' ? <PythonLogoSvg size={34} /> : item.icon}
                  </div>
                  <p className="text-xs font-extrabold mt-1.5 text-white">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Highlighted Drop Area: Byte's Coding Toolbox */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverBox(true);
          }}
          onDragLeave={() => setDragOverBox(false)}
          onDrop={(e) => {
            e.preventDefault();
            tryDropItem(e.dataTransfer.getData('text/plain') || selectedId);
          }}
          onClick={() => {
            if (selectedId && !found) tryDropItem(selectedId);
          }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && selectedId && !found) tryDropItem(selectedId);
          }}
          className={`md:col-span-5 rounded-2xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center space-y-3 transition-all ${
            found
              ? 'bg-emerald-500/20 border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.3)]'
              : dragOverBox
                ? 'bg-amber-400/20 border-amber-300 scale-[1.02]'
                : 'bg-[#140D37] border-sky-400/55 hover:border-amber-300'
          }`}
        >
          <ByteMascot mood={found ? 'cheering' : 'happy'} size={68} />
          <p className="text-sm sm:text-base font-extrabold text-amber-300">
            🧰 Byte&apos;s Coding Toolbox
          </p>
          {found ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/25 border border-emerald-400 px-4 py-1.5 text-xs font-extrabold text-emerald-100">
              <PythonLogoSvg size={20} />
              <span>Python Packed! ✅</span>
            </div>
          ) : (
            <p className="text-xs text-indigo-200 max-w-[220px]">
              {selectedId
                ? `Selected "${G1_DESKTOP_ITEMS.find((i) => i.id === selectedId)?.label}" — drop or tap here to test!`
                : 'Drag the Python icon here (or click an icon, then click here)!'}
            </p>
          )}
        </div>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} title={feedback.title} message={feedback.message} />
      )}
    </div>
  );
}

/* ============================================================================
   GAME 2 – MATCH THE COMPUTER TOOLS (Easy • Matching Pairs)
============================================================================ */
const SHUFFLED_MEANINGS = [G2_PAIRS[2], G2_PAIRS[0], G2_PAIRS[4], G2_PAIRS[1], G2_PAIRS[3]];

export function Game2MatchComputerTools({ onComplete, setByteState }) {
  const [selectedToolId, setSelectedToolId] = useState(null);
  const [matchedIds, setMatchedIds] = useState([]);
  const [wrongFlash, setWrongFlash] = useState(null);
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);

  const attemptMatch = (toolId, meaningId) => {
    if (!toolId || matchedIds.includes(meaningId)) return;
    if (toolId === meaningId) {
      const next = [...matchedIds, toolId];
      setMatchedIds(next);
      setSelectedToolId(null);
      setWrongFlash(null);

      if (next.length === G2_PAIRS.length) {
        setByteState('cheering', 'Super matching! You know every computer & coding tool!');
        onComplete({ usedHint, mistakes });
      } else {
        const pair = G2_PAIRS.find((p) => p.id === toolId);
        setByteState('happy', `Nice match! ${pair.tool} → ${pair.meaning}`);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrongFlash(meaningId);
      setByteState('oops', 'Almost there! Think about what that tool does on screen.');
      setTimeout(() => setWrongFlash(null), 650);
    }
  };

  const reset = () => {
    setSelectedToolId(null);
    setMatchedIds([]);
    setWrongFlash(null);
    setShowHint(false);
    setByteState('curious', 'Tap or drag a tool on the left to match its job on the right!');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-bold text-indigo-100">
          🔗 Matched: <span className="text-emerald-300">{matchedIds.length}/{G2_PAIRS.length}</span> — Click or drag a tool on the left onto its job on the right!
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setUsedHint(true);
              setShowHint((h) => !h);
            }}
            className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 border border-amber-400/40 px-3 py-1.5 text-xs font-bold text-amber-200"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-full bg-[#24185B] px-3 py-1.5 text-xs font-bold text-indigo-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {showHint && (
        <FeedbackBanner
          type="info"
          title="Matching Tip"
          message='Remember: the "Run button" starts the program, and the "Output window" shows the result!'
        />
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Left: Tools */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300">
            1. Computer Tools
          </p>
          {G2_PAIRS.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            const active = selectedToolId === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={matched}
                draggable={!matched}
                onDragStart={(e) => {
                  setSelectedToolId(pair.id);
                  e.dataTransfer.setData('text/plain', pair.id);
                }}
                onClick={() => setSelectedToolId(active ? null : pair.id)}
                className={`w-full rounded-xl border px-3.5 py-3 flex items-center justify-between text-left transition-all ${
                  matched
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                    : active
                      ? 'bg-amber-400/25 border-amber-400 text-white ring-2 ring-amber-300/60'
                      : 'bg-[#130B35] border-white/15 hover:border-sky-400 text-white cursor-grab'
                }`}
              >
                <span className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold">
                  {pair.id === 'python' ? <PythonLogoSvg size={22} /> : <span className="text-lg">{pair.emoji}</span>}
                  <span>{pair.tool}</span>
                </span>
                {matched ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                ) : (
                  <span className="text-[10px] font-bold text-indigo-300">
                    {active ? 'Selected ✓' : 'Pick / Drag'}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Meanings */}
        <div className="space-y-2.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
            2. What It Does
          </p>
          {SHUFFLED_MEANINGS.map((pair) => {
            const matched = matchedIds.includes(pair.id);
            const isWrong = wrongFlash === pair.id;
            return (
              <button
                key={pair.id}
                type="button"
                disabled={matched}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  attemptMatch(e.dataTransfer.getData('text/plain') || selectedToolId, pair.id);
                }}
                onClick={() => attemptMatch(selectedToolId, pair.id)}
                className={`w-full rounded-xl border px-3.5 py-3 flex items-center justify-between text-left transition-all ${
                  matched
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                    : isWrong
                      ? 'bg-rose-500/25 border-rose-400 text-rose-100 animate-pulse'
                      : selectedToolId
                        ? 'bg-[#171042] border-amber-400/55 hover:bg-amber-400/15 text-white'
                        : 'bg-[#130B35] border-white/15 text-indigo-100'
                }`}
              >
                <span className="text-xs sm:text-sm font-bold">{pair.meaning}</span>
                {matched && (
                  <span className="rounded-full bg-emerald-500/25 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-200">
                    ✓ {pair.tool}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   GAME 3 – INSTALLATION STEP RACE (Easy • Drag-and-Drop Ordering Puzzle)
============================================================================ */
const SHUFFLED_G3 = [
  G3_INSTALL_STEPS[3],
  G3_INSTALL_STEPS[0],
  G3_INSTALL_STEPS[5],
  G3_INSTALL_STEPS[1],
  G3_INSTALL_STEPS[4],
  G3_INSTALL_STEPS[2],
];

export function Game3InstallationStepRace({ onComplete, setByteState }) {
  const [steps, setSteps] = useState(SHUFFLED_G3);
  const [dragIdx, setDragIdx] = useState(null);
  const [won, setWon] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const moveStep = (from, to) => {
    if (won || to < 0 || to >= steps.length || from === to) return;
    const copy = [...steps];
    const [item] = copy.splice(from, 1);
    copy.splice(to, 0, item);
    setSteps(copy);
    setFeedback(null);
  };

  const checkOrder = () => {
    const ok = steps.every((s, idx) => s.id === G3_INSTALL_STEPS[idx].id);
    if (ok) {
      setWon(true);
      setByteState('cheering', 'Super work! Byte’s Python installation race is complete!');
      setFeedback({
        type: 'success',
        title: 'Installation Race Won! 🚀',
        message: 'Every single step from python.org to Complete installation is in order!',
      });
      onComplete({ usedHint, mistakes });
    } else {
      setMistakes((m) => m + 1);
      const firstWrong = steps.findIndex((s, idx) => s.id !== G3_INSTALL_STEPS[idx].id);
      setByteState('oops', `Good try! Check what comes at Step ${firstWrong + 1}.`);
      setFeedback({
        type: 'error',
        title: `Check Step ${firstWrong + 1}!`,
        message: `Good try! Look at slot #${firstWrong + 1}: what happens right before/after?`,
      });
    }
  };

  const showStepHint = () => {
    setUsedHint(true);
    const firstWrong = steps.findIndex((s, idx) => s.id !== G3_INSTALL_STEPS[idx].id);
    const target = G3_INSTALL_STEPS[firstWrong === -1 ? 0 : firstWrong];
    setFeedback({
      type: 'info',
      title: `Hint for Slot #${(firstWrong === -1 ? 0 : firstWrong) + 1}`,
      message: `Slot #${(firstWrong === -1 ? 0 : firstWrong) + 1} should be: "${target.text}".`,
    });
  };

  const reset = () => {
    setSteps(SHUFFLED_G3);
    setWon(false);
    setFeedback(null);
    setByteState('curious', 'Drag the installation steps into Slots 1 to 6!');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-bold text-indigo-100">
          🏁 Drag cards (or use ▲ ▼ buttons) to put Steps 1–6 in the right order!
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={showStepHint}
            className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 border border-amber-400/40 px-3 py-1.5 text-xs font-bold text-amber-200"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 rounded-full bg-[#24185B] px-3 py-1.5 text-xs font-bold text-indigo-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Numbered Slots */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {steps.map((step, idx) => {
          const rightSpot = won || step.id === G3_INSTALL_STEPS[idx].id;
          return (
            <div
              key={step.id}
              draggable={!won}
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragIdx !== null) moveStep(dragIdx, idx);
                setDragIdx(null);
              }}
              className={`rounded-xl border px-3 py-2.5 flex items-center justify-between gap-2 transition-all ${
                won
                  ? 'bg-emerald-500/20 border-emerald-400'
                  : 'bg-[#120A33] border-violet-400/30 hover:border-amber-400 cursor-grab active:cursor-grabbing'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={`w-7 h-7 rounded-full text-xs font-extrabold flex items-center justify-center shrink-0 ${
                    won && rightSpot ? 'bg-emerald-400 text-[#052E16]' : 'bg-violet-600/50 text-amber-300'
                  }`}
                >
                  {idx + 1}
                </span>
                <span className="text-lg">{step.emoji}</span>
                <span className="text-xs sm:text-sm font-bold text-white">{step.text}</span>
              </div>

              {!won && (
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    aria-label={`Move slot ${idx + 1} up`}
                    disabled={idx === 0}
                    onClick={() => moveStep(idx, idx - 1)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={`Move slot ${idx + 1} down`}
                    disabled={idx === steps.length - 1}
                    onClick={() => moveStep(idx, idx + 1)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {won ? (
        <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/40 p-4 flex items-center justify-center gap-3 text-emerald-200 font-extrabold text-sm">
          <Rocket className="w-5 h-5 text-amber-300 animate-bounce" />
          <span>Python Installation Sequence Complete!</span>
          <Sparkles className="w-5 h-5 text-amber-300" />
        </div>
      ) : (
        <button
          type="button"
          onClick={checkOrder}
          className="rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-6 py-2.5 shadow-lg transition-all active:scale-95"
        >
          Check Order
        </button>
      )}

      {feedback && (
        <FeedbackBanner type={feedback.type} title={feedback.title} message={feedback.message} />
      )}
    </div>
  );
}
