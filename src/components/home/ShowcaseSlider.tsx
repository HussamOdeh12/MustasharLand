'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import {
  getContent,
  projectsAndAchievements,
  type Locale,
} from '@/src/content';
import { getSwipeDelta, SHOWCASE_SLIDES, stepCyclicIndex } from '@/src/lib/home';
import { formatLatinNumber } from '@/src/lib/i18n';
import { usePrefersReducedMotion } from '@/src/hooks/useReducedMotion';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';

const AUTO_ADVANCE_MS = 6000;

export const ShowcaseSlider = React.memo(function ShowcaseSlider({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const sliderCopy = content.pages.home.slider;
  const reducedMotion = usePrefersReducedMotion();
  const isRtl = locale === 'ar';

  const slides = SHOWCASE_SLIDES.map((cfg) => ({
    ...cfg,
    project: projectsAndAchievements[cfg.projectIndex],
  }));

  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const isAutoPlaying = !reducedMotion && !userPaused && !isHoveredOrFocused;

  const go = useCallback(
    (delta: number) => {
      setActive((prev) => stepCyclicIndex(prev, delta, slides.length));
    },
    [slides.length],
  );

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = window.setTimeout(() => {
      setActive((prev) => stepCyclicIndex(prev, 1, slides.length));
    }, AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, isAutoPlaying, slides.length]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(isRtl ? -1 : 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(isRtl ? 1 : -1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActive(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActive(slides.length - 1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = getSwipeDelta(endX - touchStartXRef.current, 48, isRtl);
    touchStartXRef.current = null;
    if (delta !== 0) go(delta);
  };

  return (
    <section className="ml-container">
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={sliderCopy.regionLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHoveredOrFocused(true)}
        onMouseLeave={() => setIsHoveredOrFocused(false)}
        onFocus={() => setIsHoveredOrFocused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsHoveredOrFocused(false);
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="radius-asymmetric relative h-[70vh] min-h-[420px] max-h-[760px] w-full overflow-hidden border border-[var(--border)] bg-[#122416] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)]"
      >
        {/* Crossfading slides with 1.04 -> 1 scale settle over 700ms */}
        {slides.map((slide, idx) => {
          const isCurrent = idx === active;
          const title = slide.project.title[locale];
          return (
            <div
              key={slide.project.id}
              aria-hidden={!isCurrent}
              data-slide-active={isCurrent ? 'true' : 'false'}
              className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                isCurrent
                  ? 'z-10 opacity-100 scale-100'
                  : 'z-0 opacity-0 scale-[1.04] pointer-events-none'
              }`}
            >
              <BlueprintArt
                variant={slide.variant}
                tone={slide.tone}
                image={slide.project.image}
                alt={title}
                drift={!reducedMotion && isCurrent}
              />
              {/* Bottom contrast scrim so frosted caption & controls stay legible */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0E0B]/80 via-[#0A0E0B]/30 to-transparent"
              />
            </div>
          );
        })}

        {/* Round previous / next controls (mirrored in RTL) */}
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={sliderCopy.previousSlide}
          className="absolute start-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0F1411]/60 text-[#F2F5F0] backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-[#5DE200] hover:bg-[#0F1411]/85 md:start-6"
        >
          {isRtl ? (
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          ) : (
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label={sliderCopy.nextSlide}
          className="absolute end-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#0F1411]/60 text-[#F2F5F0] backdrop-blur-md transition-all duration-150 hover:scale-105 hover:border-[#5DE200] hover:bg-[#0F1411]/85 md:end-6"
        >
          {isRtl ? (
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          ) : (
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        {/* Bottom bar: frosted caption pill (bottom-start) + dots + pause/play */}
        <div className="absolute inset-x-4 bottom-4 z-20 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:inset-x-8 md:bottom-7">
          <div
            aria-live="polite"
            className="max-w-xl rounded-[24px] border border-white/20 bg-[#0F1411]/62 px-5 py-3 text-sm text-[#F2F5F0] backdrop-blur-xl saturate-150 md:text-[15px]"
          >
            <span className="line-clamp-2 leading-snug">
              {slides[active].project.title[locale]}
            </span>
          </div>

          <div className="flex items-center gap-3 self-end rounded-full border border-white/20 bg-[#0F1411]/60 px-3 py-1.5 backdrop-blur-xl">
            <div className="flex items-center gap-1.5">
              {slides.map((slide, idx) => {
                const isCurrent = idx === active;
                return (
                  <button
                    key={slide.project.id}
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-label={`${sliderCopy.goToSlidePrefix} ${formatLatinNumber(idx + 1)} ${sliderCopy.slideOf} ${formatLatinNumber(slides.length)}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className="flex h-7 w-7 items-center justify-center rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isCurrent ? 'w-5 bg-[#5DE200]' : 'w-2 bg-white/45 hover:bg-white/80'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {!reducedMotion && (
              <button
                type="button"
                onClick={() => setUserPaused((p) => !p)}
                aria-label={userPaused ? sliderCopy.playAutoplay : sliderCopy.pauseAutoplay}
                aria-pressed={userPaused}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[#F2F5F0] transition-colors hover:border-[#5DE200] hover:text-[#5DE200]"
              >
                {userPaused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Thin 6s auto-advance progress bar along the bottom edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/15"
        >
          {isAutoPlaying && (
            <div
              key={`${active}-${isAutoPlaying}`}
              className="ml-slide-progress h-full w-full bg-[#5DE200]"
            />
          )}
        </div>
      </div>
    </section>
  );
});
