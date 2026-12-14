import React, { useState } from 'react';
import {
  Globe,
  Play,
  RotateCcw,
  Trash2,
  CheckCircle2,
  ArrowRight,
  Laptop,
  Award,
  Sparkles,
  Wifi,
} from 'lucide-react';
import { M3_IDE_PARTS, M4_EXPERIMENT_MESSAGES } from '../../../data/simulateContent.js';
import { FeedbackBanner } from '../../common/UIPrimitives.jsx';
import { ByteMascot, ExplorerBadgeSvg, PythonLogoSvg } from '../../common/ByteMascot.jsx';

/* ============================================================================
   MISSION 3 – ONLINE IDE EXPLORER
============================================================================ */
export function Mission3OnlineIDEExplorer({ isCompleted, onComplete, onByteUpdate, onGoNext }) {
  const [viewStep, setViewStep] = useState(isCompleted ? 'workspace' : 'desktop'); // 'desktop' | 'landing' | 'workspace'
  const [clickedParts, setClickedParts] = useState(
    isCompleted ? { editor: true, run: true, output: true } : {}
  );
  const [activePart, setActivePart] = useState(M3_IDE_PARTS[0]);

  const exploredCount = Object.keys(clickedParts).length;
  const allExplored = exploredCount === M3_IDE_PARTS.length;

  const handleClickWorkspacePart = (part) => {
    setActivePart(part);
    const next = { ...clickedParts, [part.id]: true };
    setClickedParts(next);
    const count = Object.keys(next).length;
    if (count === M3_IDE_PARTS.length) {
      onByteUpdate(
        'cheering',
        'Awesome! An Online IDE lets us write and run Python code using a web browser!'
      );
      onComplete();
    } else {
      onByteUpdate('curious', part.explanation);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-amber-300">
            Mission 3: Online IDE Explorer
          </h3>
          <p className="text-xs text-indigo-100">
            Pixel says: &quot;Let&apos;s open an Online IDE!&quot; — Explore how Python works inside a web browser!
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 border border-sky-400/35 px-3 py-1 text-[11px] font-bold text-sky-200">
          <Wifi className="w-3.5 h-3.5" />
          Internet Connection Needed
        </span>
      </div>

      {/* Interaction 1: Open Browser */}
      {viewStep === 'desktop' && (
        <div className="rounded-2xl bg-[#0B1024] border border-indigo-400/35 p-6 text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold text-indigo-100">
            Step 1: Click the Web Browser icon to open Pixel&apos;s Online IDE!
          </p>
          <button
            type="button"
            onClick={() => {
              setViewStep('landing');
              onByteUpdate('happy', 'Browser opened! Click "Open Coding Workspace" to see the IDE.');
            }}
            className="inline-flex flex-col items-center gap-2 rounded-2xl bg-[#161E45] hover:bg-[#1E2A5E] border-2 border-sky-400/60 px-7 py-4 transition-all active:scale-95"
          >
            <Globe className="w-10 h-10 text-sky-300" />
            <span className="text-xs font-extrabold text-white">Open Web Browser</span>
          </button>
        </div>
      )}

      {/* Interaction 2: Simplified Online IDE Webpage */}
      {viewStep === 'landing' && (
        <div className="rounded-2xl overflow-hidden border-2 border-sky-400/40 bg-[#0A0E22]">
          <div className="flex items-center gap-2 bg-[#161D3B] px-3.5 py-2 border-b border-white/10 font-mono text-xs text-sky-300">
            <Globe className="w-3.5 h-3.5" />
            <span>https://online-ide.byte-lab.edu</span>
          </div>
          <div className="p-6 text-center space-y-4">
            <PythonLogoSvg size={42} className="mx-auto" />
            <div>
              <h4 className="font-display text-lg font-bold text-white">Welcome to Online Python IDE</h4>
              <p className="text-xs text-indigo-200 mt-1">
                Write, edit, and run Python right inside your browser—no installation required!
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setViewStep('workspace');
                onByteUpdate('curious', 'Tap the Code Editor, Run Button, and Output Window to explore!');
              }}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-6 py-2.5 shadow-lg transition-all active:scale-95"
            >
              <span>Open Coding Workspace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Interaction 3 & 4: Explore Browser IDE Workspace */}
      {viewStep === 'workspace' && (
        <div className="space-y-3">
          <div className="rounded-2xl overflow-hidden border-2 border-sky-400/40 bg-[#0A0E22]">
            {/* Browser Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#161D3B] px-3.5 py-2 border-b border-white/10">
              <div className="flex items-center gap-2 font-mono text-xs text-sky-300">
                <Globe className="w-3.5 h-3.5" />
                <span>online-ide.byte-lab.edu/workspace</span>
              </div>
              <button
                type="button"
                onClick={() => handleClickWorkspacePart(M3_IDE_PARTS[1])}
                className={`inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#052E16] font-extrabold text-xs px-4 py-1.5 transition-all ${
                  activePart.id === 'run' ? 'ring-2 ring-amber-300 scale-105' : ''
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Run Button</span>
              </button>
            </div>

            {/* Editor & Output Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <button
                type="button"
                onClick={() => handleClickWorkspacePart(M3_IDE_PARTS[0])}
                className={`p-4 text-left transition-all ${
                  activePart.id === 'editor' ? 'bg-sky-500/15 ring-inset ring-2 ring-amber-400' : 'hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-extrabold text-sky-300 mb-2">
                  <span>📝 CODE EDITOR (Tap me)</span>
                  {clickedParts.editor && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="rounded-lg bg-[#050814] p-3 font-mono text-xs text-sky-200">
                  1 print(&quot;Hello from Browser!&quot;)
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleClickWorkspacePart(M3_IDE_PARTS[2])}
                className={`p-4 text-left transition-all ${
                  activePart.id === 'output' ? 'bg-emerald-500/15 ring-inset ring-2 ring-amber-400' : 'hover:bg-white/5'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-extrabold text-emerald-300 mb-2">
                  <span>🖥️ OUTPUT WINDOW (Tap me)</span>
                  {clickedParts.output && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                </div>
                <div className="rounded-lg bg-[#050814] p-3 font-mono text-xs text-emerald-300">
                  &gt; Hello from Browser!
                </div>
              </button>
            </div>
          </div>

          <FeedbackBanner
            type={allExplored ? 'success' : 'info'}
            title={`${activePart.label} (${exploredCount}/3 Explored)`}
            message={
              allExplored
                ? `${activePart.explanation} — An Online IDE lets us write and run Python code using a web browser (usually with internet)!`
                : activePart.explanation
            }
          />

          {allExplored && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onGoNext}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-5 py-2.5"
              >
                <span>Mission 4: Run First Program!</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MISSION 4 – RUN YOUR FIRST PYTHON PROGRAM (Safe Beginner Online IDE)
============================================================================ */
const STARTER_CODE = 'print("Hello, Explorer!")';

/**
 * Safe restricted beginner parser for print("...") / print('...') statements.
 * Never uses eval() or executes arbitrary JS/Python.
 */
function parseSafePrint(rawCode) {
  const lines = rawCode
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));

  if (lines.length === 0) {
    return {
      ok: false,
      friendlyMsg: 'Your editor is empty! Try typing: print("Hello, Explorer!")',
    };
  }

  const outputs = [];
  for (const line of lines) {
    const doubleMatch = line.match(/^print\(\s*"([^"]*)"\s*\)$/);
    const singleMatch = line.match(/^print\(\s*'([^']*)'\s*\)$/);
    const match = doubleMatch || singleMatch;

    if (!match) {
      return {
        ok: false,
        friendlyMsg:
          'Tip: Keep it simple with print("your message")—make sure both quotation marks " " and brackets ( ) are closed!',
      };
    }
    outputs.push(match[1]);
  }

  return { ok: true, output: outputs.join('\n') };
}

export function Mission4FirstPythonProgram({ isCompleted, onComplete, onByteUpdate, onGoNext }) {
  const [code, setCode] = useState(STARTER_CODE);
  const [output, setOutput] = useState('');
  const [hintMsg, setHintMsg] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    if (isRunning) return;
    setIsRunning(true);
    setHintMsg('');

    setTimeout(() => {
      setIsRunning(false);
      const res = parseSafePrint(code);
      if (res.ok) {
        setOutput(res.output);
        onByteUpdate('cheering', 'Fantastic! You just ran your first Python program!');
        onComplete();
      } else {
        setOutput('');
        setHintMsg(res.friendlyMsg);
        onByteUpdate('curious', res.friendlyMsg);
      }
    }, 350);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-amber-300">
            Mission 4: Run Your First Python Program
          </h3>
          <p className="text-xs text-indigo-100">
            Edit the message inside the quotation marks or pick a quick message, then click <strong>Run</strong>!
          </p>
        </div>
      </div>

      {/* Preset Experiment Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold text-indigo-300">Try a message:</span>
        {M4_EXPERIMENT_MESSAGES.map((msg) => (
          <button
            key={msg}
            type="button"
            onClick={() => {
              setCode(`print("${msg}")`);
              setOutput('');
              setHintMsg('');
            }}
            className="rounded-full bg-[#1B1347] hover:bg-[#271C66] border border-violet-400/35 px-3 py-1 text-xs font-bold text-sky-200 transition-all"
          >
            {msg}
          </button>
        ))}
      </div>

      {/* Realistic Coding Workspace: TOP Run/Clear/Reset | LEFT Editor | RIGHT Output */}
      <div className="rounded-2xl overflow-hidden border-2 border-indigo-400/40 bg-[#080B1A] shadow-xl">
        {/* TOP Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-[#161D3B] px-4 py-2.5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <PythonLogoSvg size={20} />
            <span className="font-mono text-xs text-indigo-200">my_first_program.py</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setCode('');
                setOutput('');
                setHintMsg('');
              }}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-indigo-100 text-xs font-bold px-3 py-1.5"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setCode(STARTER_CODE);
                setOutput('');
                setHintMsg('');
              }}
              className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 text-indigo-100 text-xs font-bold px-3 py-1.5"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleRun}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-[#052E16] font-extrabold text-xs px-5 py-1.5 shadow transition-all active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isRunning ? 'Running...' : 'Run'}</span>
            </button>
          </div>
        </div>

        {/* Split Editor & Output */}
        <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {/* LEFT: Python Code Editor */}
          <div className={`md:col-span-7 p-4 transition-all ${isRunning ? 'bg-amber-400/10' : ''}`}>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-sky-300 mb-2">
              📝 Python Code Editor
            </p>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={4}
              spellCheck={false}
              aria-label="Simulated Python code editor"
              className="w-full rounded-xl bg-[#050814] border border-white/15 p-3 font-mono text-sm text-sky-200 focus:outline-none focus:border-amber-400 resize-none"
            />
          </div>

          {/* RIGHT: Output Screen */}
          <div className="md:col-span-5 terminal-screen p-4 flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300 mb-2">
                🖥️ Output Screen
              </p>
              <div className="rounded-xl bg-[#040711] border border-emerald-400/25 p-3 min-h-[88px] font-mono text-sm whitespace-pre-wrap">
                {output ? (
                  <p className="text-emerald-300 font-extrabold">&gt; {output}</p>
                ) : (
                  <p className="text-slate-400 text-xs">
                    Click the green &quot;Run&quot; button to see your output here!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM: Byte's Friendly Coding Tip */}
        <div className="bg-[#111732] border-t border-white/10 px-4 py-2.5 flex items-center gap-2.5 text-xs text-indigo-100">
          <ByteMascot mood={output ? 'cheering' : 'happy'} size={32} className="shrink-0" />
          <p className="font-semibold">
            💡 <strong className="text-amber-300">Byte&apos;s Tip:</strong> The{' '}
            <code className="font-mono text-emerald-300">print()</code> command tells Python to display a message.
          </p>
        </div>
      </div>

      {hintMsg && <FeedbackBanner type="info" title="Friendly Coding Tip" message={hintMsg} />}

      {isCompleted && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/45 px-4 py-3">
          <p className="text-xs sm:text-sm font-extrabold text-emerald-200">
            🎉 &quot;Fantastic! You just ran your first Python program!&quot;
          </p>
          <button
            type="button"
            onClick={onGoNext}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs px-5 py-2"
          >
            <span>Two Ways &amp; Celebration</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   SPECIAL FEATURE & FINAL CELEBRATION – TWO WAYS + ENGINEER CELEBRATION
============================================================================ */
export function ControlRoomCelebration({ totals, onContinuePractice }) {
  return (
    <div className="space-y-5">
      {/* Two Ways to Enter the Python World */}
      <div className="space-y-3">
        <h3 className="font-display text-lg sm:text-xl font-bold text-amber-300">
          Two Ways to Enter the Python World!
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div className="rounded-2xl bg-[#130B35] border border-violet-400/35 p-4 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#0A0E22] border border-violet-400/40 flex items-center justify-center shrink-0">
              <Laptop className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-amber-300">OPTION 1 – INSTALLED PYTHON</p>
              <p className="text-xs text-indigo-100 mt-0.5">
                Python is installed directly on the computer, allowing us to use its Python environment.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#130B35] border border-sky-400/35 p-4 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-[#0A0E22] border border-sky-400/40 flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6 text-sky-300" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-sky-300">OPTION 2 – ONLINE IDE</p>
              <p className="text-xs text-indigo-100 mt-0.5">
                An Online IDE lets us write and run Python code through a web browser.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Final Mission Celebration Card */}
      <div className="rounded-2xl bg-gradient-to-br from-emerald-500/20 via-[#181042] to-amber-400/15 border border-emerald-400/50 p-5 text-center space-y-4">
        <div className="flex items-center justify-center gap-4">
          <ByteMascot mood="cheering" size={70} className="animate-bounce-soft" />
          <ExplorerBadgeSvg className="w-20 h-20 animate-float-slow" />
        </div>

        <div className="space-y-1">
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/20 border border-amber-400/50 px-3 py-0.5 text-[11px] font-extrabold text-amber-300">
            <Award className="w-3.5 h-3.5" /> CONTROL ROOM COMPLETE!
          </span>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
            YOU DID IT, JUNIOR COMPUTER ENGINEER!
          </h3>
          <p className="text-xs sm:text-sm text-indigo-100 max-w-xl mx-auto">
            You prepared a computer, explored Python installation, discovered an Online IDE and ran your first Python program!
          </p>
        </div>

        {/* Synced Progress Stats (read from central rewardStore) */}
        <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto text-xs">
          <div className="rounded-xl bg-[#110930] border border-white/10 p-2.5">
            <p className="text-[10px] text-emerald-300 font-bold uppercase">Lab Missions</p>
            <p className="text-sm font-extrabold text-white">4 / 4</p>
          </div>
          <div className="rounded-xl bg-[#110930] border border-white/10 p-2.5">
            <p className="text-[10px] text-sky-300 font-bold uppercase">Total XP</p>
            <p className="text-sm font-extrabold text-sky-200">{totals.xp} XP</p>
          </div>
          <div className="rounded-xl bg-[#110930] border border-white/10 p-2.5">
            <p className="text-[10px] text-amber-300 font-bold uppercase">Stars</p>
            <p className="text-sm font-extrabold text-amber-300">{totals.totalStars} / 30 ⭐</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onContinuePractice}
          className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-sm px-6 py-3 shadow-lg shadow-amber-500/25 transition-all active:scale-95"
        >
          <Sparkles className="w-4 h-4" />
          <span>Continue to Practice</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
