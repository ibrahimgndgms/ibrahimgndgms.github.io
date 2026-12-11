import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Expand,
  Github,
  Lock,
} from 'lucide-react';
import { CASE_STUDIES, UI_COPY } from '../data/portfolioData';
import type { Language, ProjectCaseStudy, ProjectScreenshot } from '../types/portfolio';
import { ArchitectureFlow } from './ArchitectureFlow';

interface ProjectDetailPageProps {
  project: ProjectCaseStudy;
  lang: Language;
  onBack: () => void;
  onSelectProject: (projectId: string) => void;
  onOpenLightbox: (screenshots: ProjectScreenshot[], index: number) => void;
}

export function ProjectDetailPage({
  project,
  lang,
  onBack,
  onSelectProject,
  onOpenLightbox,
}: ProjectDetailPageProps) {
  const [copiedCode, setCopiedCode] = useState(false);
  const copy = UI_COPY[lang].projects;
  const m = copy.modal;

  const currentIdx = CASE_STUDIES.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? CASE_STUDIES[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < CASE_STUDIES.length - 1
      ? CASE_STUDIES[currentIdx + 1]
      : null;

  const handleCopyCode = async () => {
    if (!project.codeSnippet) return;
    try {
      await navigator.clipboard.writeText(project.codeSnippet.code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <article className="min-h-screen bg-white pb-20 pt-8 sm:pt-12 dark:bg-[#0C0E12]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Back Breadcrumb */}
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-neutral-500 transition-colors hover:text-[#0070F2] dark:text-neutral-400 dark:hover:text-[#4DA3FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === 'en' ? 'Personal Projects' : 'Kişisel Projelerim'}</span>
        </button>

        {/* Editorial Header */}
        <header className="mt-7 border-b border-neutral-200 pb-8 dark:border-neutral-800">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-neutral-400">
            <span className="font-medium text-[#0070F2] dark:text-[#4DA3FF]">
              {project.categoryLabel[lang]}
            </span>
            <span>·</span>
            <span className="font-mono">{project.date[lang]}</span>
            <span>·</span>
            <span className="font-mono">{project.systemObject}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl dark:text-white">
            {project.title[lang]}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-300">
            {project.subtitle[lang]}
          </p>

          {/* Actions & Status Row */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.isNda ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-neutral-50 px-3.5 py-2 text-xs font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300">
                <Lock className="h-3.5 w-3.5" />
                <span>{copy.ndaLabel}</span>
              </span>
            ) : (
              project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-2 text-xs font-medium text-neutral-800 transition-colors hover:border-[#0070F2] hover:text-[#0070F2] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>{copy.githubBtn}</span>
                </a>
              )
            )}
            <span className="rounded-lg border border-neutral-200 bg-[#FAFAFA] px-3 py-2 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
              {project.badge[lang]}
            </span>
          </div>
        </header>

        {/* NDA Compliance Statement */}
        {project.isNda && (
          <div className="mt-8 border-l-2 border-[#0070F2] bg-[#F8F9FA] px-4 py-3 text-xs leading-relaxed text-neutral-600 dark:bg-neutral-900/70 dark:text-neutral-300">
            {m.ndaNotice}
          </div>
        )}

        {/* Primary Lead Screenshot (if available) */}
        {project.screenshots.length > 0 && (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => onOpenLightbox(project.screenshots, 0)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-neutral-200 bg-[#F8F9FA] text-left transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900"
            >
              <img
                src={project.screenshots[0].src}
                alt={project.screenshots[0].caption[lang]}
                className="w-full object-contain"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md border border-neutral-200 bg-white/95 px-2.5 py-1 text-xs font-medium text-neutral-700 shadow-xs transition-opacity group-hover:text-[#0070F2] dark:border-neutral-700 dark:bg-neutral-900/95 dark:text-neutral-200">
                <Expand className="h-3.5 w-3.5" />
                <span>{lang === 'en' ? 'Expand' : 'Büyüt'}</span>
              </span>
            </button>
            <p className="mt-2.5 text-xs text-neutral-500 dark:text-neutral-400">
              <span className="font-mono font-medium text-neutral-700 dark:text-neutral-300">
                {project.screenshots[0].tag}
              </span>{' '}
              — {project.screenshots[0].caption[lang]}
            </p>
          </div>
        )}

        {/* 01 · Problem & Architectural Solution */}
        <section className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <div className="font-mono text-xs text-neutral-400">01</div>
          <h2 className="mt-1 text-xl font-semibold text-neutral-950 dark:text-white">
            {m.overview}
          </h2>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                {copy.challengeLabel}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.challenge[lang]}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#0070F2] uppercase dark:text-[#4DA3FF]">
                {copy.solutionLabel}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.solution[lang]}
              </p>
            </div>
          </div>

          {/* Key Outcomes */}
          <ul className="mt-6 grid gap-2 border-t border-neutral-100 pt-5 sm:grid-cols-3 dark:border-neutral-800/80">
            {project.highlights.map((hl, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs font-medium text-neutral-700 dark:text-neutral-300"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0070F2] dark:text-[#4DA3FF]" />
                <span>{hl[lang]}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 02 · System Architecture Flow & Tech Stack */}
        <section className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <div className="font-mono text-xs text-neutral-400">02</div>
          <h2 className="mt-1 text-xl font-semibold text-neutral-950 dark:text-white">
            {copy.archLabel}
          </h2>

          <div className="mt-5 rounded-xl border border-neutral-200 bg-[#FAFAFA] p-5 dark:border-neutral-800 dark:bg-[#11141B]">
            <ArchitectureFlow nodes={project.architectureFlow} lang={lang} />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-neutral-200 bg-white px-2.5 py-1 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Runtime Architecture Components (for blueprint-backed projects) */}
          {project.blueprintItems && project.blueprintItems.length > 0 && (
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.blueprintItems.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-[#11141B]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-neutral-950 dark:text-white">
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="font-mono text-[10px] font-medium text-[#0070F2] dark:text-[#4DA3FF]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {item.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 03 · Technical Objects Table */}
        <section className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <div className="font-mono text-xs text-neutral-400">03</div>
          <h2 className="mt-1 text-xl font-semibold text-neutral-950 dark:text-white">
            {m.objects}
          </h2>

          <div className="mt-5 overflow-x-auto border-y border-neutral-200 dark:border-neutral-800">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-neutral-200 text-xs font-medium text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                  <th className="py-3 pr-4">{m.layerCol}</th>
                  <th className="py-3 pr-4">{m.objectCol}</th>
                  <th className="py-3">{m.purposeCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {project.technicalObjects.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-3.5 pr-4 align-top text-xs font-medium whitespace-nowrap text-neutral-500 dark:text-neutral-400">
                      {row.layer[lang]}
                    </td>
                    <td className="py-3.5 pr-4 align-top font-mono text-xs font-medium text-neutral-950 dark:text-neutral-100">
                      {row.objectName}
                    </td>
                    <td className="py-3.5 align-top text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {row.purpose[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 04 · Key Engineering Decisions */}
        <section className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
          <div className="font-mono text-xs text-neutral-400">04</div>
          <h2 className="mt-1 text-xl font-semibold text-neutral-950 dark:text-white">
            {m.engineering}
          </h2>

          <div className="mt-5 space-y-5">
            {project.engineeringNotes.map((note, idx) => (
              <div
                key={idx}
                className="border-l-2 border-neutral-200 pl-4 dark:border-neutral-800"
              >
                <h3 className="text-sm font-semibold text-neutral-950 dark:text-white">
                  {note.title[lang]}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {note.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 05 · Code Implementation */}
        {project.codeSnippet && (
          <section className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
            <div className="font-mono text-xs text-neutral-400">05</div>
            <h2 className="mt-1 text-xl font-semibold text-neutral-950 dark:text-white">
              {m.code}
            </h2>

            <div className="mt-5 overflow-hidden rounded-xl border border-neutral-200 bg-[#F8F9FA] dark:border-neutral-800 dark:bg-[#11141B]">
              <div className="flex items-center justify-between border-b border-neutral-200 bg-white px-4 py-2.5 text-xs dark:border-neutral-800 dark:bg-[#151922]">
                <span className="font-medium text-neutral-700 dark:text-neutral-300">
                  {project.codeSnippet.title[lang]}
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase text-neutral-400">
                    {project.codeSnippet.language}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex cursor-pointer items-center gap-1 text-neutral-500 hover:text-[#0070F2] dark:text-neutral-400"
                    aria-label="Copy code"
                  >
                    {copiedCode ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
              <pre className="custom-scroll overflow-x-auto p-4 font-mono text-xs leading-relaxed text-neutral-800 dark:text-neutral-200">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          </section>
        )}

        {/* 06 · Full Application Screens Gallery */}
        {project.screenshots.length > 0 && (
          <section className="mt-12 border-t border-neutral-200 pt-8 dark:border-neutral-800">
            <div className="font-mono text-xs text-neutral-400">06</div>
            <div className="mt-1 flex items-baseline justify-between">
              <h2 className="text-xl font-semibold text-neutral-950 dark:text-white">
                {m.gallery}
              </h2>
              <span className="font-mono text-xs text-neutral-400">
                {project.screenshots.length}{' '}
                {lang === 'en' ? 'screens' : 'ekran'}
              </span>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {project.screenshots.map((shot, idx) => (
                <figure key={shot.src} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(project.screenshots, idx)}
                    className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-neutral-200 bg-[#F8F9FA] text-left transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900"
                  >
                    <img
                      src={shot.src}
                      alt={shot.caption[lang]}
                      loading="lazy"
                      className="h-52 w-full object-contain p-1.5 transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                  </button>
                  <figcaption className="mt-2.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                    <span className="font-mono font-medium text-neutral-900 dark:text-neutral-200">
                      {String(idx + 1).padStart(2, '0')} · {shot.tag}
                    </span>
                    <span className="mt-0.5 block">{shot.caption[lang]}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Full-Page Project Navigation */}
        <nav
          aria-label="Case study navigation"
          className="mt-16 grid gap-4 border-t border-neutral-200 pt-8 sm:grid-cols-2 dark:border-neutral-800"
        >
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              className="group flex cursor-pointer flex-col rounded-xl border border-neutral-200 bg-white p-4 text-left transition-colors hover:border-[#0070F2]/50 dark:border-neutral-800 dark:bg-[#11141B]"
            >
              <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                <ArrowLeft className="h-3.5 w-3.5" />
                {lang === 'en' ? 'Previous Project' : 'Önceki Proje'}
              </span>
              <span className="mt-1 text-sm font-semibold text-neutral-900 group-hover:text-[#0070F2] dark:text-white dark:group-hover:text-[#4DA3FF]">
                {prevProject.title[lang]}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject.id)}
              className="group flex cursor-pointer flex-col items-end rounded-xl border border-neutral-200 bg-white p-4 text-right transition-colors hover:border-[#0070F2]/50 dark:border-neutral-800 dark:bg-[#11141B]"
            >
              <span className="inline-flex items-center gap-1 text-xs text-neutral-400">
                {lang === 'en' ? 'Next Project' : 'Sonraki Proje'}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="mt-1 text-sm font-semibold text-neutral-900 group-hover:text-[#0070F2] dark:text-white dark:group-hover:text-[#4DA3FF]">
                {nextProject.title[lang]}
              </span>
            </button>
          )}
        </nav>
      </div>
    </article>
  );
}
