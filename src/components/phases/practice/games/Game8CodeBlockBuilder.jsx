import React, { useState } from 'react';
import {
  Play,
  RotateCcw,
  HelpCircle,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { G8_LEVELS } from '../../../../data/carnivalMissions.js';
import { FeedbackBanner } from '../../../common/UIPrimitives.jsx';
import { ByteMascot } from '../../../common/ByteMascot.jsx';

const BLOCK_COLORS = {
  fn: 'bg-sky-500/25 border-sky-400 text-sky-200',
  paren: 'bg-amber-500/25 border-amber-400 text-amber-200',
  str: 'bg-emerald-500/25 border-emerald-400 text-emerald-200',
};

export function Game8CodeBlockBuilder({ onComplete, setByteState }) {
  const [levelIdx, setLevelIdx] = useState(0);
  const [slots, setSlots] = useState([null, null, null, null]); // 4 snap positions
  const [selectedBlockId, setSelectedBlockId] = useState(null);
  const [isAssembled, setIsAssembled] = useState(false);
  const [isExecuting, setIsExecuting] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [completedLevels, setCompletedLevels] = useState({});

  const [usedHint, setUsedHint] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const level = G8_LEVELS[levelIdx];
  const shuffledBlocks = level.shuffledOrder.map((id) =>
    level.blocks.find((b) => b.id === id)
  );
  const placedIds = slots.filter(Boolean).map((b) => b.id);
  const poolBlocks = shuffledBlocks.filter((b) => !placedIds.includes(b.id));

  const placeIntoSlot = (slotIdx, blockId) => {
    const id = blockId || selectedBlockId;
    if (!id || isAssembled) return;
    const block = level.blocks.find((b) => b.id === id);
    if (!block) return;

    const nextSlots = [...slots];
    // If block was already in another slot, remove it from there
    const prevIdx = nextSlots.findIndex((s) => s?.id === block.id);
    if (prevIdx !== -1) nextSlots[prevIdx] = null;

    nextSlots[slotIdx] = block;
    setSlots(nextSlots);
    setSelectedBlockId(null);
    setFeedback(null);

    // Check if all 4 slots filled
    if (nextSlots.every(Boolean)) {
      const assembledStr = nextSlots.map((b) => b.text).join('');
      if (assembledStr === level.expectedCode) {
        setIsAssembled(true);
        setByteState('happy', 'Code assembled! Now click the green Run button to execute it!');
        setFeedback({
          type: 'success',
          title: 'Python Instruction Assembled! ⚡',
          message: 'Press the green Run button to watch the computer execute your instruction!',
        });
      } else {
        setMistakes((m) => m + 1);
        setByteState('oops', 'Almost! Remember: print comes first, then (, then "message", then )!');
        setFeedback({
          type: 'error',
          title: 'Check the block order!',
          message: 'Tap any placed block to move it back, or rearrange so it starts with print and ( .',
        });
      }
    }
  };

  const handleTapPoolBlock = (block) => {
    if (isAssembled) return;
    // If user clicks a block, snap into next empty slot automatically OR select
    const firstEmpty = slots.findIndex((s) => s === null);
    if (firstEmpty !== -1) {
      placeIntoSlot(firstEmpty, block.id);
    } else {
      setSelectedBlockId(block.id);
    }
  };

  const removeSlot = (slotIdx) => {
    if (isAssembled || !slots[slotIdx]) return;
    const next = [...slots];
    next[slotIdx] = null;
    setSlots(next);
    setFeedback(null);
  };

  const handleRunCode = () => {
    if (!isAssembled || isExecuting) return;
    setIsExecuting(true);
    setByteState('working', 'Running your Python instruction...');

    setTimeout(() => {
      setIsExecuting(false);
      setHasRun(true);
      const nextDone = { ...completedLevels, [level.id]: true };
      setCompletedLevels(nextDone);

      if (Object.keys(nextDone).length === G8_LEVELS.length) {
        setByteState('cheering', 'YOU DID IT! You wrote and ran your first Python instructions!');
        setFeedback({
          type: 'success',
          title: 'YOU DID IT! All 3 Coding Levels Complete! 🎉',
          message: 'The print() command displays a message on the screen. Bonus XP and stars earned!',
        });
        onComplete({ usedHint, mistakes });
      } else {
        setByteState('cheering', `Awesome! "${level.expectedOutput}" appeared on screen!`);
        setFeedback({
          type: 'success',
          title: 'Program Executed! ✅',
          message: 'The print() command displays a message on the screen. Ready for the next level!',
        });
      }
    }, 550);
  };

  const switchLevel = (newIdx) => {
    setLevelIdx(newIdx);
    setSlots([null, null, null, null]);
    setSelectedBlockId(null);
    setIsAssembled(false);
    setIsExecuting(false);
    setHasRun(false);
    setShowHint(false);
    setFeedback(null);
    setByteState('curious', `Level ${newIdx + 1}: Snap the code blocks together!`);
  };

  return (
    <div className="space-y-4">
      {/* 3 Progressive Levels Inside Game 8 + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          {G8_LEVELS.map((lvl, idx) => {
            const active = idx === levelIdx;
            const done = Boolean(completedLevels[lvl.id]);
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => switchLevel(idx)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-extrabold border transition-all ${
                  active
                    ? 'bg-violet-600 text-white border-violet-300 shadow'
                    : done
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-[#120A33] border-white/15 text-indigo-200'
                }`}
              >
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                <span>Level {idx + 1}</span>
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
            onClick={() => switchLevel(levelIdx)}
            className="inline-flex items-center gap-1 rounded-full bg-[#24185B] px-3 py-1.5 text-xs font-bold text-indigo-200"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Level</span>
          </button>
        </div>
      </div>

      {/* Phase D Visual Pipeline: Code Blocks -> Instruction -> Run -> Output */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-2xl bg-[#110930] border border-white/10 p-3 text-center text-[11px] font-extrabold">
        <div className={`rounded-xl py-1.5 px-2 ${slots.some(Boolean) ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40' : 'bg-white/5 text-indigo-300'}`}>
          1. 🧱 Code Blocks
        </div>
        <div className={`rounded-xl py-1.5 px-2 ${isAssembled ? 'bg-violet-500/25 text-violet-100 border border-violet-400/50' : 'bg-white/5 text-indigo-300'}`}>
          2. 📝 Python Line
        </div>
        <div className={`rounded-xl py-1.5 px-2 ${isExecuting || hasRun ? 'bg-amber-400/25 text-amber-200 border border-amber-400/50' : 'bg-white/5 text-indigo-300'}`}>
          3. ▶ Run Action
        </div>
        <div className={`rounded-xl py-1.5 px-2 ${hasRun ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50' : 'bg-white/5 text-indigo-300'}`}>
          4. 🖥️ Output Screen
        </div>
      </div>

      {showHint && (
        <FeedbackBanner
          type="info"
          title="Syntax Recipe"
          message={`Slot 1: print  •  Slot 2: (  •  Slot 3: ${level.blocks[2].text}  •  Slot 4: )`}
        />
      )}

      {/* Level Instruction */}
      <div className="rounded-xl bg-[#191145] border border-amber-400/35 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-extrabold text-amber-300">{level.title}</p>
          <p className="text-xs sm:text-sm font-bold text-white">{level.instruction}</p>
        </div>
        <span className="text-[11px] text-indigo-200">Drag blocks into slots or tap to snap!</span>
      </div>

      {/* Shuffled Code Blocks Pool */}
      <div className="rounded-2xl bg-[#110930] border border-white/10 p-3.5">
        <p className="text-[11px] font-bold text-indigo-300 mb-2">Shuffled Code Pieces:</p>
        <div className="flex flex-wrap gap-2.5 min-h-[44px]">
          {poolBlocks.map((block) => (
            <button
              key={block.id}
              type="button"
              draggable={!isAssembled}
              onDragStart={(e) => {
                setSelectedBlockId(block.id);
                e.dataTransfer.setData('text/plain', block.id);
              }}
              onClick={() => handleTapPoolBlock(block)}
              className={`rounded-xl border px-4 py-2 font-mono text-sm font-extrabold cursor-grab active:cursor-grabbing transition-all hover:scale-105 ${BLOCK_COLORS[block.kind]}`}
            >
              {block.text}
            </button>
          ))}
          {poolBlocks.length === 0 && (
            <span className="text-xs text-emerald-300 font-bold">All 4 blocks placed in the editor!</span>
          )}
        </div>
      </div>

      {/* Realistic Beginner Code Editor + Separate Output Panel */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Code Editor Assembly Area */}
        <div className="md:col-span-7 rounded-2xl bg-[#090C1E] border border-indigo-400/35 overflow-hidden">
          <div className="flex items-center justify-between bg-[#151A36] px-3.5 py-2 border-b border-white/10">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-indigo-200">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span>builder_{level.id}.py</span>
            </span>
            <button
              type="button"
              disabled={!isAssembled || isExecuting}
              onClick={handleRunCode}
              className={`inline-flex items-center gap-1.5 rounded-full font-extrabold text-xs px-4 py-1.5 transition-all ${
                isAssembled
                  ? 'bg-emerald-500 hover:bg-emerald-400 text-[#052E16] shadow-lg animate-pulse'
                  : 'bg-white/10 text-slate-400 cursor-not-allowed'
              }`}
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>{isExecuting ? 'Running...' : 'Run'}</span>
            </button>
          </div>

          <div
            className={`p-4 flex flex-wrap items-center gap-2 transition-all ${
              isExecuting ? 'bg-amber-400/15' : ''
            }`}
          >
            <span className="font-mono text-xs text-slate-500 select-none mr-1">1</span>
            {slots.map((slotBlock, idx) => (
              <div
                key={idx}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  placeIntoSlot(idx, e.dataTransfer.getData('text/plain'));
                }}
                onClick={() => (slotBlock ? removeSlot(idx) : selectedBlockId && placeIntoSlot(idx, selectedBlockId))}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (slotBlock) removeSlot(idx);
                    else if (selectedBlockId) placeIntoSlot(idx, selectedBlockId);
                  }
                }}
                title={slotBlock && !isAssembled ? 'Click to return block' : `Slot ${idx + 1}`}
                className={`min-w-[44px] h-10 rounded-xl border-2 px-3 flex items-center justify-center font-mono text-sm font-extrabold transition-all ${
                  slotBlock
                    ? `${BLOCK_COLORS[slotBlock.kind]} border-solid cursor-pointer`
                    : 'border-dashed border-violet-400/50 bg-[#111530] text-slate-500 text-xs'
                }`}
              >
                {slotBlock ? slotBlock.text : idx + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Separate Output Window */}
        <div className="md:col-span-5 terminal-screen rounded-2xl overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between bg-emerald-500/15 px-3.5 py-2 border-b border-emerald-400/20">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
                🖥️ OUTPUT WINDOW
              </span>
              <span className="text-[11px] font-bold text-emerald-200/80">
                {hasRun ? 'Executed!' : isAssembled ? 'Ready to Run' : 'Waiting'}
              </span>
            </div>
            <div className="p-4 font-mono text-sm min-h-[76px]">
              {hasRun ? (
                <p className="text-emerald-300 font-bold">&gt; {level.expectedOutput}</p>
              ) : (
                <p className="text-slate-400 text-xs">
                  {isAssembled
                    ? 'Code ready! Press the green Run button!'
                    : 'Build the Python command on the left first.'}
                </p>
              )}
            </div>
          </div>

          {hasRun && (
            <div className="m-2.5 flex items-center gap-2 rounded-xl bg-white text-[#1A103D] p-2.5">
              <ByteMascot mood="cheering" size={34} className="shrink-0" />
              <p className="text-xs font-extrabold leading-tight">
                &quot;{level.expectedOutput}&quot; — print() displays a message on screen!
              </p>
            </div>
          )}
        </div>
      </div>

      {hasRun && levelIdx < G8_LEVELS.length - 1 && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => switchLevel(levelIdx + 1)}
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs sm:text-sm px-5 py-2.5 shadow-lg"
          >
            <Sparkles className="w-4 h-4" />
            <span>Next Level ({levelIdx + 2}/3)</span>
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
