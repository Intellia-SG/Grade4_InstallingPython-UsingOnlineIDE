import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Wand2,
} from 'lucide-react';
import { CONTROL_ROOM_INTRO, SIMULATE_MISSIONS } from '../../data/simulateContent.js';
import { StageCard, VoiceButton } from '../common/UIPrimitives.jsx';
import { SimulateIcon } from '../common/PhaseIcons.jsx';
import { ByteMascot } from '../common/ByteMascot.jsx';
import {
  Mission1PreparePC,
  Mission2InstallSimulator,
} from './simulate/SimulateMissionsPart1.jsx';
import {
  Mission3OnlineIDEExplorer,
  Mission4FirstPythonProgram,
  ControlRoomCelebration,
} from './simulate/SimulateMissionsPart2.jsx';
import { getScoreTotals, loadRewardState } from '../../utils/rewardStore.js';
import { narrate, preloadNarration, stopNarration } from '../../utils/audio.js';
import { simulateStepNarration } from '../../utils/narration.js';

export function SimulateView({ onCompletePhase }) {
  const [activeMission, setActiveMission] = useState('m1'); // 'm1' | 'm2' | 'm3' | 'm4' | 'celebrate'
  const [completed, setCompleted] = useState({
    m1: false,
    m2: false,
    m3: false,
    m4: false,
  });
  const [byteMood, setByteMood] = useState('happy');
  const [byteMessage, setByteMessage] = useState(CONTROL_ROOM_INTRO);

  useEffect(() => {
    preloadNarration(simulateStepNarration(activeMission));
  }, [activeMission]);

  const rewardTotals = getScoreTotals(loadRewardState());
  const completedCount = Object.values(completed).filter(Boolean).length;
  const allMissionsDone = completedCount === 4;

  const markComplete = (id) => {
    setCompleted((prev) => ({ ...prev, [id]: true }));
  };

  const selectMission = (id) => {
    stopNarration();
    setActiveMission(id);
  };

  return (
    <StageCard accentColor="blue">
      {/* Header matching existing Intellia360 Simulate shell */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center shrink-0">
            <SimulateIcon className="w-5 h-5" />
          </span>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-widest text-blue-300">
              PHASE 3 — SIMULATE • BYTE&apos;S PYTHON CONTROL ROOM
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Become a Junior Computer Engineer!
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-[#120A33] border border-sky-400/35 px-3 py-1 text-xs font-extrabold text-sky-200 tabular-nums">
            Missions {completedCount}/4
          </span>
          <VoiceButton
            variant="subtle"
            label="Voice"
            onClick={() => narrate(simulateStepNarration(activeMission))}
          />
        </div>
      </div>

      {/* Byte Control Room Assistant Banner */}
      <div className="flex items-center gap-3 rounded-2xl bg-[#1C144A]/90 border border-sky-400/30 p-3.5 mb-5">
        <ByteMascot
          mood={allMissionsDone ? 'cheering' : byteMood}
          size={50}
          className="shrink-0"
        />
        <p className="text-xs sm:text-sm font-semibold text-indigo-100 leading-snug">
          {byteMessage}
        </p>
      </div>

      {/* Main Split: Left Missions Sidebar + Right Control Room Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Missions Sidebar */}
        <div className="lg:col-span-4 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            {SIMULATE_MISSIONS.map((m, idx) => {
              const isCurrent = activeMission === m.id;
              const isDone = completed[m.id];
              const isUnlocked =
                idx === 0 ||
                completed[SIMULATE_MISSIONS[idx - 1].id] ||
                completed[m.id];

              return (
                <button
                  key={m.id}
                  type="button"
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && selectMission(m.id)}
                  className={`w-full text-left rounded-2xl border p-3.5 flex items-center justify-between gap-3 transition-all ${
                    isCurrent
                      ? 'bg-sky-500/20 border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.2)]'
                      : isDone
                        ? 'bg-[#1D144B]/80 border-emerald-400/40 hover:bg-[#261B60]'
                        : isUnlocked
                          ? 'bg-[#181040]/80 border-white/15 hover:bg-[#211655]'
                          : 'bg-[#130C33]/60 border-white/5 opacity-55 cursor-not-allowed'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-[#271B63] border border-white/15 flex items-center justify-center text-lg shrink-0">
                      {m.badge}
                    </span>
                    <div>
                      <p className="text-xs sm:text-sm font-extrabold text-white">{m.title}</p>
                      <p className="text-[11px] text-indigo-200/80">{m.sub}</p>
                    </div>
                  </div>
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : !isUnlocked ? (
                    <Lock className="w-4 h-4 text-indigo-300/60 shrink-0" />
                  ) : null}
                </button>
              );
            })}

            {allMissionsDone && (
              <button
                type="button"
                onClick={() => selectMission('celebrate')}
                className={`w-full text-left rounded-2xl border p-3.5 flex items-center justify-between gap-3 transition-all ${
                  activeMission === 'celebrate'
                    ? 'bg-amber-400/20 border-amber-400'
                    : 'bg-[#181040] border-amber-400/45 hover:bg-[#221759]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center text-lg">
                    🏆
                  </span>
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-amber-300">
                      Two Ways &amp; Celebration
                    </p>
                    <p className="text-[11px] text-indigo-200">Engineer summary</p>
                  </div>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              </button>
            )}

            <div className="rounded-2xl bg-[#120A33] border border-violet-400/20 p-3 flex items-start gap-2.5 text-xs text-indigo-200/90">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <p>
                <strong className="text-emerald-300">Safe Virtual Lab:</strong> Everything runs safely inside this learning simulation.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={!allMissionsDone}
            onClick={onCompletePhase}
            className={`w-full rounded-full py-3 px-4 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              allMissionsDone
                ? 'bg-amber-400 hover:bg-amber-300 text-[#1A103D] shadow-lg shadow-amber-500/25 active:scale-95'
                : 'bg-amber-500/20 border border-amber-400/30 text-amber-200/70 cursor-not-allowed'
            }`}
          >
            {allMissionsDone ? (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Continue to Practice</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <Lock className="w-4 h-4" />
                <span>Complete All 4 Missions to Unlock</span>
              </>
            )}
          </button>
        </div>

        {/* Right Interactive Control Room Stage */}
        <div className="lg:col-span-8 sub-panel rounded-2xl p-4 sm:p-5">
          {activeMission === 'm1' && (
            <Mission1PreparePC
              isCompleted={completed.m1}
              onComplete={() => markComplete('m1')}
              onByteUpdate={(mood, msg) => {
                setByteMood(mood);
                setByteMessage(msg);
              }}
              onGoNext={() => selectMission('m2')}
            />
          )}

          {activeMission === 'm2' && (
            <Mission2InstallSimulator
              isCompleted={completed.m2}
              onComplete={() => markComplete('m2')}
              onByteUpdate={(mood, msg) => {
                setByteMood(mood);
                setByteMessage(msg);
              }}
              onGoNext={() => selectMission('m3')}
            />
          )}

          {activeMission === 'm3' && (
            <Mission3OnlineIDEExplorer
              isCompleted={completed.m3}
              onComplete={() => markComplete('m3')}
              onByteUpdate={(mood, msg) => {
                setByteMood(mood);
                setByteMessage(msg);
              }}
              onGoNext={() => selectMission('m4')}
            />
          )}

          {activeMission === 'm4' && (
            <Mission4FirstPythonProgram
              isCompleted={completed.m4}
              onComplete={() => markComplete('m4')}
              onByteUpdate={(mood, msg) => {
                setByteMood(mood);
                setByteMessage(msg);
              }}
              onGoNext={() => selectMission('celebrate')}
            />
          )}

          {activeMission === 'celebrate' && (
            <ControlRoomCelebration
              totals={rewardTotals}
              onContinuePractice={onCompletePhase}
            />
          )}
        </div>
      </div>
    </StageCard>
  );
}
