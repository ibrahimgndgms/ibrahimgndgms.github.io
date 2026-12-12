import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Expand,
  Github,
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
  const [selectedShot, setSelectedShot] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const copy = UI_COPY[lang].projects;
  const m = copy.modal;

  useEffect(() => {
    setSelectedShot(0);
    setShowCode(false);
    setCopiedCode(false);
  }, [project.id]);

  const currentIdx = CASE_STUDIES.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? CASE_STUDIES[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < CASE_STUDIES.length - 1
      ? CASE_STUDIES[currentIdx + 1]
      : null;

  const hasShots = project.screenshots.length > 0;
  const activeShot = hasShots ? project.screenshots[selectedShot] ?? project.screenshots[0] : null;

  const goPrevShot = () => {
    if (!hasShots) return;
    setSelectedShot((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
  };

  const goNextShot = () => {
    if (!hasShots) return;
    setSelectedShot((prev) => (prev + 1) % project.screenshots.length);
  };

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
      {/* Editorial Header (max-w-4xl) */}
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[15px] font-medium text-neutral-500 transition-colors hover:text-[#0070F2] dark:text-neutral-400 dark:hover:text-[#4DA3FF]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{lang === 'en' ? 'Personal Projects' : 'Kişisel Projelerim'}</span>
        </button>

        <header className="mt-7 border-b border-neutral-200 pb-8 dark:border-neutral-800">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500 dark:text-neutral-400">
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

          <p className="mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-300">
            {project.subtitle[lang]}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0070F2] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#005BC5]"
              >
                <Github className="h-4 w-4" />
                <span>{copy.githubBtn}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <span className="font-mono text-sm text-neutral-500 dark:text-neutral-400">
              {project.badge[lang]}
            </span>
          </div>
        </header>
      </div>

      {/* Wide, Fixed-Dimension Interactive Screen Showcase (max-w-6xl with Side Arrows) */}
      {hasShots && activeShot && (
        <section className="mx-auto mt-10 max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Left Side Arrow */}
            {project.screenshots.length > 1 && (
              <button
                type="button"
                onClick={goPrevShot}
                className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-xs transition-colors hover:border-[#0070F2] hover:text-[#0070F2] sm:flex dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-300 dark:hover:border-[#4DA3FF] dark:hover:text-[#4DA3FF]"
                aria-label={lang === 'en' ? 'Previous screen' : 'Önceki ekran'}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            {/* Fixed-Size Framed Viewer Card */}
            <div className="min-w-0 flex-1 overflow-hidden rounded-xl border border-neutral-200 bg-[#F8F9FA] dark:border-neutral-800 dark:bg-[#11141B]">
              {/* Strictly Fixed-Height Image Stage (Zero Layout Jump) */}
              <div className="relative h-[260px] w-full p-3 sm:h-[420px] sm:p-4 lg:h-[520px]">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(project.screenshots, selectedShot)}
                  className="group relative flex h-full w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-lg border border-neutral-200/80 bg-white p-2 focus:outline-none dark:border-neutral-800"
                >
                  <img
                    src={activeShot.src}
                    alt={activeShot.caption[lang]}
                    className="max-h-full max-w-full object-contain"
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-neutral-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-neutral-700 shadow-xs transition-colors group-hover:text-[#0070F2] dark:border-neutral-700 dark:bg-neutral-900/95 dark:text-neutral-200">
                    <Expand className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'Fullscreen' : 'Tam Ekran'}</span>
                  </span>
                </button>
              </div>

              {/* Fixed-Min-Height Caption & Thumbnail Strip */}
              <div className="border-t border-neutral-200 bg-white px-5 py-4 sm:px-6 dark:border-neutral-800 dark:bg-[#11141B]">
                <div className="min-h-[68px]">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold text-[#0070F2] dark:text-[#4DA3FF]">
                      {activeShot.tag[lang]}
                    </span>
                    {/* Mobile-only side arrows */}
                    {project.screenshots.length > 1 && (
                      <div className="flex items-center gap-1.5 sm:hidden">
                        <button
                          type="button"
                          onClick={goPrevShot}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                          aria-label={lang === 'en' ? 'Previous screen' : 'Önceki ekran'}
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={goNextShot}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                          aria-label={lang === 'en' ? 'Next screen' : 'Sonraki ekran'}
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                    {activeShot.caption[lang]}
                  </p>
                </div>

                {/* Clean Thumbnail Switcher Strip */}
                {project.screenshots.length > 1 && (
                  <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1">
                    {project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => setSelectedShot(idx)}
                        className={`relative h-16 w-28 shrink-0 cursor-pointer overflow-hidden rounded-md border bg-[#F8F9FA] p-1 transition-all ${
                          idx === selectedShot
                            ? 'border-[#0070F2] ring-2 ring-[#0070F2]/20'
                            : 'border-neutral-200 opacity-70 hover:opacity-100 dark:border-neutral-800 dark:bg-neutral-900'
                        }`}
                        title={shot.tag[lang]}
                      >
                        <img
                          src={shot.src}
                          alt={shot.tag[lang]}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Side Arrow */}
            {project.screenshots.length > 1 && (
              <button
                type="button"
                onClick={goNextShot}
                className="hidden h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-700 shadow-xs transition-colors hover:border-[#0070F2] hover:text-[#0070F2] sm:flex dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-300 dark:hover:border-[#4DA3FF] dark:hover:text-[#4DA3FF]"
                aria-label={lang === 'en' ? 'Next screen' : 'Sonraki ekran'}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* Editorial Body Sections (max-w-4xl) */}
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        {/* Overview: Problem & Architectural Solution */}
        <section className="mt-12 border-t border-neutral-200 pt-9 dark:border-neutral-800">
          <h2 className="text-xl font-semibold text-neutral-950 dark:text-white">
            {m.overview}
          </h2>

          <div className="mt-6 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-neutral-500 uppercase dark:text-neutral-400">
                {copy.challengeLabel}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.challenge[lang]}
              </p>
            </div>
            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#0070F2] uppercase dark:text-[#4DA3FF]">
                {copy.solutionLabel}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-neutral-700 dark:text-neutral-300">
                {project.solution[lang]}
              </p>
            </div>
          </div>

          <ul className="mt-7 grid gap-3 border-t border-neutral-100 pt-6 sm:grid-cols-3 dark:border-neutral-800/80">
            {project.highlights.map((hl, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm font-medium text-neutral-800 dark:text-neutral-200"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0070F2] dark:text-[#4DA3FF]" />
                <span>{hl[lang]}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* System Architecture & Tech Stack */}
        <section className="mt-12 border-t border-neutral-200 pt-9 dark:border-neutral-800">
          <h2 className="text-xl font-semibold text-neutral-950 dark:text-white">
            {copy.archLabel}
          </h2>

          <div className="mt-5 rounded-xl border border-neutral-200 bg-[#FAFAFA] p-5 dark:border-neutral-800 dark:bg-[#11141B]">
            <ArchitectureFlow nodes={project.architectureFlow} lang={lang} />
          </div>

          <p className="mt-5 text-[15px] leading-8 text-neutral-600 dark:text-neutral-300">
            {project.tags.map((tag, idx) => (
              <span key={tag}>
                <span className="font-mono text-sm text-neutral-800 dark:text-neutral-200">
                  {tag}
                </span>
                {idx < project.tags.length - 1 && (
                  <span className="mx-2 text-neutral-300 dark:text-neutral-700">·</span>
                )}
              </span>
            ))}
          </p>
        </section>

        {/* Technical Objects Table */}
        <section className="mt-12 border-t border-neutral-200 pt-9 dark:border-neutral-800">
          <h2 className="text-xl font-semibold text-neutral-950 dark:text-white">
            {m.objects}
          </h2>

          <div className="mt-5 overflow-x-auto border-y border-neutral-200 dark:border-neutral-800">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-neutral-200 text-xs font-semibold tracking-wide text-neutral-500 uppercase dark:border-neutral-800 dark:text-neutral-400">
                  <th className="py-3.5 pr-5">{m.layerCol}</th>
                  <th className="py-3.5 pr-5">{m.objectCol}</th>
                  <th className="py-3.5">{m.purposeCol}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {project.technicalObjects.map((row, idx) => (
                  <tr key={idx}>
                    <td className="py-4 pr-5 align-top text-sm font-medium whitespace-nowrap text-neutral-500 dark:text-neutral-400">
                      {row.layer[lang]}
                    </td>
                    <td className="py-4 pr-5 align-top font-mono text-sm font-medium text-neutral-950 dark:text-neutral-100">
                      {row.objectName}
                    </td>
                    <td className="py-4 align-top text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-300">
                      {row.purpose[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Key Engineering Decisions + Clean Collapsible Code Excerpt */}
        <section className="mt-12 border-t border-neutral-200 pt-9 dark:border-neutral-800">
          <h2 className="text-xl font-semibold text-neutral-950 dark:text-white">
            {m.engineering}
          </h2>

          <div className="mt-6 space-y-6">
            {project.engineeringNotes.map((note, idx) => (
              <div
                key={idx}
                className="border-l-2 border-neutral-200 pl-5 dark:border-neutral-800"
              >
                <h3 className="text-base font-semibold text-neutral-950 dark:text-white">
                  {note.title[lang]}
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {note.description[lang]}
                </p>
              </div>
            ))}
          </div>

          {/* Clean Expandable Code Block */}
          {project.codeSnippet && (
            <div className="mt-8 overflow-hidden rounded-xl border border-neutral-200 bg-[#F8F9FA] dark:border-neutral-800 dark:bg-[#11141B]">
              <button
                type="button"
                onClick={() => setShowCode((prev) => !prev)}
                className="flex w-full cursor-pointer items-center justify-between bg-white px-5 py-3.5 text-left transition-colors hover:bg-neutral-50 dark:bg-[#151922] dark:hover:bg-neutral-900"
                aria-expanded={showCode}
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                    {project.codeSnippet.title[lang]}
                  </span>
                  <span className="font-mono text-xs uppercase text-neutral-400">
                    {project.codeSnippet.language}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0070F2] dark:text-[#4DA3FF]">
                  <span>
                    {showCode
                      ? lang === 'en'
                        ? 'Hide code'
                        : 'Kodu gizle'
                      : lang === 'en'
                        ? 'View code'
                        : 'Kodu göster'}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${showCode ? 'rotate-180' : ''}`}
                  />
                </span>
              </button>

              {showCode && (
                <div className="border-t border-neutral-200 dark:border-neutral-800">
                  <div className="flex items-center justify-between border-b border-neutral-200/80 bg-[#F3F4F6]/70 px-4 py-2 dark:border-neutral-800 dark:bg-[#131720]">
                    <span className="font-mono text-xs uppercase text-neutral-500 dark:text-neutral-400">
                      {project.codeSnippet.language}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 py-1 text-xs font-medium text-neutral-700 transition-colors hover:border-[#0070F2] hover:text-[#0070F2] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span>{lang === 'en' ? 'Copied' : 'Kopyalandı'}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{lang === 'en' ? 'Copy' : 'Kopyala'}</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="custom-scroll overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-neutral-800 sm:p-5 dark:text-neutral-200">
                    <code>{project.codeSnippet.code}</code>
                  </pre>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Prev / Next Project Navigation */}
        <nav
          aria-label="Case study navigation"
          className="mt-16 grid gap-4 border-t border-neutral-200 pt-8 sm:grid-cols-2 dark:border-neutral-800"
        >
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject.id)}
              className="group flex cursor-pointer flex-col rounded-xl border border-neutral-200 bg-white p-5 text-left transition-colors hover:border-[#0070F2]/50 dark:border-neutral-800 dark:bg-[#11141B]"
            >
              <span className="inline-flex items-center gap-1.5 text-sm text-neutral-400">
                <ArrowLeft className="h-4 w-4" />
                {lang === 'en' ? 'Previous Project' : 'Önceki Proje'}
              </span>
              <span className="mt-1.5 text-base font-semibold text-neutral-900 group-hover:text-[#0070F2] dark:text-white dark:group-hover:text-[#4DA3FF]">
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
              className="group flex cursor-pointer flex-col items-end rounded-xl border border-neutral-200 bg-white p-5 text-right transition-colors hover:border-[#0070F2]/50 dark:border-neutral-800 dark:bg-[#11141B]"
            >
              <span className="inline-flex items-center gap-1.5 text-sm text-neutral-400">
                {lang === 'en' ? 'Next Project' : 'Sonraki Proje'}
                <ArrowRight className="h-4 w-4" />
              </span>
              <span className="mt-1.5 text-base font-semibold text-neutral-900 group-hover:text-[#0070F2] dark:text-white dark:group-hover:text-[#4DA3FF]">
                {nextProject.title[lang]}
              </span>
            </button>
          )}
        </nav>
      </div>
    </article>
  );
}
