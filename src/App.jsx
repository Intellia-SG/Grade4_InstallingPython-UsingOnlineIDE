import React, { useEffect, useState } from 'react';
import { PHASES } from './data/moduleContent.js';
import { HeaderNav } from './components/common/HeaderNav.jsx';
import { IntroView } from './components/phases/IntroView.jsx';
import { WonderView } from './components/phases/WonderView.jsx';
import { StoryView } from './components/phases/StoryView.jsx';
import { SimulateView } from './components/phases/SimulateView.jsx';
import { PracticeView } from './components/phases/PracticeView.jsx';
import { ReflectView } from './components/phases/ReflectView.jsx';
import { PythonLabModal } from './components/playground/PythonLabModal.jsx';
import { getMuted, stopNarration, subscribeMuted, toggleMuted } from './utils/audio.js';
import { playClickSfx, playPhaseCompleteSfx } from './utils/sfx.js';

const STORAGE_KEY = 'intellia360_g4_python_install_ide_v1';

const BG_TOKENS = [
  { text: 'print()', top: '14%', left: '5%', delay: '0s' },
  { text: 'input()', top: '38%', left: '7%', delay: '1.2s' },
  { text: '"Hello, Explorer!"', top: '20%', right: '6%', delay: '0.6s' },
  { text: '()', top: '52%', right: '8%', delay: '1.8s' },
  { text: '>>>', top: '76%', left: '9%', delay: '0.9s' },
  { text: 'Online IDE', top: '78%', right: '7%', delay: '2.1s' },
];

export default function App() {
  const [activeView, setActiveView] = useState('intro'); // 'intro' | 'wonder' | 'story' | 'simulate' | 'practice' | 'reflect'
  const [unlockedPhaseIndex, setUnlockedPhaseIndex] = useState(0);
  const [completedPhases, setCompletedPhases] = useState([]);
  const [isMuted, setIsMuted] = useState(getMuted());
  const [isLabOpen, setIsLabOpen] = useState(false);

  // Restore saved learner progress & sync mute state across header and phases
  useEffect(() => {
    const unsubscribeMute = subscribeMuted(setIsMuted);
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.unlockedPhaseIndex === 'number') {
          setUnlockedPhaseIndex(parsed.unlockedPhaseIndex);
        }
        if (Array.isArray(parsed.completedPhases)) {
          setCompletedPhases(parsed.completedPhases);
        }
      }
    } catch {
      // Ignore storage errors
    }
    return unsubscribeMute;
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ unlockedPhaseIndex, completedPhases })
      );
    } catch {
      // Ignore storage errors
    }
  }, [unlockedPhaseIndex, completedPhases]);

  // Global tactile "tug" button click SFX across all interactive buttons
  useEffect(() => {
    const handleGlobalClick = (e) => {
      const targetBtn = e.target?.closest?.('button, [role="button"]');
      if (!targetBtn || targetBtn.disabled || targetBtn.getAttribute('aria-disabled') === 'true') {
        return;
      }
      playClickSfx();
    };
    document.addEventListener('click', handleGlobalClick, true);
    return () => document.removeEventListener('click', handleGlobalClick, true);
  }, []);

  const navigateTo = (viewId) => {
    stopNarration();
    setActiveView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndAdvance = (phaseId) => {
    playPhaseCompleteSfx();
    setCompletedPhases((prev) => (prev.includes(phaseId) ? prev : [...prev, phaseId]));
    const idx = PHASES.findIndex((p) => p.id === phaseId);
    if (idx !== -1 && idx + 1 < PHASES.length) {
      setUnlockedPhaseIndex((u) => Math.max(u, idx + 1));
      navigateTo(PHASES[idx + 1].id);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = toggleMuted();
    setIsMuted(nextMuted);
  };

  const handleResetProgress = () => {
    stopNarration();
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('intellia360_g4_wonder_mystery_v2');
      localStorage.removeItem('intellia360_g4_story_chapters_v1');
      localStorage.removeItem('intellia360_g4_carnival_progress_v1');
    } catch {
      // Ignore storage errors
    }
    setUnlockedPhaseIndex(0);
    setCompletedPhases([]);
  };

  return (
    <div className="cosmos-bg min-h-screen relative overflow-x-hidden flex flex-col">
      {/* Subtle floating code symbols matching reference */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0" aria-hidden="true">
        {BG_TOKENS.map((tok, idx) => (
          <span
            key={tok.text}
            style={{
              top: tok.top,
              left: tok.left,
              right: tok.right,
              animationDuration: `${22 + (idx % 4) * 5}s`,
              animationDelay: tok.delay,
            }}
            className="float-token absolute font-display font-bold text-2xl sm:text-4xl text-white/[0.05]"
          >
            {tok.text}
          </span>
        ))}
      </div>

      {/* Top Floating Header */}
      <div className="relative z-10">
        <HeaderNav
          activeView={activeView}
          unlockedPhaseIndex={unlockedPhaseIndex}
          completedPhases={completedPhases}
          onSelectHome={() => navigateTo('intro')}
          onSelectPhase={(id) => navigateTo(id)}
          onOpenLab={() => {
            stopNarration();
            setIsLabOpen(true);
          }}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      </div>

      {/* Main Content Stage */}
      <main className="relative z-10 flex-1 flex flex-col justify-center px-3 sm:px-6 py-4 sm:py-6">
        {activeView === 'intro' && (
          <IntroView
            completedPhases={completedPhases}
            unlockedPhaseIndex={unlockedPhaseIndex}
            onSelectPhase={(id) => navigateTo(id)}
            onStartAdventure={() => navigateTo('wonder')}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeView === 'wonder' && (
          <WonderView onCompletePhase={() => completeAndAdvance('wonder')} />
        )}

        {activeView === 'story' && (
          <StoryView onCompletePhase={() => completeAndAdvance('story')} />
        )}

        {activeView === 'simulate' && (
          <SimulateView onCompletePhase={() => completeAndAdvance('simulate')} />
        )}

        {activeView === 'practice' && (
          <PracticeView onCompletePhase={() => completeAndAdvance('practice')} />
        )}

        {activeView === 'reflect' && (
          <ReflectView
            onOpenLab={() => {
              stopNarration();
              setIsLabOpen(true);
            }}
            onBadgeEarned={() => {
              playPhaseCompleteSfx();
              setCompletedPhases((prev) =>
                prev.includes('reflect') ? prev : [...prev, 'reflect']
              );
            }}
          />
        )}
      </main>

      {/* Real Python Playground Modal */}
      <PythonLabModal isOpen={isLabOpen} onClose={() => setIsLabOpen(false)} />
    </div>
  );
}
