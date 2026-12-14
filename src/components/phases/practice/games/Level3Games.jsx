import React, { useState } from 'react';
import {
  Play,
  RotateCcw,
  HelpCircle,
  CheckCircle2,
  Bug,
  Sparkles,
  ArrowRight,
  Award,
} from 'lucide-react';
import { G9_PREDICTIONS, G10_BUG_CHALLENGES } from '../../../../data/carnivalMissions.js';
import { FeedbackBanner } from '../../../common/UIPrimitives.jsx';
import { ExplorerBadgeSvg } from '../../../common/ByteMascot.jsx';

/* ============================================================================
   GAME 9 – GUESS THE COMPUTER'S ANSWER (Hard • Output Prediction)
============================================================================ */
export function Game9GuessComputerAnswer({ onComplete, setByteState }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [solvedRounds, setSolvedRounds] = useState({});
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const current = G9_PREDICTIONS[roundIdx];

  const handlePredict = () => {
    if (!selectedOpt || animating) return;
    setAnimating(true);
    setByteState('working', 'Running the code to check your prediction...');

    setTimeout(() => {
      setAnimating(false);
      setRevealed(true);

      if (selectedOpt === current.answer) {
        const nextSolved = { ...solvedRounds, [current.id]: true };
        setSolvedRounds(nextSolved);
        setByteState('cheering', `Spot on! The computer displayed "${current.answer}"!`);
        setFeedback({
          type: 'success',
          title: 'Correct Prediction! 🔮',
          message: current.explanation,
        });

        if (Object.keys(nextSolved).length === G9_PREDICTIONS.length) {
          onComplete({ usedHint, mistakes });
        }
      } else {
        setMistakes((m) => m + 1);
        setByteState('oops', 'Not quite—look at the actual output on screen and try again!');
        setFeedback({
          type: 'error',
          title: 'Good try! Watch what Python actually printed!',
          message: 'Python prints ONLY the text inside the quotation marks—not the word print()! Pick the matching answer to continue.',
        });
      }
    }, 500);
  };

  const goRound = (idx) => {
    setRoundIdx(idx);
    setSelectedOpt(null);
    setRevealed(false);
    setShowHint(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      {/* Round Pills & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {G9_PREDICTIONS.map((p, idx) => {
            const done = Boolean(solvedRounds[p.id]);
            const active = idx === roundIdx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => goRound(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold border ${
                  active
                    ? 'bg-amber-400 text-[#1A103D] border-amber-200'
                    : done
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-[#120A33] border-white/15 text-indigo-200'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5" />}
                <span>Puzzle {idx + 1}/3</span>
              </button>
            );
          })}
        </div>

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
            onClick={() => {
              setSolvedRounds({});
              goRound(0);
              setByteState('curious', 'Read the Python line and predict the output!');
            }}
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
          title="Prediction Clue"
          message='Look inside the quotation marks "..." — whatever is between those quotes is what Python prints!'
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        {/* Python Code + Options */}
        <div className="md:col-span-7 rounded-2xl bg-[#0D1024] border border-indigo-400/35 p-4 space-y-3.5">
          <p className="text-xs font-extrabold text-amber-300">Python Instruction:</p>
          <div className="rounded-xl bg-[#060814] border border-white/10 p-3.5 font-mono text-base sm:text-lg text-sky-200">
            <span className="text-slate-500 mr-3">1</span>
            <span>{current.code}</span>
          </div>

          <p className="text-xs sm:text-sm font-extrabold text-white">
            🔮 What will the computer display?
          </p>

          <div className="space-y-2">
            {current.options.map((opt) => {
              const picked = selectedOpt === opt;
              const isCorrectSolved = solvedRounds[current.id] && opt === current.answer;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setSelectedOpt(opt);
                    setFeedback(null);
                  }}
                  className={`w-full text-left rounded-xl border px-4 py-2.5 font-mono text-xs sm:text-sm font-bold transition-all ${
                    isCorrectSolved
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                      : picked
                        ? 'bg-violet-600/45 border-violet-300 text-white'
                        : 'bg-[#16103D] border-white/15 hover:border-amber-400 text-indigo-100'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!selectedOpt || animating}
              onClick={handlePredict}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-45 text-[#052E16] font-extrabold text-xs sm:text-sm px-5 py-2 transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{animating ? 'Running...' : 'Check & Run'}</span>
            </button>

            {solvedRounds[current.id] && roundIdx < G9_PREDICTIONS.length - 1 && (
              <button
                type="button"
                onClick={() => goRound(roundIdx + 1)}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs px-4 py-2"
              >
                <span>Next Puzzle</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Simulated Computer Screen */}
        <div className="md:col-span-5 terminal-screen rounded-2xl overflow-hidden flex flex-col">
          <div className="flex items-center justify-between bg-emerald-500/15 px-3.5 py-2 border-b border-emerald-400/20">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              🖥️ COMPUTER SCREEN
            </span>
            <span className="text-[11px] font-bold text-emerald-200/80">
              {animating ? 'Thinking...' : revealed ? 'Output Shown' : 'Locked'}
            </span>
          </div>
          <div className="p-4 flex-1 flex items-center justify-center text-center font-mono text-sm">
            {animating ? (
              <span className="text-amber-300 animate-pulse">Executing Python...</span>
            ) : revealed ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-400">Actual Computer Answer:</p>
                <p className="text-lg font-extrabold text-emerald-300">&gt; {current.answer}</p>
              </div>
            ) : (
              <span className="text-slate-400 text-xs">
                Choose your prediction and click &quot;Check &amp; Run&quot; to reveal the screen!
              </span>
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
   GAME 10 – BYTE'S ULTIMATE BUG RESCUE (Hard • Final Bug Detective Challenge)
============================================================================ */
export function Game10UltimateBugRescue({ onComplete, setByteState }) {
  const [bugIdx, setBugIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [repairedCode, setRepairedCode] = useState('');
  const [ranOutput, setRanOutput] = useState('');
  const [fixedBugs, setFixedBugs] = useState({});
  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const currentBug = G10_BUG_CHALLENGES[bugIdx];
  const allFixed = Object.keys(fixedBugs).length === G10_BUG_CHALLENGES.length;

  const handleSelectFix = (choice) => {
    setSelectedChoice(choice);
    if (choice.correct) {
      setRepairedCode(choice.fixedCode);
      setByteState('happy', 'Nice repair! Now press "Run Fixed Code" to test it!');
      setFeedback({
        type: 'info',
        title: 'Repair Applied!',
        message: 'Now click the green "Run Fixed Code" button to verify the output!',
      });
    } else {
      setMistakes((m) => m + 1);
      setShowHint(true);
      setByteState('oops', currentBug.hint);
      setFeedback({
        type: 'error',
        title: 'That bug is still sneaking around!',
        message: currentBug.hint,
      });
    }
  };

  const handleRunFixed = () => {
    if (!selectedChoice?.correct) return;
    setRanOutput(selectedChoice.output);
    const nextFixed = { ...fixedBugs, [currentBug.id]: true };
    setFixedBugs(nextFixed);

    if (Object.keys(nextFixed).length === G10_BUG_CHALLENGES.length) {
      setByteState('cheering', 'MISSION COMPLETE! YOU ARE NOW A PYTHON EXPLORER!');
      setFeedback({
        type: 'success',
        title: 'MISSION COMPLETE! YOU ARE NOW A PYTHON EXPLORER! 🏆',
        message: 'All 3 bugs in Byte’s coding lab have been rescued!',
      });
      onComplete({ usedHint, mistakes });
    } else {
      setByteState('cheering', `Bug rescued! "${selectedChoice.output}" printed cleanly!`);
      setFeedback({
        type: 'success',
        title: `Bug #${bugIdx + 1} Rescued! 🎉`,
        message: 'Move to the next broken instruction to save the coding lab!',
      });
    }
  };

  const goBug = (idx) => {
    setBugIdx(idx);
    setSelectedChoice(null);
    setRepairedCode('');
    setRanOutput('');
    setShowHint(false);
    setFeedback(null);
  };

  return (
    <div className="space-y-4">
      {/* Bug Tabs & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {G10_BUG_CHALLENGES.map((b, idx) => {
            const done = Boolean(fixedBugs[b.id]);
            const active = idx === bugIdx;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => goBug(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold border ${
                  active
                    ? 'bg-rose-500/30 border-rose-300 text-white'
                    : done
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-[#120A33] border-white/15 text-indigo-200'
                }`}
              >
                {done ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Bug className="w-3.5 h-3.5" />}
                <span>Bug {idx + 1}/3</span>
              </button>
            );
          })}
        </div>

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
            onClick={() => {
              setFixedBugs({});
              goBug(0);
              setByteState('curious', 'Inspect the broken code and repair all 3 bugs!');
            }}
            className="inline-flex items-center gap-1 rounded-full bg-[#24185B] px-3 py-1.5 text-xs font-bold text-indigo-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {showHint && (
        <FeedbackBanner type="info" title="Bug Detective Hint" message={currentBug.hint} />
      )}

      {/* Simulated Buggy Editor */}
      <div className="rounded-2xl bg-[#0B1024] border border-rose-400/40 overflow-hidden">
        <div className="flex items-center justify-between bg-[#1B123A] px-4 py-2.5 border-b border-white/10">
          <span className="text-xs font-extrabold text-amber-300">{currentBug.title}</span>
          <span className="text-[11px] font-mono text-rose-300">
            {repairedCode ? '✅ Patched — Ready to Run!' : `⚠️ ${currentBug.bugSummary}`}
          </span>
        </div>

        <div className="p-4 space-y-4">
          <div className="rounded-xl bg-[#050814] border border-white/10 p-3.5 flex flex-wrap items-center justify-between gap-3 font-mono text-sm sm:text-base">
            <div>
              <span className="text-slate-500 mr-3">1</span>
              <span className={repairedCode ? 'text-emerald-300 font-bold' : 'text-rose-300'}>
                {repairedCode || currentBug.brokenCode}
              </span>
            </div>

            {repairedCode && (
              <button
                type="button"
                onClick={handleRunFixed}
                className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#052E16] font-extrabold text-xs px-4 py-1.5 animate-pulse"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Fixed Code</span>
              </button>
            )}
          </div>

          {!repairedCode && (
            <div className="space-y-2">
              <p className="text-xs font-bold text-indigo-200">Choose the repair to fix this bug:</p>
              <div className="space-y-2">
                {currentBug.choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelectFix(choice)}
                    className={`w-full text-left rounded-xl border px-4 py-2.5 font-mono text-xs sm:text-sm font-bold transition-all ${
                      selectedChoice?.id === choice.id && !choice.correct
                        ? 'bg-rose-500/20 border-rose-400 text-rose-100'
                        : 'bg-[#15103D] border-white/15 hover:border-amber-400 text-white'
                    }`}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {ranOutput && (
            <div className="terminal-screen rounded-xl p-3 font-mono text-xs sm:text-sm text-emerald-300 font-bold">
              &gt; {ranOutput}
            </div>
          )}

          {fixedBugs[currentBug.id] && bugIdx < G10_BUG_CHALLENGES.length - 1 && (
            <button
              type="button"
              onClick={() => goBug(bugIdx + 1)}
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs px-5 py-2"
            >
              <span>Fix Next Bug ({bugIdx + 2}/3)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Final Achievement Banner when all 3 bugs are fixed */}
      {allFixed && (
        <div className="rounded-2xl bg-gradient-to-br from-amber-400/20 via-violet-500/20 to-emerald-500/20 border border-amber-400/50 p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <ExplorerBadgeSvg className="w-24 h-24 shrink-0 animate-float-slow" />
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/25 px-3 py-0.5 text-[11px] font-extrabold text-amber-300">
              <Award className="w-3.5 h-3.5" />
              FINAL CHALLENGE CLEARED!
            </span>
            <p className="font-display text-lg sm:text-xl font-bold text-white">
              MISSION COMPLETE! YOU ARE NOW A PYTHON EXPLORER!
            </p>
            <p className="text-xs text-indigo-100">
              You rescued Byte&apos;s coding lab by fixing quotes, brackets, and Python syntax!
            </p>
          </div>
        </div>
      )}

      {feedback && (
        <FeedbackBanner type={feedback.type} title={feedback.title} message={feedback.message} />
      )}
    </div>
  );
}
