import React, { useEffect, useState } from 'react';
import {
  X,
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Terminal,
  Lightbulb,
  Loader2,
} from 'lucide-react';
import { PLAYGROUND_CHALLENGES } from '../../data/moduleContent.js';
import { ensurePyodide, runPythonCode } from '../../utils/pythonRunner.js';
import { ByteMascot, PythonLogoSvg } from '../common/ByteMascot.jsx';

const STARTER_CODE = 'print("Hello, Python!")';

export function PythonLabModal({ isOpen, onClose }) {
  const [code, setCode] = useState(STARTER_CODE);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [runtimeMode, setRuntimeMode] = useState('loading'); // 'loading' | 'pyodide' | 'sandbox'
  const [isRunning, setIsRunning] = useState(false);

  const [activeChallengeId, setActiveChallengeId] = useState('c1');
  const [completedChallenges, setCompletedChallenges] = useState({});
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    ensurePyodide().then((res) => {
      if (active) setRuntimeMode(res.mode);
    });
    return () => {
      active = false;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const activeChallenge =
    PLAYGROUND_CHALLENGES.find((c) => c.id === activeChallengeId) || PLAYGROUND_CHALLENGES[0];

  const handleRun = async () => {
    setIsRunning(true);
    setError('');
    const result = await runPythonCode(code);
    setRuntimeMode(result.mode);
    setOutput(result.output);
    setError(result.error);
    setIsRunning(false);

    if (result.ok) {
      PLAYGROUND_CHALLENGES.forEach((ch) => {
        if (ch.validate(code, result.output)) {
          setCompletedChallenges((prev) => ({ ...prev, [ch.id]: true }));
        }
      });
    }
  };

  const handleReset = () => {
    setCode(STARTER_CODE);
    setOutput('');
    setError('');
  };

  const handleTryExample = () => {
    setCode(activeChallenge.starter);
    setOutput('');
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/75 backdrop-blur-md p-2 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Python Lab Interactive Playground"
    >
      <div className="stage-card w-full max-w-4xl rounded-2xl sm:rounded-3xl p-3.5 sm:p-6 my-auto space-y-4 animate-[fadeIn_0.22s_ease-out]">
        <div className="flex justify-center -mt-1 mb-1">
          <span className="h-1.5 w-16 rounded-full bg-gradient-to-r from-sky-400 to-violet-400 shadow-[0_0_14px_rgba(56,189,248,0.65)]" />
        </div>
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500/20 to-violet-500/20 border border-sky-400/40 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-sky-300" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                  Byte&apos;s Real Python Lab
                </h2>
                <span className="rounded-full bg-emerald-500/20 border border-emerald-400/35 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
                  {runtimeMode === 'pyodide'
                    ? '⚡ Live Python (Pyodide)'
                    : runtimeMode === 'sandbox'
                      ? '🧪 Educational Python Sandbox'
                      : '⏳ Loading Python...'}
                </span>
              </div>
              <p className="text-xs text-indigo-200">
                Write your own Python code, click Run, and watch your words appear!
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
            aria-label="Close Python Lab"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Challenge Selector Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {PLAYGROUND_CHALLENGES.map((ch) => {
            const done = Boolean(completedChallenges[ch.id]);
            const active = ch.id === activeChallengeId;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveChallengeId(ch.id);
                  setShowHint(false);
                }}
                className={`rounded-xl border p-2.5 text-left transition-all ${
                  active
                    ? 'bg-violet-600/40 border-violet-300 text-white'
                    : done
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100'
                      : 'bg-[#120A33] border-white/10 text-indigo-200 hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between gap-1 text-xs font-extrabold">
                  <span className="truncate">{ch.title}</span>
                  {done && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                </div>
                <p className="text-[11px] opacity-85 mt-0.5 line-clamp-1">{ch.instruction}</p>
              </button>
            );
          })}
        </div>

        {/* Active Challenge Banner */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#1A1145] border border-amber-400/35 px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <ByteMascot mood={completedChallenges[activeChallenge.id] ? 'cheering' : 'happy'} size={40} />
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-amber-300">
                {completedChallenges[activeChallenge.id] ? activeChallenge.successMsg : activeChallenge.instruction}
              </p>
              {showHint && (
                <p className="text-xs text-sky-200 mt-0.5">
                  💡 Hint: <code className="font-mono text-emerald-300">{activeChallenge.hint}</code>
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1 rounded-full bg-[#24185B] px-3 py-1.5 text-xs font-bold text-amber-300"
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide Hint' : 'Hint'}</span>
            </button>
            <button
              type="button"
              onClick={handleTryExample}
              className="inline-flex items-center gap-1 rounded-full bg-sky-500/20 border border-sky-400/40 px-3 py-1.5 text-xs font-bold text-sky-200 hover:bg-sky-500/30"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Try Example</span>
            </button>
          </div>
        </div>

        {/* Editor + Output Workspace */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Code Editor */}
          <div className="md:col-span-7 rounded-2xl bg-[#0D1024] border border-indigo-400/30 overflow-hidden">
            <div className="flex items-center justify-between bg-[#151A36] px-3.5 py-2 border-b border-white/10">
              <div className="flex items-center gap-2">
                <PythonLogoSvg size={18} />
                <span className="font-mono text-xs text-indigo-200">playground.py</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-indigo-100 text-xs font-bold px-3 py-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={handleRun}
                  disabled={isRunning}
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#052E16] text-xs font-extrabold px-4 py-1 transition-all active:scale-95"
                >
                  {isRunning ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  <span>Run</span>
                </button>
              </div>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={6}
              spellCheck={false}
              aria-label="Python code editor"
              className="w-full bg-[#090C1C] p-4 font-mono text-sm text-sky-200 focus:outline-none resize-none"
            />
          </div>

          {/* Output Screen */}
          <div className="md:col-span-5 terminal-screen rounded-2xl overflow-hidden flex flex-col">
            <div className="flex items-center justify-between bg-emerald-500/15 px-3.5 py-2 border-b border-emerald-400/20">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                🖥️ COMPUTER SCREEN
              </span>
              <span className="text-[11px] font-bold text-emerald-200/80">
                {error ? 'Check Error' : output ? 'Ran!' : 'Ready'}
              </span>
            </div>
            <div className="p-4 flex-1 min-h-[140px] font-mono text-xs sm:text-sm whitespace-pre-wrap">
              {error ? (
                <p className="text-rose-300">{error}</p>
              ) : output ? (
                <p className="text-emerald-300 font-bold">{output}</p>
              ) : (
                <p className="text-slate-400">
                  Press the green &quot;Run&quot; button to execute your Python program!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
