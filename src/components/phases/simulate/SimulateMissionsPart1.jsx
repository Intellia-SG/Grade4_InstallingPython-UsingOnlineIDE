import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Globe,
  Download,
  Play,
  Package,
  ShieldCheck,
  ArrowRight,
  Monitor,
} from 'lucide-react';
import { M1_DESKTOP_COMPONENTS } from '../../../data/simulateContent.js';
import { FeedbackBanner } from '../../common/UIPrimitives.jsx';
import { ByteMascot, PythonLogoSvg } from '../../common/ByteMascot.jsx';

/* ============================================================================
   MISSION 1 – PREPARE BYTE'S COMPUTER
============================================================================ */
export function Mission1PreparePC({ isCompleted, onComplete, onByteUpdate, onGoNext }) {
  const [selectedId, setSelectedId] = useState(null);
  const [clickedIds, setClickedIds] = useState(
    isCompleted ? { 'python-pkg': true, browser: true, keyboard: true } : {}
  );

  const selectedItem = M1_DESKTOP_COMPONENTS.find((c) => c.id === selectedId);
  const essentialsReady =
    Boolean(clickedIds['python-pkg']) &&
    Boolean(clickedIds.browser) &&
    Boolean(clickedIds.keyboard);

  const handleClickPart = (item) => {
    setSelectedId(item.id);
    const next = { ...clickedIds, [item.id]: true };
    setClickedIds(next);

    const allEss = Boolean(next['python-pkg']) && Boolean(next.browser) && Boolean(next.keyboard);
    if (allEss) {
      onByteUpdate('cheering', 'Great! We found what we need to get started.');
      onComplete();
    } else {
      onByteUpdate('happy', item.explanation);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-amber-300">
            Mission 1: Prepare Byte&apos;s Computer
          </h3>
          <p className="text-xs text-indigo-100">
            Byte&apos;s computer is ready, but Python is not available yet. Click the computer parts below to explore what we need!
          </p>
        </div>
        <span className="rounded-full bg-[#120A33] border border-sky-400/35 px-3 py-1 text-[11px] font-extrabold text-sky-200">
          Explored {Object.keys(clickedIds).length}/{M1_DESKTOP_COMPONENTS.length}
        </span>
      </div>

      {/* Virtual Desktop Computer Scene */}
      <div className="rounded-2xl bg-[#0B1024] border border-indigo-400/35 p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
          {/* Monitor */}
          <div className="w-full max-w-[260px] flex flex-col items-center">
            <div
              className={`w-full rounded-2xl border-2 p-4 text-center transition-all ${
                essentialsReady
                  ? 'bg-[#0C1D24] border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                  : 'bg-[#080B18] border-amber-400/60'
              }`}
            >
              <Monitor
                className={`w-7 h-7 mx-auto mb-1 ${
                  essentialsReady ? 'text-emerald-400' : 'text-amber-300'
                }`}
              />
              <p className="font-mono text-xs font-extrabold tracking-wide text-white">
                {essentialsReady ? 'PYTHON STATUS: TOOLS FOUND!' : 'PYTHON STATUS: NOT READY'}
              </p>
              <p className="text-[11px] text-indigo-200 mt-1">
                {essentialsReady
                  ? 'Ready for Mission 2: Installation Simulator!'
                  : 'Click Python Package, Browser & Keyboard below'}
              </p>
            </div>
            <div className="w-6 h-3 bg-slate-600" />
            <div className="w-20 h-2 bg-slate-500 rounded-full" />
          </div>

          <ByteMascot mood={essentialsReady ? 'cheering' : 'curious'} size={74} />
        </div>

        {/* 5 Clickable Components Around the Computer */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {M1_DESKTOP_COMPONENTS.map((item) => {
            const active = selectedId === item.id;
            const clicked = Boolean(clickedIds[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleClickPart(item)}
                className={`relative rounded-xl border p-3 text-center transition-all active:scale-95 ${
                  active
                    ? 'bg-sky-500/20 border-sky-400 ring-2 ring-sky-300/50 scale-[1.03]'
                    : clicked
                      ? 'bg-emerald-500/10 border-emerald-400/45'
                      : 'bg-[#15103D] border-white/15 hover:border-amber-400'
                }`}
              >
                <div className="flex justify-center text-2xl mb-1">
                  {item.id === 'python-pkg' ? <PythonLogoSvg size={28} /> : item.emoji}
                </div>
                <p className="text-[11px] font-extrabold text-white leading-tight">{item.label}</p>
                {clicked && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 absolute top-1.5 right-1.5" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedItem && (
        <FeedbackBanner
          type={selectedItem.essential ? 'success' : 'info'}
          title={selectedItem.label}
          message={selectedItem.explanation}
        />
      )}

      {essentialsReady && (
        <div className="flex items-center justify-between gap-3 rounded-2xl bg-emerald-500/15 border border-emerald-400/45 px-4 py-3">
          <p className="text-xs sm:text-sm font-extrabold text-emerald-200">
            🤖 Byte: &quot;Great! We found what we need to get started.&quot;
          </p>
          <button
            type="button"
            onClick={onGoNext}
            className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs px-4 py-2 shrink-0"
          >
            <span>Mission 2</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MISSION 2 – PYTHON INSTALLATION SIMULATOR (4 Interactive Steps)
============================================================================ */
export function Mission2InstallSimulator({ isCompleted, onComplete, onByteUpdate, onGoNext }) {
  // 'step1-visit' -> 'step2-download' -> 'downloading' -> 'step3-install' -> 'installing' -> 'step4-ready'
  const [simStep, setSimStep] = useState(isCompleted ? 'step4-ready' : 'step1-visit');
  const [downloadPct, setDownloadPct] = useState(isCompleted ? 100 : 0);
  const [installPct, setInstallPct] = useState(isCompleted ? 100 : 0);
  const [installMsg, setInstallMsg] = useState(
    isCompleted ? 'PYTHON SUCCESSFULLY INSTALLED IN THIS SIMULATION!' : ''
  );

  // Step 2: 0% -> 25% -> 50% -> 75% -> 100%
  useEffect(() => {
    if (simStep !== 'downloading') return undefined;
    const timer = setInterval(() => {
      setDownloadPct((pct) => {
        const next = pct + 25;
        if (next >= 100) {
          clearInterval(timer);
          setSimStep('step3-install');
          onByteUpdate('happy', 'Package downloaded into the virtual computer! Click Install Python!');
          return 100;
        }
        return next;
      });
    }, 350);
    return () => clearInterval(timer);
  }, [simStep, onByteUpdate]);

  // Step 3: Virtual Install progress
  useEffect(() => {
    if (simStep !== 'installing') return undefined;
    const timer = setInterval(() => {
      setInstallPct((pct) => {
        const next = pct + 25;
        if (next === 25) setInstallMsg('Unpacking virtual Python package...');
        if (next === 50) setInstallMsg('Preparing Python environment...');
        if (next === 75) setInstallMsg('Connecting Python runner...');
        if (next >= 100) {
          clearInterval(timer);
          setInstallMsg('PYTHON SUCCESSFULLY INSTALLED IN THIS SIMULATION!');
          setSimStep('step4-ready');
          onByteUpdate('cheering', 'Wonderful! My computer is ready for Python!');
          onComplete();
          return 100;
        }
        return next;
      });
    }, 380);
    return () => clearInterval(timer);
  }, [simStep, onByteUpdate, onComplete]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-amber-300">
            Mission 2: Python Installation Simulator
          </h3>
          <p className="text-xs text-indigo-100">
            Complete each step yourself—click the buttons to safely simulate installing Python!
          </p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-3 py-1 text-[11px] font-bold text-emerald-200">
          <ShieldCheck className="w-3.5 h-3.5" />
          Safe Virtual Simulation
        </span>
      </div>

      {/* Stepper Indicator (Steps 1–4) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-extrabold">
        {[
          { n: 1, label: 'Visit Website', active: simStep === 'step1-visit', done: simStep !== 'step1-visit' },
          {
            n: 2,
            label: 'Download',
            active: simStep === 'step2-download' || simStep === 'downloading',
            done: ['step3-install', 'installing', 'step4-ready'].includes(simStep),
          },
          {
            n: 3,
            label: 'Install',
            active: simStep === 'step3-install' || simStep === 'installing',
            done: simStep === 'step4-ready',
          },
          { n: 4, label: 'Ready!', active: simStep === 'step4-ready', done: simStep === 'step4-ready' },
        ].map((st) => (
          <div
            key={st.n}
            className={`rounded-xl border py-1.5 px-2 ${
              st.done
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : st.active
                  ? 'bg-amber-400/20 border-amber-400 text-amber-200'
                  : 'bg-[#120A33] border-white/10 text-indigo-300/60'
            }`}
          >
            {st.n}. {st.label}
          </div>
        ))}
      </div>

      {/* Computer Monitor Frame */}
      <div className="rounded-2xl overflow-hidden border-2 border-indigo-400/35 bg-[#0A0E22]">
        {/* Browser Header */}
        <div className="flex items-center justify-between gap-2 bg-[#161D3B] px-3.5 py-2 border-b border-white/10">
          <div className="flex items-center gap-2 font-mono text-xs text-sky-300">
            <Globe className="w-3.5 h-3.5" />
            <span>
              {simStep === 'step1-visit'
                ? 'Desktop: Click Website Icon to Open Browser'
                : 'https://www.python.org/downloads/'}
            </span>
          </div>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-extrabold ${
              simStep === 'step4-ready'
                ? 'bg-emerald-500/25 text-emerald-300'
                : 'bg-amber-400/20 text-amber-300'
            }`}
          >
            {simStep === 'step4-ready' ? 'PYTHON STATUS: READY' : 'PYTHON STATUS: NOT READY'}
          </span>
        </div>

        {/* Interactive Screen Content */}
        <div className="p-5 space-y-4">
          {/* STEP 1: Click website icon */}
          {simStep === 'step1-visit' && (
            <div className="text-center py-4 space-y-3">
              <p className="text-xs sm:text-sm font-bold text-indigo-100">
                Step 1: Click the official Python Website icon to open the browser!
              </p>
              <button
                type="button"
                onClick={() => {
                  setSimStep('step2-download');
                  onByteUpdate('happy', 'We can visit the official Python website to find Python.');
                }}
                className="inline-flex flex-col items-center gap-2 rounded-2xl bg-[#161E45] hover:bg-[#1E2A5E] border-2 border-sky-400/60 px-6 py-4 transition-all active:scale-95"
              >
                <Globe className="w-10 h-10 text-sky-300" />
                <span className="text-xs font-extrabold text-white">Visit python.org</span>
              </button>
            </div>
          )}

          {/* STEP 2: Simplified Python Website + Download 0->25->50->75->100 */}
          {(simStep === 'step2-download' || simStep === 'downloading') && (
            <div className="rounded-2xl bg-gradient-to-b from-[#1E3A5F] to-[#122238] border border-sky-400/35 p-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <PythonLogoSvg size={34} />
                  <div>
                    <p className="font-display text-lg font-bold text-white leading-none">
                      Official Python Website
                    </p>
                    <p className="text-[11px] text-sky-200">Python Installation Package</p>
                  </div>
                </div>

                <button
                  type="button"
                  disabled={simStep === 'downloading'}
                  onClick={() => {
                    setDownloadPct(0);
                    setSimStep('downloading');
                    onByteUpdate('working', 'Downloading the Python package into the virtual lab...');
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-[#1A103D] font-extrabold text-xs sm:text-sm px-5 py-2.5 shadow-lg transition-all active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>{simStep === 'downloading' ? `Downloading ${downloadPct}%...` : 'Download Python'}</span>
                </button>
              </div>

              {simStep === 'downloading' && (
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold text-sky-200">
                    <span>Downloading Python package...</span>
                    <span className="tabular-nums text-amber-300">{downloadPct}%</span>
                  </div>
                  <div className="h-3 rounded-full bg-[#091221] overflow-hidden">
                    <div
                      className="h-full bg-amber-400 transition-all duration-300"
                      style={{ width: `${downloadPct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Virtual Installation Window */}
          {(simStep === 'step3-install' || simStep === 'installing') && (
            <div className="rounded-2xl bg-[#131C3A] border border-violet-400/40 p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Package className="w-6 h-6 text-amber-300" />
                  <div>
                    <p className="text-sm font-extrabold text-white">Virtual Python Installer</p>
                    <p className="text-[11px] text-emerald-300">
                      ✓ Package downloaded (100%) inside virtual computer
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-indigo-200">
                  <span>{installMsg || 'Ready to start virtual installation!'}</span>
                  <span className="tabular-nums text-emerald-300">{installPct}%</span>
                </div>
                <div className="h-3 rounded-full bg-[#080B18] overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${installPct}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={simStep === 'installing'}
                onClick={() => {
                  setInstallPct(0);
                  setSimStep('installing');
                  onByteUpdate('working', 'Installing Python inside the virtual lab...');
                }}
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 text-[#052E16] font-extrabold text-xs sm:text-sm px-6 py-2.5 transition-all active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{simStep === 'installing' ? 'Installing...' : 'Install Python'}</span>
              </button>
            </div>
          )}

          {/* STEP 4: PYTHON READY */}
          {simStep === 'step4-ready' && (
            <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400 p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <ByteMascot mood="cheering" size={60} className="shrink-0" />
                <div>
                  <p className="text-xs sm:text-sm font-extrabold text-emerald-300">
                    PYTHON SUCCESSFULLY INSTALLED IN THIS SIMULATION!
                  </p>
                  <p className="text-xs text-white font-bold mt-0.5">
                    &quot;Wonderful! My computer is ready for Python!&quot; — Byte
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onGoNext}
                className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A103D] font-extrabold text-xs px-5 py-2.5 shrink-0"
              >
                <span>Mission 3: Online IDE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
