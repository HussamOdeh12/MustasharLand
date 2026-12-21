'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { getContent, projectsAndAchievements, type Locale } from '@/src/content';
import {
  filterProjects,
  getProjectCardVisual,
  type ProjectFilterKey,
} from '@/src/lib/projects';
import { usePrefersReducedMotion } from '@/src/hooks/useReducedMotion';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';

export function ProjectsFilterGrid({ locale }: { locale: Locale }) {
  const page = getContent(locale).pages.projects;
  const reducedMotion = usePrefersReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProjectFilterKey>('all');

  const filters: { key: ProjectFilterKey; label: string }[] = [
    { key: 'all', label: page.filters.all },
    { key: 'project', label: page.filters.project },
    { key: 'technical-support', label: page.filters.technicalSupport },
    { key: 'entity', label: page.filters.entity },
  ];

  const visibleItems = useMemo(
    () => filterProjects(projectsAndAchievements, activeFilter),
    [activeFilter],
  );

  const transition = reducedMotion
    ? { duration: 0 }
    : { duration: 0.4, ease: [0.4, 0, 0.2, 1] as const };

  return (
    <section className="ml-container py-10 md:py-16">
      {/* Client-side filter row */}
      <div
        role="group"
        aria-label={page.filterAria}
        className="mb-10 flex flex-wrap items-center gap-2.5"
      >
        {filters.map((f) => {
          const isActive = activeFilter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              onClick={() => setActiveFilter(f.key)}
              aria-pressed={isActive}
              className={`inline-flex min-h-[44px] items-center rounded-full border px-5 text-sm font-medium transition-colors duration-150 ${
                isActive
                  ? 'border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
              }`}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Animated reflow grid: 3 cols desktop, 2 tablet, 1 mobile */}
      {visibleItems.length === 0 ? (
        <p className="rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-10 text-center text-base text-[var(--muted)]">
          {page.emptyState}
        </p>
      ) : (
        <motion.div
          layout={!reducedMotion}
          transition={transition}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => {
              const isEntity = item.kind === 'entity';
              const visual = getProjectCardVisual(item.id);

              return (
                <motion.article
                  key={item.id}
                  layout={!reducedMotion}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                  transition={transition}
                  className={
                    isEntity
                      ? 'card-lift flex h-full flex-col justify-between rounded-[28px] border border-[var(--border)] bg-[var(--surface)] p-7 md:p-8 theme-surface'
                      : 'card-lift flex h-full flex-col overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)] theme-surface'
                  }
                >
                  {isEntity ? (
                    <>
                      <span className="inline-flex min-h-[28px] w-fit items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 text-xs font-medium text-[var(--muted)]">
                        {item.tag[locale]}
                      </span>
                      <h2 className="type-card-title mt-8 font-medium text-[var(--ink)]">
                        {item.title[locale]}
                      </h2>
                    </>
                  ) : (
                    <>
                      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)] bg-[var(--bg)]">
                        <BlueprintArt
                          variant={visual.variant}
                          tone={visual.tone}
                          image={item.image}
                          alt={item.title[locale]}
                        />
                      </div>
                      <div className="flex flex-1 flex-col items-start gap-3.5 p-6 md:p-7">
                        <span className="inline-flex min-h-[28px] items-center rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 text-xs font-medium text-[var(--muted)]">
                          {item.tag[locale]}
                        </span>
                        <h2 className="type-card-title text-[var(--ink)]">
                          {item.title[locale]}
                        </h2>
                      </div>
                    </>
                  )}
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
}
