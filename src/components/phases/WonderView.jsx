import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Monitor,
  Globe,
  Music,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { WONDER_INTRO, WONDER_MYSTERY_OBJECTS } from '../../data/wonderContent.js';
import { StageCard } from '../common/UIPrimitives.jsx';
import { WonderIcon } from '../common/PhaseIcons.jsx';
import { ByteMascot, PythonLogoSvg } from '../common/ByteMascot.jsx';
import {
  getMuted,
  narrate,
  preloadNarration,
  stopNarration,
  subscribeMuted,
  toggleMuted,
} from '../../utils/audio.js';
import { wonderNarration } from '../../utils/narration.js';

const WONDER_STORAGE_KEY = 'intellia360_g4_wonder_mystery_v2';

function MysteryComputerIllustration({ selectedObj, exploredIds }) {
  const bothReady = exploredIds.installer && exploredIds['online-ide'];

  return (
    <div className="rounded-2xl bg-[#110930] border border-violet-400/30 p-4 flex flex-col items-center justify-center space-y-3">
      {/* Custom SVG Computer Scene */}
      <svg
        viewBox="0 0 320 190"
        fill="none"
        className="w-full max-w-[300px]"
        aria-label="Byte's Mystery Computer"
      >
        {/* Desk */}
        <rect x="20" y="158" width="280" height="12" rx="6" fill="#2A1D66" />
        {/* Monitor Stand */}
        <rect x="148" y="128" width="24" height="22" rx="3" fill="#475569" />
        <rect x="122" y="148" width="76" height="10" rx="5" fill="#64748B" />
        {/* Monitor Frame */}
        <rect
          x="52"
          y="18"
          width="216"
          height="114"
          rx="14"
          fill="#1E293B"
          stroke={bothReady ? '#34D399' : '#7C3AED'}
          strokeWidth="3"
        />
        <rect x="64" y="30" width="192" height="90" rx="8" fill="#090D1F" />

        {/* Screen State based on selected object */}
        {!selectedObj && (
          <>
            <circle cx="160" cy="64" r="18" fill="#1E1B4B" stroke="#FACC15" strokeWidth="2" strokeDasharray="4 3" />
            <text x="160" y="71" textAnchor="middle" fill="#FACC15" fontSize="20" fontWeight="bold">
              ?
            </text>
            <text x="160" y="102" textAnchor="middle" fill="#C4B5FD" fontSize="11" fontFamily="monospace">
              Python not ready yet...
            </text>
          </>
        )}

        {selectedObj?.id === 'installer' && (
          <>
            <g transform="translate(139, 39)">
              <PythonLogoSvg size={42} />
            </g>
            <text x="160" y="96" textAnchor="middle" fill="#34D399" fontSize="11" fontWeight="bold">
              Python Installed!
            </text>
            <text x="160" y="110" textAnchor="middle" fill="#A7F3D0" fontSize="9.5">
              Ready to run Python programs
            </text>
          </>
        )}

        {selectedObj?.id === 'online-ide' && (
          <>
            <rect x="76" y="38" width="168" height="74" rx="6" fill="#131B3A" stroke="#38BDF8" strokeWidth="1.5" />
            <rect x="76" y="38" width="168" height="14" rx="6" fill="#1E293B" />
            <circle cx="85" cy="45" r="2.5" fill="#FB7185" />
            <circle cx="93" cy="45" r="2.5" fill="#FACC15" />
            <circle cx="101" cy="45" r="2.5" fill="#34D399" />
            <text x="118" y="74" textAnchor="middle" fill="#38BDF8" fontSize="9.5" fontFamily="monospace">
              print(&quot;Hi!&quot;)
            </text>
            <rect x="162" y="58" width="72" height="44" rx="4" fill="#064E3B" />
            <text x="198" y="83" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="monospace">
              &gt; Hi!
            </text>
          </>
        )}

        {selectedObj?.id === 'music' && (
          <>
            <text x="160" y="68" textAnchor="middle" fill="#FACC15" fontSize="24">
              ♪ ♫
            </text>
            <text x="160" y="96" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontWeight="bold">
              Plays songs, not Python!
            </text>
          </>
        )}
      </svg>

      <div className="text-center">
        <p className="text-xs font-extrabold text-sky-300">
          {selectedObj ? selectedObj.screenTitle : 'Tap an object to test it on Byte’s computer!'}
        </p>
        {selectedObj && (
          <p className="text-[11px] text-indigo-200 mt-0.5">{selectedObj.screenNote}</p>
        )}
      </div>
    </div>
  );
}

export function WonderView({ onCompletePhase }) {
  const [selectedObj, setSelectedObj] = useState(null);
  const [exploredIds, setExploredIds] = useState({});
  const [isMuted, setIsMuted] = useState(getMuted());

  useEffect(() => {
    return subscribeMuted(setIsMuted);
  }, []);

  useEffect(() => {
    const segments = wonderNarration();
    preloadNarration(segments);
    // Slight zero-tick deferral skips React StrictMode's synthetic first mount cleanly
    const timer = setTimeout(() => {
      narrate(segments);
    }, 0);

    return () => {
      clearTimeout(timer);
      stopNarration();
    };
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(WONDER_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setExploredIds(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(WONDER_STORAGE_KEY, JSON.stringify(exploredIds));
    } catch {
      // Ignore storage errors
    }
  }, [exploredIds]);

  const discoveredBothWays = Boolean(exploredIds.installer && exploredIds['online-ide']);

  const handleSelectObject = (obj) => {
    setSelectedObj(obj);
    setExploredIds((prev) => ({ ...prev, [obj.id]: true }));
  };

  return (
    <StageCard accentColor="cyan">
      {/* Phase Header */}
      <div className="ref-phase-header flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#00e5ff]/15 border border-[#00e5ff]/35 flex items-center justify-center shrink-0">
            <WonderIcon className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-[#00e5ff]">
              PHASE 1 — WONDER
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {WONDER_INTRO.title}
            </h2>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd54f]/15 border border-[#ffd54f]/40 px-3.5 py-1 text-xs font-extrabold text-[#ffd54f]">
          <PythonLogoSvg size={16} />
          <span>{discoveredBothWays ? '2 Ways Discovered!' : '1 Little Mystery'}</span>
        </span>
      </div>

      {/* Refined Byte Introduction Card */}
      <div className="flex items-start sm:items-center justify-between gap-3 rounded-2xl bg-[#121038]/85 border border-white/15 p-4 mb-5">
        <div className="flex items-start sm:items-center gap-3.5">
          <ByteMascot
            mood={discoveredBothWays ? 'cheering' : selectedObj?.byteMood || 'curious'}
            size={58}
            className="shrink-0"
          />
          <div className="space-y-1">
            <p className="text-xs font-extrabold text-[#ffd54f]">{WONDER_INTRO.greeting}</p>
            <p className="text-xs sm:text-sm text-white/95 font-semibold leading-relaxed">
              {WONDER_INTRO.introParagraph}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => toggleMuted()}
          title={isMuted ? 'Unmute Voice' : 'Mute Voice'}
          aria-label={isMuted ? 'Unmute Voice' : 'Mute Voice'}
          aria-pressed={isMuted}
          className={`w-10 h-10 rounded-full border-[1.5px] flex items-center justify-center shrink-0 transition-all hover:scale-110 active:scale-95 ${
            isMuted
              ? 'bg-[#451428]/85 border-rose-400/50 text-rose-200 hover:border-rose-300'
              : 'bg-[#121038]/90 border-[#ffc107]/50 text-[#ffd54f] hover:border-[#ffd54f] hover:shadow-[0_0_16px_rgba(255,213,79,0.4)]'
          }`}
        >
          {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>

      {/* ONE MYSTERY SECTION */}
      <div className="sub-panel rounded-2xl p-4 sm:p-5 space-y-4">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-wider text-sky-300">
            🔍 Byte&apos;s Mystery Computer
          </p>
          <p className="text-sm sm:text-base font-bold text-white mt-0.5">
            {WONDER_INTRO.mysteryPrompt}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Left: Clean Computer Illustration */}
          <div className="lg:col-span-5">
            <MysteryComputerIllustration selectedObj={selectedObj} exploredIds={exploredIds} />
          </div>

          {/* Right: Three Selectable Objects + Short Explanation */}
          <div className="lg:col-span-7 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {WONDER_MYSTERY_OBJECTS.map((obj) => {
                const isSelected = selectedObj?.id === obj.id;
                const explored = Boolean(exploredIds[obj.id]);
                return (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => handleSelectObject(obj)}
                    className={`relative rounded-2xl border p-3.5 text-center transition-all active:scale-95 ${
                      isSelected && obj.isRelevant
                        ? 'bg-emerald-500/20 border-emerald-400 shadow-md'
                        : isSelected
                          ? 'bg-rose-500/15 border-rose-400'
                          : explored
                            ? 'bg-[#191246] border-sky-400/45'
                            : 'bg-[#120A33] border-white/15 hover:border-amber-400'
                    }`}
                  >
                    <div className="flex justify-center mb-1.5">
                      {obj.id === 'installer' && <PythonLogoSvg size={30} />}
                      {obj.id === 'online-ide' && <Globe className="w-7 h-7 text-sky-300" />}
                      {obj.id === 'music' && <Music className="w-7 h-7 text-amber-300" />}
                    </div>
                    <p className="text-xs font-extrabold text-white leading-snug">{obj.label}</p>
                    {explored && (
                      <CheckCircle2
                        className={`w-4 h-4 absolute top-2 right-2 ${
                          obj.isRelevant ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Short Explanation for Selected Object */}
            {selectedObj ? (
              <div
                className={`rounded-2xl border p-3.5 text-xs sm:text-sm font-semibold ${
                  selectedObj.isRelevant
                    ? 'bg-emerald-500/15 border-emerald-400/45 text-emerald-100'
                    : 'bg-rose-500/15 border-rose-400/45 text-rose-100'
                }`}
              >
                <span className="font-extrabold block mb-0.5">{selectedObj.label}</span>
                {selectedObj.explanation}
              </div>
            ) : (
              <div className="rounded-2xl bg-[#110930] border border-white/10 p-3.5 text-xs text-indigo-200 flex items-center gap-2">
                <Monitor className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Click each of the three objects above to see what Byte needs!</span>
              </div>
            )}

            {/* Byte's Simple Summary Explanation after exploring both relevant objects */}
            {discoveredBothWays && (
              <div className="rounded-2xl bg-white text-[#1A103D] p-3.5 flex items-center gap-3 shadow-lg">
                <ByteMascot mood="cheering" size={44} className="shrink-0" />
                <p className="text-xs sm:text-sm font-extrabold leading-snug">
                  {WONDER_INTRO.summaryDiscovery}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Completion Banner & Button */}
      <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl bg-[#121038]/85 border border-white/15 p-4">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#00e676]">
          <Sparkles className="w-4 h-4 text-[#ffd54f] shrink-0" />
          <span>
            {discoveredBothWays
              ? WONDER_INTRO.completionMessage
              : 'Explore the Python Installation Package and Online IDE above to solve the mystery!'}
          </span>
        </div>

        <button
          type="button"
          onClick={onCompletePhase}
          className="ref-btn-primary inline-flex items-center justify-center gap-2 rounded-full font-extrabold text-xs sm:text-sm px-6 py-2.5 shrink-0 active:scale-95"
        >
          <span>Let&apos;s Discover the Story</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </StageCard>
  );
}
