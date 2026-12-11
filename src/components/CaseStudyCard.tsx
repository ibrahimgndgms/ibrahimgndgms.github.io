import { ArrowRight, Lock } from 'lucide-react';
import type { Language, ProjectCaseStudy } from '../types/portfolio';

interface CaseStudyCardProps {
  project: ProjectCaseStudy;
  lang: Language;
  onSelectProject: (projectId: string) => void;
}

export function CaseStudyCard({ project, lang, onSelectProject }: CaseStudyCardProps) {
  const coverShot = project.screenshots[0] ?? null;

  return (
    <article
      onClick={() => onSelectProject(project.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelectProject(project.id);
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white transition-all hover:border-neutral-300 hover:shadow-sm focus:ring-2 focus:ring-[#0070F2]/40 focus:outline-none dark:border-neutral-800 dark:bg-[#11141B] dark:hover:border-neutral-700"
    >
      {/* Clean Cover Area: Uncropped Large Screenshot OR Symmetrical 2x2 Architecture Schematic */}
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-neutral-200/80 bg-[#F7F8FA] dark:border-neutral-800 dark:bg-[#161A23]">
        {coverShot ? (
          <div className="flex h-full w-full items-center justify-center p-2">
            <img
              src={coverShot.src}
              alt={project.title[lang]}
              loading="lazy"
              className="max-h-full max-w-full rounded-md border border-neutral-200/80 bg-white object-contain shadow-2xs transition-transform duration-300 group-hover:scale-[1.01] dark:border-neutral-700/70"
            />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col justify-between p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-mono text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                {project.systemObject}
              </span>
              {project.isNda && (
                <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-neutral-600 dark:text-neutral-400">
                  <Lock className="h-3 w-3" />
                  NDA
                </span>
              )}
            </div>

            {/* Clean Symmetrical 2x2 Architectural Pipeline Grid (No Dangling Arrows) */}
            <div className="my-auto grid grid-cols-2 gap-2">
              {project.architectureFlow.slice(0, 4).map((node, i) => (
                <div
                  key={node.label}
                  className="rounded-lg border border-neutral-200 bg-white px-3 py-2 dark:border-neutral-700/80 dark:bg-[#0C0E12]"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10px] text-[#0070F2] dark:text-[#4DA3FF]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate font-mono text-[11px] font-semibold text-neutral-900 dark:text-neutral-100">
                      {node.label}
                    </span>
                  </div>
                  <div className="mt-0.5 truncate text-[10px] text-neutral-500 dark:text-neutral-400">
                    {node.sublabel[lang]}
                  </div>
                </div>
              ))}
            </div>

            <div className="truncate text-[11px] text-neutral-500 dark:text-neutral-400">
              {project.blueprintSubtitle?.[lang] ?? project.categoryLabel[lang]}
            </div>
          </div>
        )}
      </div>

      {/* Minimal Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-neutral-500 dark:text-neutral-400">
            <span>{project.categoryLabel[lang]}</span>
            <span className="font-mono">{project.date[lang]}</span>
          </div>

          <h3 className="mt-2 text-lg font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-[#0070F2] dark:text-white dark:group-hover:text-[#4DA3FF]">
            {project.title[lang]}
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
            {project.shortSummary[lang]}
          </p>
        </div>

        {/* Quiet Tech Summary + Link */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-neutral-100 pt-4 dark:border-neutral-800/80">
          <span className="truncate font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
            {project.tags.slice(0, 3).join(' · ')}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#0070F2] transition-transform group-hover:translate-x-0.5 dark:text-[#4DA3FF]">
            <span>{lang === 'en' ? 'Case Study' : 'İncele'}</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
