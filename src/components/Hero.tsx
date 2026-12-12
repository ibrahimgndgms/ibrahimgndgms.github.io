import { ArrowDownRight, FileText, Github, Linkedin } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface HeroProps {
  lang: Language;
  onExploreProjects: () => void;
  onOpenCvPreview: () => void;
}

export function Hero({ lang, onExploreProjects, onOpenCvPreview }: HeroProps) {
  const copy = UI_COPY[lang].hero;

  return (
    <section id="top" className="bg-white pb-16 pt-16 sm:pb-20 sm:pt-24 dark:bg-[#0C0E12]">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <p className="font-mono text-sm font-medium tracking-wide text-[#0070F2] dark:text-[#4DA3FF]">
          {PROFILE.title[lang]}
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1] dark:text-white">
          {PROFILE.name}
        </h1>

        <p className="mt-5 max-w-3xl text-lg leading-[1.7] text-neutral-600 sm:text-[1.2rem] sm:leading-[1.7] dark:text-neutral-300">
          {copy.valueProp}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3.5">
          <button
            type="button"
            onClick={onExploreProjects}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0070F2] px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#005BC5]"
          >
            <span>{copy.ctaProjects}</span>
            <ArrowDownRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onOpenCvPreview}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 bg-white px-5 py-3 text-[15px] font-medium text-neutral-800 transition-colors hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800"
          >
            <FileText className="h-4 w-4 text-neutral-500 dark:text-neutral-400" />
            <span>{copy.ctaCv}</span>
          </button>

          <div className="inline-flex items-center rounded-lg border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-medium text-neutral-700 transition-colors hover:text-[#0070F2] dark:text-neutral-300 dark:hover:text-[#4DA3FF]"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="h-4 w-px bg-neutral-200 dark:bg-neutral-800" aria-hidden="true" />
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 text-[15px] font-medium text-neutral-700 transition-colors hover:text-[#0070F2] dark:text-neutral-300 dark:hover:text-[#4DA3FF]"
            >
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
