import React, { useEffect, useState } from 'react';
import {
  Search,
  CheckCircle2,
  Play,
  RotateCcw,
  HelpCircle,
  Package,
  ShieldCheck,
  Monitor,
  Terminal,
} from 'lucide-react';
import { G4_OS_CASES, G7_SORT_CARDS } from '../../../../data/carnivalMissions.js';
import { FeedbackBanner } from '../../../common/UIPrimitives.jsx';
import { ByteMascot, PythonLogoSvg } from '../../../common/ByteMascot.jsx';

/* ============================================================================
   GAME 4 – OPERATING SYSTEM DETECTIVE (Medium • Visual Clue Identification)
============================================================================ */
export function Game4OSDetective({ onComplete, setByteState }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [magnifierOn, setMagnifierOn] = useState(false);
  const [pickedId, setPickedId] = useState(null);
  const [solvedCases, setSolvedCases] = useState({});
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState(null);

  const currentCase = G4_OS_CASES[caseIdx];
  const isSolved = Boolean(solvedCases[currentCase.id]);

  const handlePickInstaller = (inst) => {
    setPickedId(inst.id);
    if (inst.correct) {
      const nextSolved = { ...solvedCases, [currentCase.id]: true };
      setSolvedCases(nextSolved);
      setByteState('cheering', `Case solved! That computer runs ${currentCase.osName}!`);
      setFeedback({
        type: 'success',
        title: `Case Solved: ${currentCase.osName}! 🕵️`,
        message: `Awesome detective work! ${currentCase.osName} computers use ${inst.label}.`,
      });

      if (Object.keys(nextSolved).length === G4_OS_CASES.length) {
        onComplete({ usedHint, mistakes });
      }
    } else {
      setMistakes((m) => m + 1);
      setByteState('oops', 'Turn on the Magnifying Glass to inspect the file clue!');
      setFeedback({
        type: 'error',
        title: 'Not the matching installer!',
        message: 'Check the computer clue and use the Detective Magnifying Glass for a closer look.',
      });
    }
  };

  const reset = () => {
    setCaseIdx(0);
    setMagnifierOn(false);
    setPickedId(null);
    setSolvedCases({});
    setFeedback(null);
    setByteState('curious', 'Use the magnifying glass to inspect each mystery computer!');
  };

  return (
    <div className="space-y-4">
      {/* Case Switcher + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {G4_OS_CASES.map((c, idx) => {
            const done = Boolean(solvedCases[c.id]);
            const active = idx === caseIdx;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setCaseIdx(idx);
                  setPickedId(null);
                  setFeedback(null);
                  setMagnifierOn(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition-all ${
                  active
                    ? 'bg-sky-500 text-[#081229] border-sky-300'
                    : done
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-[#120A33] border-white/15 text-indigo-200'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>Case #{idx + 1}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setUsedHint(true);
              setMagnifierOn((m) => !m);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition-all ${
              magnifierOn
                ? 'bg-amber-400 text-[#1A103D] border-amber-200'
                : 'bg-amber-400/15 border-amber-400/40 text-amber-200'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>{magnifierOn ? 'Magnifier Active 🔍' : 'Use Magnifying Glass'}</span>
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

      {/* Mystery Computer Stage */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center rounded-2xl bg-[#0D0824] border border-sky-400/30 p-4">
        <div className="md:col-span-5 flex flex-col items-center text-center">
          <div className="w-full max-w-[230px] rounded-2xl bg-[#131C3A] border-2 border-sky-400/40 p-4 space-y-2 relative">
            <p className="text-[11px] font-extrabold uppercase text-sky-300">{currentCase.clueTitle}</p>
            <div className="h-24 rounded-xl bg-[#080C1C] border border-white/10 flex flex-col items-center justify-center relative">
              <span className="text-4xl">{currentCase.visualBadge}</span>
              <span className="text-xs font-extrabold text-white mt-1">{currentCase.osName} Clue</span>
              {magnifierOn && (
                <span className="absolute -bottom-2 right-2 rounded-full bg-amber-400 text-[#1A103D] px-2 py-0.5 text-[10px] font-extrabold shadow">
                  🔍 Zoomed!
                </span>
              )}
            </div>
            <p className="text-xs text-indigo-100">{currentCase.clueText}</p>
            {magnifierOn && (
              <p className="text-[11px] font-mono text-amber-300 bg-amber-400/10 border border-amber-400/35 rounded-lg p-2">
                {currentCase.secretClue}
              </p>
            )}
          </div>
        </div>

        {/* Installer Selection */}
        <div className="md:col-span-7 space-y-3">
          <p className="text-sm font-extrabold text-white">
            Which Python installer matches <span className="text-amber-300">{currentCase.clueTitle}</span>?
          </p>
          <div className="space-y-2">
            {currentCase.installers.map((inst) => {
              const picked = pickedId === inst.id;
              return (
                <button
                  key={inst.id}
                  type="button"
                  disabled={isSolved}
                  onClick={() => handlePickInstaller(inst)}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-xs sm:text-sm font-bold flex items-center justify-between transition-all ${
                    isSolved && inst.correct
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                      : picked && !inst.correct
                        ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                        : 'bg-[#171040] border-white/15 hover:border-amber-400 text-white'
                  }`}
                >
                  <span>{inst.label}</span>
                  {isSolved && inst.correct && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </button>
              );
            })}
          </div>

          {isSolved && caseIdx < G4_OS_CASES.length - 1 && (
            <button
              type="button"
              onClick={() => {
                setCaseIdx((i) => i + 1);
                setPickedId(null);
                setFeedback(null);
                setMagnifierOn(false);
              }}
              className="rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs px-5 py-2"
            >
              Inspect Next Mystery Computer →
            </button>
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
   GAME 5 – FIX THE INSTALLATION MACHINE (Medium • Virtual Setup Wizard)
============================================================================ */
export function Game5FixInstallMachine({ onComplete, setByteState }) {
  const [setupMode, setSetupMode] = useState(''); // 'broken' | 'standard' | 'skip'
  const [addPath, setAddPath] = useState(true);
  const [actionReady, setActionReady] = useState(false);
  const [installing, setInstalling] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    if (!installing) return undefined;
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setInstalling(false);
          setDone(true);
          setByteState('cheering', "Super work! Byte's computer is ready for Python!");
          setFeedback({
            type: 'success',
            title: "Super work! Byte's computer is ready! 🎉",
            message: 'Virtual Python installation finished safely—nothing on your real PC was changed.',
          });
          onComplete({ usedHint, mistakes });
          return 100;
        }
        return p + 12.5;
      });
    }, 240);
    return () => clearInterval(timer);
  }, [installing, onComplete, usedHint, mistakes, setByteState]);

  const handleInstallClick = () => {
    if (setupMode !== 'standard') {
      setMistakes((m) => m + 1);
      setByteState('oops', 'Pick "Install Python Now (Recommended)" before pressing Install!');
      setFeedback({
        type: 'error',
        title: 'Setup machine needs the right option!',
        message: 'Select "Install Python Now (Recommended)" and check the Confirm Ready switch first.',
      });
      return;
    }
    if (!actionReady) {
      setMistakes((m) => m + 1);
      setByteState('oops', 'Flip the "Ready to Start Setup" switch first!');
      setFeedback({
        type: 'error',
        title: 'Switch is still OFF!',
        message: 'Turn ON "Ready to Start Setup" in Step 2 so the machine can begin!',
      });
      return;
    }
    setFeedback(null);
    setProgress(12.5);
    setInstalling(true);
    setByteState('working', 'Installing Python... Watching the progress bar!');
  };

  const reset = () => {
    setSetupMode('');
    setAddPath(true);
    setActionReady(false);
    setInstalling(false);
    setProgress(0);
    setDone(false);
    setFeedback(null);
    setByteState('curious', 'Fix the setup options and press Install!');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300">
          <ShieldCheck className="w-4 h-4" />
          Safe Virtual Simulation (Does not install anything on your real device)
        </span>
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
          title="Setup Wizard Hint"
          message='1) Pick "Install Python Now (Recommended)", 2) Flip "Ready to Start Setup" ON, 3) Click Install!'
        />
      )}

      {/* Virtual Installer Wizard Window */}
      <div className="rounded-2xl overflow-hidden border border-sky-400/40 bg-[#0E152E] shadow-xl">
        <div className="flex items-center justify-between bg-[#1A244A] px-4 py-2.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <PythonLogoSvg size={22} />
            <span className="text-xs sm:text-sm font-extrabold text-white">
              Byte&apos;s Virtual Python Setup Wizard
            </span>
          </div>
          <span className="text-[11px] font-mono text-sky-300">
            {done ? 'Status: Complete ✅' : installing ? 'Status: Installing...' : 'Status: Needs Setup'}
          </span>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {/* Step 1: Select Setup Option */}
          <div className="space-y-2">
            <p className="text-xs font-extrabold text-amber-300">
              Step 1: Choose the correct setup option
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                { id: 'skip', label: 'Cancel & Exit Setup', desc: 'Stops installation' },
                { id: 'standard', label: 'Install Python Now (Recommended)', desc: 'Adds Python safely' },
                { id: 'broken', label: 'Delete Python Tools', desc: 'Removes coding files' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  disabled={installing || done}
                  onClick={() => {
                    setSetupMode(opt.id);
                    setFeedback(null);
                  }}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    setupMode === opt.id
                      ? opt.id === 'standard'
                        ? 'bg-emerald-500/20 border-emerald-400 text-white'
                        : 'bg-rose-500/20 border-rose-400 text-rose-100'
                      : 'bg-[#141E40] border-white/15 hover:border-sky-400 text-indigo-100'
                  }`}
                >
                  <p className="text-xs font-extrabold">{opt.label}</p>
                  <p className="text-[11px] opacity-80 mt-0.5">{opt.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Required Action + Optional Windows PATH Discovery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="rounded-xl bg-[#141E40] border border-white/15 p-3 flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={actionReady}
                disabled={installing || done}
                onChange={(e) => setActionReady(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-emerald-400"
              />
              <div>
                <p className="text-xs font-extrabold text-white">Step 2: Ready to Start Setup</p>
                <p className="text-[11px] text-indigo-200">Check this to unlock the Install Machine!</p>
              </div>
            </label>

            <label className="rounded-xl bg-[#141E40] border border-sky-400/25 p-3 flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={addPath}
                disabled={installing || done}
                onChange={(e) => setAddPath(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-amber-400"
              />
              <div>
                <p className="text-xs font-extrabold text-sky-300">
                  Bonus Discovery: Add Python to PATH
                </p>
                <p className="text-[11px] text-indigo-200">
                  Optional Windows setting that helps your computer find Python automatically!
                </p>
              </div>
            </label>
          </div>

          {/* Progress Bar & Install Button */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-indigo-200">
                {done ? '🎉 Installation Complete!' : installing ? 'Installing Python files...' : 'Progress'}
              </span>
              <span className="text-amber-300 tabular-nums">{Math.round(progress)}%</span>
            </div>
            <div className="h-3 rounded-full bg-[#070B1A] border border-white/10 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  done ? 'bg-emerald-400' : 'bg-gradient-to-r from-sky-400 to-amber-400'
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-indigo-200">
              <Package className="w-4 h-4 text-sky-400" />
              <span>{done ? 'Python 3.13 ready inside virtual lab!' : 'Click Install when steps 1 & 2 are set.'}</span>
            </div>
            {!done && (
              <button
                type="button"
                disabled={installing}
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-[#052E16] font-extrabold text-xs sm:text-sm px-6 py-2.5 transition-all active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{installing ? 'Installing...' : 'Install'}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} title={feedback.title} message={feedback.message} />
      )}
    </div>
  );
}

/* ============================================================================
   GAME 7 – EDITOR OR OUTPUT? (Medium • Drag-and-Drop Sorting)
============================================================================ */
export function Game7EditorOrOutput({ onComplete, setByteState }) {
  const [sorted, setSorted] = useState({}); // cardId -> 'editor' | 'output'
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const remaining = G7_SORT_CARDS.filter((c) => !sorted[c.id]);
  const editorCards = G7_SORT_CARDS.filter((c) => sorted[c.id] === 'editor');
  const outputCards = G7_SORT_CARDS.filter((c) => sorted[c.id] === 'output');

  const tryPlace = (cardId, targetZone) => {
    const card = G7_SORT_CARDS.find((c) => c.id === cardId);
    if (!card || sorted[card.id]) return;

    if (card.zone === targetZone) {
      const next = { ...sorted, [card.id]: targetZone };
      setSorted(next);
      setSelectedCardId(null);
      const count = Object.keys(next).length;
      if (count === G7_SORT_CARDS.length) {
        setByteState('cheering', 'Awesome sorting! You know Code Editor vs Output Window!');
        setFeedback({
          type: 'success',
          title: 'All 6 Cards Sorted! 🎉',
          message: 'Code goes in the Code Editor, and screen answers appear in the Output Window!',
        });
        onComplete({ usedHint, mistakes });
      } else {
        setByteState('happy', `Correct! ${card.reason}`);
        setFeedback({
          type: 'success',
          title: `Sorted "${card.text}"!`,
          message: card.reason,
        });
      }
    } else {
      setMistakes((m) => m + 1);
      setByteState('oops', 'Look closely: does it have print("...") or is it just the answer?');
      setFeedback({
        type: 'error',
        title: `Wrong zone for "${card.text}"!`,
        message: 'Tip: Instructions with print("...") belong in Code Editor; plain displayed answers go in Output Window!',
      });
    }
  };

  const reset = () => {
    setSorted({});
    setSelectedCardId(null);
    setFeedback(null);
    setShowHint(false);
    setByteState('curious', 'Drag each card into Zone A (Code Editor) or Zone B (Output Window)!');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs sm:text-sm font-bold text-indigo-100">
          🗂️ Sorted: <span className="text-emerald-300">{Object.keys(sorted).length}/{G7_SORT_CARDS.length}</span> — Drag each card (or tap card then tap a zone)!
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
          title="Sorting Clue"
          message='If you see print("...") with parentheses and quotes, it is Python code for the Code Editor! If you only see the final words, it is Output!'
        />
      )}

      {/* Draggable Card Tray */}
      <div className="rounded-2xl bg-[#110930] border border-white/10 p-3.5">
        <p className="text-[11px] font-bold text-indigo-300 mb-2">
          Unsorted Cards ({remaining.length} left):
        </p>
        <div className="flex flex-wrap gap-2 min-h-[42px]">
          {remaining.map((card) => {
            const active = selectedCardId === card.id;
            return (
              <button
                key={card.id}
                type="button"
                draggable
                onDragStart={(e) => {
                  setSelectedCardId(card.id);
                  e.dataTransfer.setData('text/plain', card.id);
                }}
                onClick={() => setSelectedCardId(active ? null : card.id)}
                className={`rounded-xl border px-3.5 py-2 font-mono text-xs sm:text-sm font-bold cursor-grab active:cursor-grabbing transition-all ${
                  active
                    ? 'bg-amber-400 text-[#1A103D] border-amber-200 ring-2 ring-amber-300'
                    : 'bg-[#1D144A] border-violet-400/40 text-sky-200 hover:border-amber-400'
                }`}
              >
                {card.text}
              </button>
            );
          })}
          {remaining.length === 0 && (
            <span className="text-xs font-bold text-emerald-300">🎉 All cards sorted!</span>
          )}
        </div>
      </div>

      {/* Two Drop Zones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Zone A: Code Editor */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            tryPlace(e.dataTransfer.getData('text/plain') || selectedCardId, 'editor');
          }}
          onClick={() => selectedCardId && tryPlace(selectedCardId, 'editor')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && selectedCardId) tryPlace(selectedCardId, 'editor');
          }}
          className="rounded-2xl bg-[#0D1024] border-2 border-dashed border-sky-400/50 hover:border-sky-300 p-4 space-y-2.5 min-h-[150px]"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold text-sky-300">
            <Terminal className="w-4 h-4" />
            <span>ZONE A – CODE EDITOR (Python Code)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {editorCards.map((c) => (
              <span
                key={c.id}
                className="rounded-lg bg-sky-500/20 border border-sky-400/50 px-3 py-1.5 font-mono text-xs font-bold text-sky-100"
              >
                ✓ {c.text}
              </span>
            ))}
          </div>
        </div>

        {/* Zone B: Output Window */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            tryPlace(e.dataTransfer.getData('text/plain') || selectedCardId, 'output');
          }}
          onClick={() => selectedCardId && tryPlace(selectedCardId, 'output')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && selectedCardId) tryPlace(selectedCardId, 'output');
          }}
          className="rounded-2xl bg-[#070E1A] border-2 border-dashed border-emerald-400/50 hover:border-emerald-300 p-4 space-y-2.5 min-h-[150px]"
        >
          <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-300">
            <Monitor className="w-4 h-4" />
            <span>ZONE B – OUTPUT WINDOW (Screen Answer)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {outputCards.map((c) => (
              <span
                key={c.id}
                className="rounded-lg bg-emerald-500/20 border border-emerald-400/50 px-3 py-1.5 font-mono text-xs font-bold text-emerald-100"
              >
                ✓ {c.text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {feedback && (
        <FeedbackBanner type={feedback.type} title={feedback.title} message={feedback.message} />
      )}
    </div>
  );
}
