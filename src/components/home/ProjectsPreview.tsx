import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/src/i18n/navigation';
import {
  getContent,
  projectsAndAchievements,
  projectsSectionTitle,
  type Locale,
} from '@/src/content';
import { PREVIEW_PROJECT_SLOTS } from '@/src/lib/home';
import { BlueprintArt } from '@/src/components/illustrations/BlueprintArt';
import { Reveal } from '@/src/components/home/Reveal';

export function ProjectsPreview({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const home = content.pages.home;

  const items = PREVIEW_PROJECT_SLOTS.map((slot) => ({
    ...slot,
    project: projectsAndAchievements[slot.projectIndex],
  }));

  return (
    <section className="ml-container py-20 md:py-24">
      <Reveal className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="type-eyebrow mb-3">{home.projectsEyebrow}</p>
          <h2 className="type-h2 text-[var(--ink)]">{projectsSectionTitle[locale]}</h2>
        </div>

        <Link href="/projects" className="btn-pill btn-secondary w-fit">
          <span>{content.common.viewAll}</span>
          <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </Link>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
        {items.map((item, idx) => {
          const title = item.project.title[locale];
          const tag = item.project.tag[locale];

          return (
            <Reveal key={item.project.id} delayMs={idx * 100}>
              <Link
                href="/projects"
                className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand)]"
              >
                <div className="card-lift aspect-[4/3] w-full overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface)]">
                  <BlueprintArt
                    variant={item.variant}
                    tone={item.tone}
                    image={item.project.image}
                    alt={title}
                    svgClassName="transition-transform duration-400 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="mt-5 flex flex-col items-start gap-3">
                  <span className="inline-flex min-h-[28px] items-center rounded-full border border-[var(--border)] px-3 text-xs font-medium text-[var(--muted)]">
                    {tag}
                  </span>
                  <h3 className="type-card-title line-clamp-3 text-[var(--ink)]">
                    <span className="link-underline">{title}</span>
                  </h3>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
