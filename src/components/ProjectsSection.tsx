import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CASE_STUDIES, UI_COPY } from '../data/portfolioData';
import type { Language, ProjectCategory } from '../types/portfolio';
import { CaseStudyCard } from './CaseStudyCard';

interface ProjectsSectionProps {
  lang: Language;
  onSelectProject: (projectId: string) => void;
}

const COMPACT_FILTER_LABELS: Record<
  Language,
  { id: 'all' | ProjectCategory; label: string }[]
> = {
  en: [
    { id: 'all', label: 'All' },
    { id: 'abap-cloud', label: 'ABAP Cloud & RAP' },
    { id: 'classic-ui5', label: 'Classic ABAP & SAPUI5' },
  ],
  tr: [
    { id: 'all', label: 'Tümü' },
    { id: 'abap-cloud', label: 'ABAP Cloud & RAP' },
    { id: 'classic-ui5', label: 'Classic ABAP & SAPUI5' },
  ],
};

const AUTOPLAY_INTERVAL_MS = 4500;

export function ProjectsSection({ lang, onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [interactionTick, setInteractionTick] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const copy = UI_COPY[lang].projects;
  const filters = COMPACT_FILTER_LABELS[lang];

  const filtered =
    activeFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.category === activeFilter);

  const stepSlider = useCallback((direction: -1 | 1, wrapLoop = true) => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 4) return;

    const firstChild = el.children[0] as HTMLElement | undefined;
    const stepSize = firstChild ? firstChild.offsetWidth + 24 : el.clientWidth * 0.6;

    if (direction === 1) {
      if (el.scrollLeft >= maxScroll - 12) {
        if (wrapLoop) el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: stepSize, behavior: 'smooth' });
      }
    } else {
      if (el.scrollLeft <= 12) {
        if (wrapLoop) el.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: -stepSize, behavior: 'smooth' });
      }
    }
  }, []);

  // Reset position when switching filter
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'smooth' });
  }, [activeFilter]);

  // Smooth auto-play (pauses on hover/focus, resets timer after manual clicks)
  useEffect(() => {
    if (isPaused || filtered.length <= 1) return;
    const timer = window.setInterval(() => {
      stepSlider(1, true);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, filtered.length, stepSlider, interactionTick]);

  const handleManualStep = (direction: -1 | 1) => {
    stepSlider(direction, true);
    setInteractionTick((t) => t + 1);
  };

  return (
    <section
      id="projects"
      className="border-t border-neutral-200/90 bg-[#FAFAFA] py-16 sm:py-20 dark:border-neutral-800 dark:bg-[#0E1117]"
    >
      {/* Header aligned to main content column */}
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              {copy.title}
            </h2>
            <p className="mt-2 text-base text-neutral-500 dark:text-neutral-400">
              {lang === 'en'
                ? 'Select a project to open the full architecture report and screens.'
                : 'Tam mimari rapor, teknik tablolar ve ekran görüntüleri için bir proje seçin.'}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-1.5 lg:flex-nowrap"
            role="tablist"
            aria-label="Filter SAP projects"
          >
            {filters.map((f) => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(f.id)}
                  className={`cursor-pointer rounded-md px-3.5 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-[#0070F2] text-white'
                      : 'text-neutral-600 hover:bg-neutral-200/70 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Wide Horizontal Slider Container with Left / Right Side Buttons */}
      <div
        className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        <div className="relative flex items-center gap-3 sm:gap-4">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => handleManualStep(-1)}
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-xs transition-colors hover:border-[#0070F2] hover:text-[#0070F2] sm:flex dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-300 dark:hover:border-[#4DA3FF] dark:hover:text-[#4DA3FF]"
            aria-label={lang === 'en' ? 'Previous project' : 'Önceki proje'}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          {/* Horizontal Snap Track */}
          <div
            ref={trackRef}
            aria-roledescription="carousel"
            aria-label={copy.title}
            className="no-scrollbar flex flex-1 snap-x snap-mandatory items-stretch gap-6 overflow-x-auto py-1 scroll-smooth"
          >
            {filtered.map((project) => (
              <div
                key={project.id}
                className="flex w-full shrink-0 snap-start md:w-[calc(50%-0.75rem)]"
              >
                <div className="w-full">
                  <CaseStudyCard
                    project={project}
                    lang={lang}
                    onSelectProject={onSelectProject}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => handleManualStep(1)}
            className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-xs transition-colors hover:border-[#0070F2] hover:text-[#0070F2] sm:flex dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-300 dark:hover:border-[#4DA3FF] dark:hover:text-[#4DA3FF]"
            aria-label={lang === 'en' ? 'Next project' : 'Sonraki proje'}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Left/Right Controls (only on small screens where side arrows hide) */}
        <div className="mt-4 flex items-center justify-end gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => handleManualStep(-1)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-300"
            aria-label={lang === 'en' ? 'Previous project' : 'Önceki proje'}
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleManualStep(1)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-300"
            aria-label={lang === 'en' ? 'Next project' : 'Sonraki proje'}
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
