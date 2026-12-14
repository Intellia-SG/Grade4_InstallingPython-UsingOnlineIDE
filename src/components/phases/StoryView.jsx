import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { STORY_META, STORY_SCENES } from '../../data/storyContent.js';
import { StageCard, VoiceButton } from '../common/UIPrimitives.jsx';
import { StoryIcon } from '../common/PhaseIcons.jsx';
import { ByteMascot } from '../common/ByteMascot.jsx';
import {
  Scene1Illustration,
  Scene2Illustration,
  Scene3Illustration,
  Scene4Illustration,
  Scene5Illustration,
} from './story/StorySceneIllustrations.jsx';
import { narrate, preloadNarration, stopNarration } from '../../utils/audio.js';
import { storySlideNarration } from '../../utils/narration.js';

export function StoryView({ onCompletePhase }) {
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    preloadNarration(storySlideNarration(sceneIdx));
    if (sceneIdx + 1 < STORY_SCENES.length) {
      preloadNarration(storySlideNarration(sceneIdx + 1));
    }
  }, [sceneIdx]);

  const scene = STORY_SCENES[sceneIdx];
  const progressPercent = ((sceneIdx + 1) / STORY_SCENES.length) * 100;

  const goScene = (idx) => {
    stopNarration();
    setSceneIdx(idx);
  };

  const handleNext = () => {
    if (sceneIdx < STORY_SCENES.length - 1) {
      goScene(sceneIdx + 1);
    } else {
      onCompletePhase();
    }
  };

  const handlePrevious = () => {
    if (sceneIdx > 0) {
      goScene(sceneIdx - 1);
    }
  };

  const renderIllustration = () => {
    switch (scene.key) {
      case 'dream':
        return <Scene1Illustration />;
      case 'install':
        return <Scene2Illustration />;
      case 'online-ide':
        return <Scene3Illustration />;
      case 'first-program':
        return <Scene4Illustration />;
      case 'two-ways':
        return <Scene5Illustration />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      <StageCard accentColor="cyan">
        {/* Story Header + Voice + Replay */}
        <div className="ref-phase-header flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-[#00e5ff]/15 border border-[#00e5ff]/35 flex items-center justify-center shrink-0">
              <StoryIcon className="w-5 h-5" />
            </span>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-[#00e5ff]">
                PHASE 2 — STORY
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {STORY_META.title}
              </h2>
              <p className="text-xs text-white/75 font-semibold">{STORY_META.subtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goScene(0)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/25 px-3.5 py-1.5 text-xs font-bold text-white transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Start Over</span>
            </button>
            <VoiceButton
              variant="subtle"
              label="Story Voice"
              onClick={() => narrate(storySlideNarration(sceneIdx))}
            />
          </div>
        </div>

        {/* Scene Progress Indicator: Scene X of 5 */}
        <div className="space-y-2.5 mb-5">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 rounded-full bg-[#110A2E] overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-sky-400 rounded-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-extrabold text-indigo-200 tabular-nums">
              Scene {sceneIdx + 1} of {STORY_SCENES.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {STORY_SCENES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goScene(idx)}
                className={`rounded-full px-3 py-1 text-[11px] font-extrabold border transition-all ${
                  idx === sceneIdx
                    ? 'bg-amber-400 text-[#1A103D] border-amber-200'
                    : idx < sceneIdx
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                      : 'bg-[#120A33] border-white/15 text-indigo-200 hover:border-amber-400/50'
                }`}
              >
                {s.short}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Storytelling Layout: Animated 2D Scene + Short Narrative + Byte Speech Bubble */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-6">{renderIllustration()}</div>

          <div className="lg:col-span-6 space-y-4">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#ffd54f] leading-tight">
              {scene.title}
            </h3>

            <p className="text-sm sm:text-base text-white/95 leading-relaxed font-semibold">
              {scene.storyText}
            </p>

            {/* Concise Concept Callout */}
            <div className="rounded-2xl bg-[#0e0b2c]/85 border border-[#00e5ff]/35 px-4 py-3 text-xs sm:text-sm font-bold text-[#00e5ff]">
              💡 {scene.conceptNote}
            </div>

            {/* Byte Speech Bubble Card */}
            <div className="flex items-center gap-3 rounded-2xl bg-[#121038]/90 border border-white/20 text-white px-4 py-3 shadow-lg">
              <ByteMascot mood={scene.byteMood} size={44} className="shrink-0" />
              <p className="text-xs sm:text-sm font-extrabold leading-snug text-white/95">
                &quot;{scene.dialogue}&quot;
              </p>
            </div>
          </div>
        </div>
      </StageCard>

      {/* Bottom Back / Dots / Next Scene Bar */}
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2 px-1 sm:px-2">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={sceneIdx === 0}
          className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold border transition-all ${
            sceneIdx === 0
              ? 'opacity-45 cursor-not-allowed bg-white/[0.05] border-white/15 text-white/60'
              : 'bg-white/[0.08] hover:bg-white/[0.16] border-white/25 text-white'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Previous Scene</span>
        </button>

        {/* Dot pagination */}
        <div className="flex items-center gap-2">
          {STORY_SCENES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to scene ${idx + 1}`}
              onClick={() => goScene(idx)}
              className={`h-2.5 rounded-full transition-all ${
                idx === sceneIdx
                  ? 'w-6 bg-[#00e5ff] shadow-[0_0_10px_rgba(0,229,255,0.8)]'
                  : idx < sceneIdx
                    ? 'w-2.5 bg-[#4caf50]'
                    : 'w-2.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={handleNext}
          className="ref-btn-primary inline-flex items-center gap-1.5 rounded-full font-extrabold text-xs sm:text-sm px-6 py-2.5 active:scale-95"
        >
          <span>
            {sceneIdx === STORY_SCENES.length - 1 ? 'Continue to Simulate' : 'Next Scene'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
