import { TIMELINE_ENTRIES, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface TimelineSectionProps {
  lang: Language;
}

export function TimelineSection({ lang }: TimelineSectionProps) {
  const copy = UI_COPY[lang].timeline;

  return (
    <section
      id="timeline"
      className="border-t border-neutral-200/90 bg-[#FAFAFA] py-16 sm:py-20 dark:border-neutral-800 dark:bg-[#0E1117]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
          {copy.title}
        </h2>

        <div className="mt-10 divide-y divide-neutral-200/90 border-t border-neutral-200/90 dark:divide-neutral-800 dark:border-neutral-800">
          {TIMELINE_ENTRIES.map((entry) => (
            <div
              key={entry.id}
              className="grid gap-2.5 py-8 sm:grid-cols-12 sm:gap-8"
            >
              <div className="sm:col-span-3">
                <div className="font-mono text-sm font-medium text-neutral-500 dark:text-neutral-400">
                  {entry.period[lang]}
                </div>
                {entry.badge && (
                  <div className="mt-1.5 font-mono text-xs font-medium text-[#0070F2] dark:text-[#4DA3FF]">
                    {entry.badge[lang]}
                  </div>
                )}
              </div>

              <div className="sm:col-span-9">
                <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
                  {entry.role[lang]}
                </h3>
                <p className="mt-1 text-[15px] text-neutral-500 dark:text-neutral-400">
                  {entry.organization[lang]}
                </p>

                <ul className="mt-3.5 space-y-2 text-[15px] leading-relaxed text-neutral-700 dark:text-neutral-300">
                  {entry.bullets.map((b, i) => (
                    <li key={i}>{b[lang]}</li>
                  ))}
                </ul>

                {entry.tags && entry.tags[lang].length > 0 && (
                  <p className="mt-3.5 font-mono text-xs text-neutral-400 dark:text-neutral-500">
                    {entry.tags[lang].join(' · ')}
                  </p>
                )}
              </div>
            </div>
          ))}

          <div className="grid gap-2.5 py-8 sm:grid-cols-12 sm:gap-8">
            <div className="sm:col-span-3">
              <div className="font-mono text-sm font-medium text-neutral-500 dark:text-neutral-400">
                {copy.languagesTitle}
              </div>
            </div>
            <div className="flex flex-wrap gap-x-10 gap-y-3 sm:col-span-9">
              {copy.languages.map((item) => (
                <div key={item.name} className="text-[15px]">
                  <span className="font-semibold text-neutral-950 dark:text-white">
                    {item.name}
                  </span>
                  <span className="ml-2 text-sm text-neutral-500 dark:text-neutral-400">
                    {item.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
