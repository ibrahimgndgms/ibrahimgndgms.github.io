import { ArrowDownRight, Download, Github, Linkedin } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface HeroProps {
  lang: Language;
  onExploreProjects: () => void;
}

export function Hero({ lang, onExploreProjects }: HeroProps) {
  const copy = UI_COPY[lang].hero;

  return (
    <section id="top" className="bg-white pb-16 pt-16 sm:pb-20 sm:pt-24 dark:bg-[#0C0E12]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Quiet Role Kicker */}
        <p className="font-mono text-xs font-medium tracking-wide text-[#0070F2] dark:text-[#4DA3FF]">
          {PROFILE.title[lang]}
        </p>

        {/* Clean Editorial Heading */}
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl dark:text-white">
          {PROFILE.name}
        </h1>

        {/* Concise 2-Sentence Value Proposition */}
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg sm:leading-relaxed dark:text-neutral-300">
          {copy.valueProp}
        </p>

        {/* 3 Clear Action Controls */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onExploreProjects}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0070F2] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#005BC5]"
          >
            <span>{copy.ctaProjects}</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <a
            href={PROFILE.cvPdfPath}
            download={PROFILE.cvFileName}
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2.5 text-sm font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600"
          >
            <Download className="h-4 w-4 text-neutral-500 dark:text-neutral-400" />
            <span>{copy.ctaCv}</span>
          </a>

          <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:text-[#0070F2] dark:text-neutral-300 dark:hover:text-[#4DA3FF]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="h-4 w-px bg-neutral-200 dark:bg-neutral-800" aria-hidden="true" />
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:text-[#0070F2] dark:text-neutral-300 dark:hover:text-[#4DA3FF]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        {/* Clean Hairline Key Facts Strip (Flat Typographic, Zero Boxes) */}
        <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-7 sm:grid-cols-4 dark:border-neutral-800">
          {copy.kpis.map((kpi) => (
            <div key={kpi.label}>
              <dt className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                {kpi.label}
              </dt>
              <dd className="mt-1 font-mono text-lg font-semibold text-neutral-950 dark:text-white">
                {kpi.value}
              </dd>
              <dd className="mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                {kpi.sub}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
