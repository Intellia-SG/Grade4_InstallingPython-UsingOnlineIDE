import React, { useEffect, useState } from 'react';
import {
  Play,
  RotateCcw,
  Globe,
  Code2,
  Monitor,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  ArrowRight,
  Loader2,
} from 'lucide-react';
import { FeedbackBanner } from '../../../common/UIPrimitives.jsx';
import { ByteMascot, PythonLogoSvg } from '../../../common/ByteMascot.jsx';
import { ensurePyodide, runPythonCode } from '../../../../utils/pythonRunner.js';

const IDE_PARTS = [
  {
    id: 'editor',
    title: 'CODE EDITOR',
    short: 'Main writing area',
    exploreMsg: 'This is where we write our Python instructions.',
    wrongMsg: 'The Code Editor is the large left writing area where programmers type Python lines!',
  },
  {
    id: 'run',
    title: 'RUN BUTTON',
    short: 'Action button',
    exploreMsg: 'Click Run to tell the computer to execute your code.',
    wrongMsg: 'The Run Button belongs in the top toolbar so you can easily click it to start your code!',
  },
  {
    id: 'output',
    title: 'OUTPUT WINDOW',
    short: 'Result screen',
    exploreMsg: 'This is where we see the result of our program.',
    wrongMsg: 'The Output Window sits on the right side to display what your program prints!',
  },
];

const STAGE_LABELS = [
  { key: 'build', label: 'A. Build IDE' },
  { key: 'explore', label: 'B. Explore Parts' },
  { key: 'work', label: 'C. Run Code' },
  { key: 'challenge', label: 'D. Say Your Name' },
];

export function Game6BuildOnlineIDE({ onComplete, setByteState }) {
  const [stage, setStage] = useState('build'); // 'build' | 'explore' | 'work' | 'challenge' | 'done'
  const [placed, setPlaced] = useState({ editor: false, run: false, output: false });
  const [selectedPart, setSelectedPart] = useState(null);
  const [hoverZone, setHoverZone] = useState(null);

  // Stage B: Explore
  const [explored, setExplored] = useState({});
  const [activeExploreId, setActiveExploreId] = useState(null);

  // Stage C & D: Functional Mini IDE
  const [code, setCode] = useState('print("Hello, Byte!")');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [runtimeMode, setRuntimeMode] = useState('loading');
  const [isRunning, setIsRunning] = useState(false);

  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let active = true;
    ensurePyodide().then((res) => {
      if (active) setRuntimeMode(res.mode);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleDropPart = (targetZone, partIdFromDrag) => {
    const partId = partIdFromDrag || selectedPart;
    setHoverZone(null);
    if (!partId || placed[targetZone]) return;

    const part = IDE_PARTS.find((p) => p.id === partId);
    if (!part) return;

    if (partId === targetZone) {
      const next = { ...placed, [targetZone]: true };
      setPlaced(next);
      setSelectedPart(null);

      if (next.editor && next.run && next.output) {
        setByteState('cheering', 'Your Online IDE is complete! Now tap each part to explore what it does!');
        setFeedback({
          type: 'success',
          title: 'Your Online IDE is complete! 🎉',
          message: 'Stage B unlocked: Click the Code Editor, Run Button, and Output Window to explore!',
        });
        setStage('explore');
      } else {
        setByteState('happy', `Snapped ${part.title} into place!`);
        setFeedback({
          type: 'success',
          title: `Placed ${part.title}!`,
          message: 'Keep building—place the remaining IDE pieces!',
        });
      }
    } else {
      setMistakes((m) => m + 1);
      setByteState('oops', part.wrongMsg);
      setFeedback({
        type: 'error',
        title: `Not quite the spot for ${part.title}!`,
        message: part.wrongMsg,
      });
    }
  };

  const handleExploreClick = (partId) => {
    if (stage !== 'explore') return;
    const part = IDE_PARTS.find((p) => p.id === partId);
    const next = { ...explored, [partId]: true };
    setExplored(next);
    setActiveExploreId(partId);
    setByteState('curious', part.exploreMsg);
    setFeedback({
      type: 'info',
      title: `${part.title} Explored!`,
      message: part.exploreMsg,
    });

    if (next.editor && next.run && next.output) {
      setByteState('cheering', 'Workspace unlocked! Press the green Run button to test print("Hello, Byte!")!');
    }
  };

  const handleRunIDE = async () => {
    if (stage === 'explore') {
      handleExploreClick('run');
      return;
    }
    setIsRunning(true);
    setError('');
    const result = await runPythonCode(code);
    setRuntimeMode(result.mode);
    setOutput(result.output);
    setError(result.error);
    setIsRunning(false);

    if (!result.ok) {
      setMistakes((m) => m + 1);
      setByteState('oops', 'Check your quotes and brackets () and try pressing Run again!');
      setFeedback({
        type: 'error',
        title: 'Python spotted a tiny mistake!',
        message: result.error,
      });
      return;
    }

    if (stage === 'work') {
      if (result.output.trim().length > 0) {
        setByteState('cheering', `Woohoo! "${result.output.trim()}" appeared in the Output Window!`);
        setFeedback({
          type: 'success',
          title: 'Excellent! Your Online IDE works! ⚡',
          message: 'Now try Stage D: Make Byte say YOUR name!',
        });
      }
    } else if (stage === 'challenge') {
      const trimmed = result.output.trim();
      if (trimmed.length > 0 && trimmed !== 'Hello, Byte!') {
        setStage('done');
        setByteState('cheering', `AMAZING! You built your first Online IDE and greeted "${trimmed}"!`);
        setFeedback({
          type: 'success',
          title: 'AMAZING! You built your first Online IDE! 🏆',
          message: `Your custom Python program printed: "${trimmed}"! Bonus stars awarded!`,
        });
        onComplete({ usedHint, mistakes });
      } else {
        setFeedback({
          type: 'info',
          title: 'Almost! Personalize the message!',
          message: 'Edit the words inside print("...") so it says your own name, like print("My name is Maya!")!',
        });
      }
    }
  };

  const handleResetIDE = () => {
    if (stage === 'challenge' || stage === 'done') {
      setCode('print("My name is Alex!")');
    } else {
      setCode('print("Hello, Byte!")');
    }
    setOutput('');
    setError('');
  };

  const resetAll = () => {
    setStage('build');
    setPlaced({ editor: false, run: false, output: false });
    setSelectedPart(null);
    setExplored({});
    setActiveExploreId(null);
    setCode('print("Hello, Byte!")');
    setOutput('');
    setError('');
    setShowHint(false);
    setFeedback(null);
    setByteState('curious', 'Drag the Code Editor, Run Button, and Output Window into the browser!');
  };

  const allBuilt = placed.editor && placed.run && placed.output;
  const allExplored = explored.editor && explored.run && explored.output;

  return (
    <div className="space-y-4">
      {/* 4-Stage Progress Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {STAGE_LABELS.map((st, idx) => {
            const active =
              stage === st.key || (stage === 'done' && st.key === 'challenge');
            const passed =
              (st.key === 'build' && allBuilt && stage !== 'build') ||
              (st.key === 'explore' && (stage === 'work' || stage === 'challenge' || stage === 'done')) ||
              (st.key === 'work' && (stage === 'challenge' || stage === 'done')) ||
              (st.key === 'challenge' && stage === 'done');

            return (
              <span
                key={st.key}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-extrabold border ${
                  passed
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : active
                      ? 'bg-sky-500 text-[#081229] border-sky-300'
                      : 'bg-[#120A33] border-white/10 text-indigo-300/70'
                }`}
              >
                {passed && <CheckCircle2 className="w-3 h-3" />}
                <span>{st.label}</span>
                {idx < STAGE_LABELS.length - 1 && <span className="opacity-40 ml-0.5">→</span>}
              </span>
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
            className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 border border-amber-400/40 px-3 py-1 text-xs font-bold text-amber-200"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 rounded-full bg-[#24185B] px-3 py-1 text-xs font-bold text-indigo-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Start Over</span>
          </button>
        </div>
      </div>

      {showHint && (
        <FeedbackBanner
          type="info"
          title="Online IDE Builder Hint"
          message={
            stage === 'build'
              ? 'Code Editor goes in the big left writing box, Run Button goes in the top toolbar, and Output Window goes on the right!'
              : stage === 'explore'
                ? 'Click all 3 parts inside the IDE (Code Editor, Run Button, and Output Window) to unlock live coding!'
                : 'Edit the words inside print("...") and click the green Run button!'
          }
        />
      )}

      {/* STAGE A: DRAGGABLE COMPONENT PALETTE */}
      {stage === 'build' && (
        <div className="rounded-2xl bg-[#110930] border border-sky-400/35 p-3.5 space-y-2.5">
          <p className="text-xs font-extrabold text-amber-300">
            🧩 Stage A — Drag these 3 IDE parts into the empty browser slots below (or click a part, then click its slot):
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {IDE_PARTS.map((part) => {
              const isPlaced = placed[part.id];
              const isSelected = selectedPart === part.id;
              return (
                <button
                  key={part.id}
                  type="button"
                  disabled={isPlaced}
                  draggable={!isPlaced}
                  onDragStart={(e) => {
                    setSelectedPart(part.id);
                    e.dataTransfer.setData('text/plain', part.id);
                  }}
                  onClick={() => setSelectedPart(isSelected ? null : part.id)}
                  className={`rounded-xl border p-3 flex items-center gap-3 text-left transition-all ${
                    isPlaced
                      ? 'opacity-35 bg-emerald-500/10 border-emerald-400/40 cursor-default'
                      : isSelected
                        ? 'bg-amber-400 text-[#1A103D] border-amber-200 ring-2 ring-amber-300'
                        : 'bg-[#191246] border-sky-400/40 hover:border-amber-400 text-white cursor-grab active:cursor-grabbing'
                  }`}
                >
                  <span className="w-9 h-9 rounded-lg bg-[#0D1024] border border-white/15 flex items-center justify-center shrink-0">
                    {part.id === 'editor' && <Code2 className="w-5 h-5 text-sky-300" />}
                    {part.id === 'run' && <Play className="w-5 h-5 text-emerald-400 fill-current" />}
                    {part.id === 'output' && <Monitor className="w-5 h-5 text-amber-300" />}
                  </span>
                  <div>
                    <p className="text-xs font-extrabold">{part.title}</p>
                    <p className="text-[11px] opacity-80">{isPlaced ? 'Snapped in place ✓' : part.short}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* LARGE REALISTIC BROWSER WINDOW ONLINE IDE */}
      <div className="rounded-2xl overflow-hidden border-2 border-indigo-400/40 bg-[#080B1A] shadow-2xl">
        {/* Browser Chrome */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#141A38] px-3.5 py-2 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="flex gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </span>
            <div className="flex items-center gap-1.5 rounded-full bg-[#090D1F] border border-white/10 px-3 py-1 text-[11px] font-mono text-sky-300">
              <Globe className="w-3 h-3 text-emerald-400" />
              <span>https://byte-ide.intellia360.app</span>
            </div>
          </div>

          <span className="rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
            {runtimeMode === 'pyodide'
              ? '⚡ Live Python (Pyodide)'
              : runtimeMode === 'sandbox'
                ? '🧪 Educational Python Sandbox'
                : '⏳ Preparing Python...'}
          </span>
        </div>

        {/* IDE App Toolbar with RUN BUTTON Drop Zone */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#101530] px-4 py-2.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <PythonLogoSvg size={22} />
            <span className="text-xs sm:text-sm font-extrabold text-white">Byte Online IDE</span>
            <span className="font-mono text-[11px] text-indigo-300 bg-white/5 px-2 py-0.5 rounded">
              main.py
            </span>
          </div>

          <div className="flex items-center gap-2">
            {!placed.run ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setHoverZone('run');
                }}
                onDragLeave={() => setHoverZone(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDropPart('run', e.dataTransfer.getData('text/plain'));
                }}
                onClick={() => selectedPart && handleDropPart('run', selectedPart)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && selectedPart) handleDropPart('run', selectedPart);
                }}
                className={`rounded-full border-2 border-dashed px-4 py-1.5 text-xs font-extrabold cursor-pointer transition-all ${
                  hoverZone === 'run'
                    ? 'bg-amber-400/25 border-amber-300 text-amber-200 scale-105'
                    : 'bg-emerald-500/10 border-amber-400/65 text-amber-200 animate-pulse'
                }`}
              >
                Drop Action Button Here
              </div>
            ) : (
              <>
                {(stage === 'work' || stage === 'challenge' || stage === 'done') && (
                  <button
                    type="button"
                    onClick={handleResetIDE}
                    className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-indigo-100 text-xs font-bold px-3 py-1.5"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleRunIDE}
                  disabled={isRunning}
                  className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#052E16] font-extrabold text-xs px-4 py-1.5 transition-all active:scale-95 ${
                    stage === 'explore' && activeExploreId === 'run' ? 'ring-2 ring-amber-300 scale-105' : ''
                  }`}
                >
                  {isRunning ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Play className="w-3.5 h-3.5 fill-current" />
                  )}
                  <span>Run</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* IDE Main Split: Code Editor (left) & Output Window (right) */}
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/10 min-h-[220px]">
          {/* CODE EDITOR ZONE */}
          <div className="md:col-span-7 p-4 flex flex-col">
            {!placed.editor ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setHoverZone('editor');
                }}
                onDragLeave={() => setHoverZone(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDropPart('editor', e.dataTransfer.getData('text/plain'));
                }}
                onClick={() => selectedPart && handleDropPart('editor', selectedPart)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && selectedPart) handleDropPart('editor', selectedPart);
                }}
                className={`flex-1 rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  hoverZone === 'editor'
                    ? 'bg-sky-500/20 border-amber-300 scale-[1.01]'
                    : 'bg-[#0C122B] border-sky-400/55 hover:border-amber-300'
                }`}
              >
                <Code2 className="w-8 h-8 text-sky-400 mb-2" />
                <p className="text-sm font-extrabold text-sky-200">Main Code Writing Area</p>
                <p className="text-xs text-indigo-300 mt-1">Drop the CODE EDITOR component here</p>
              </div>
            ) : (
              <div
                onClick={() => stage === 'explore' && handleExploreClick('editor')}
                role={stage === 'explore' ? 'button' : undefined}
                tabIndex={stage === 'explore' ? 0 : undefined}
                onKeyDown={(e) => {
                  if (stage === 'explore' && e.key === 'Enter') handleExploreClick('editor');
                }}
                className={`flex-1 rounded-xl border p-3 flex flex-col transition-all ${
                  stage === 'explore'
                    ? activeExploreId === 'editor'
                      ? 'bg-sky-500/15 border-amber-400 ring-2 ring-amber-400/50 cursor-pointer'
                      : 'bg-[#0B0F23] border-sky-400/40 hover:border-amber-300 cursor-pointer'
                    : 'bg-[#070A18] border-white/10'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold text-sky-300 mb-2">
                  <span>📝 CODE EDITOR {stage === 'explore' ? '(Tap to inspect!)' : ''}</span>
                  {explored.editor && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <textarea
                  value={code}
                  readOnly={stage === 'explore'}
                  onChange={(e) => setCode(e.target.value)}
                  rows={5}
                  spellCheck={false}
                  aria-label="Online IDE Code Editor"
                  className="flex-1 w-full bg-transparent font-mono text-sm text-sky-200 focus:outline-none resize-none"
                />
              </div>
            )}
          </div>

          {/* OUTPUT WINDOW ZONE */}
          <div className="md:col-span-5 p-4 flex flex-col bg-[#060916]">
            {!placed.output ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setHoverZone('output');
                }}
                onDragLeave={() => setHoverZone(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDropPart('output', e.dataTransfer.getData('text/plain'));
                }}
                onClick={() => selectedPart && handleDropPart('output', selectedPart)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && selectedPart) handleDropPart('output', selectedPart);
                }}
                className={`flex-1 rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-all ${
                  hoverZone === 'output'
                    ? 'bg-emerald-500/20 border-amber-300 scale-[1.01]'
                    : 'bg-[#091220] border-emerald-400/55 hover:border-amber-300'
                }`}
              >
                <Monitor className="w-8 h-8 text-emerald-400 mb-2" />
                <p className="text-sm font-extrabold text-emerald-200">Program Result Area</p>
                <p className="text-xs text-indigo-300 mt-1">Drop the OUTPUT WINDOW component here</p>
              </div>
            ) : (
              <div
                onClick={() => stage === 'explore' && handleExploreClick('output')}
                role={stage === 'explore' ? 'button' : undefined}
                tabIndex={stage === 'explore' ? 0 : undefined}
                onKeyDown={(e) => {
                  if (stage === 'explore' && e.key === 'Enter') handleExploreClick('output');
                }}
                className={`flex-1 terminal-screen rounded-xl p-3 flex flex-col justify-between transition-all ${
                  stage === 'explore'
                    ? activeExploreId === 'output'
                      ? 'ring-2 ring-amber-400 cursor-pointer'
                      : 'hover:border-amber-300 cursor-pointer'
                    : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold text-emerald-300 mb-2">
                    <span>🖥️ OUTPUT WINDOW {stage === 'explore' ? '(Tap to inspect!)' : ''}</span>
                    {explored.output && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                  </div>
                  <div className="font-mono text-sm whitespace-pre-wrap">
                    {error ? (
                      <p className="text-rose-300 text-xs">{error}</p>
                    ) : output ? (
                      <p className="text-emerald-300 font-bold">&gt; {output}</p>
                    ) : (
                      <p className="text-slate-400 text-xs">
                        {stage === 'explore'
                          ? 'Click each part of the IDE to discover its job!'
                          : 'Click the green Run button to see your program output!'}
                      </p>
                    )}
                  </div>
                </div>

                {output && !error && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg bg-white/95 text-[#1A103D] px-2.5 py-1.5">
                    <ByteMascot mood="cheering" size={28} />
                    <span className="text-xs font-extrabold">Byte says: &quot;{output}&quot;</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stage Action Controls */}
      {stage === 'explore' && allExplored && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setStage('work');
              setFeedback(null);
              setByteState('happy', 'Stage C: Press Run to execute print("Hello, Byte!")!');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-5 py-2.5 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span>Stage C: Make the IDE Work!</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {stage === 'work' && output.trim().length > 0 && !error && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setStage('challenge');
              setCode('print("My name is Alex!")');
              setOutput('');
              setError('');
              setFeedback(null);
              setByteState('curious', 'Stage D: Change Alex to your own name and press Run!');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-5 py-2.5 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span>Stage D: Mini Challenge (Say Your Name!)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}

      {feedback && (
        <FeedbackBanner type={feedback.type} title={feedback.title} message={feedback.message} />
      )}
    </div>
  );
}
