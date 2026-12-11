import { ArrowUpRight } from 'lucide-react';
import { SAP_COURSES, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface TechStackSectionProps {
  lang: Language;
}

const MINIMAL_STACK_ROWS = [
  {
    id: 'abap-cloud',
    label: { en: 'ABAP Cloud & BTP', tr: 'ABAP Cloud & BTP' },
    items: [
      'Managed RAP (strict 2, Draft)',
      'EML',
      'CDS View Entities',
      'BDEF & Abstract Entities',
      'Metadata Extensions',
      'OData V2 / V4',
      'Fiori Elements',
      'Dynamic Feature Control',
      'Instance Auth',
      'ABAP Unit',
      'ATC Clean Core',
    ],
  },
  {
    id: 'classic-integration',
    label: { en: 'Classic ABAP & Integration', tr: 'Classic ABAP & Entegrasyon' },
    items: [
      'OO ABAP',
      'SE11 DDIC',
      'Container ALV',
      'Dynpro (PBO / PAI)',
      'RFC (ZFM_*)',
      'SOAP / REST (SOAMANAGER, IF_HTTP_CLIENT)',
      'SmartForms & Adobe Forms',
      'CL_BCS',
      'Lock & Authorization Objects',
      'SNRO',
      'SM36 / SM37',
      'SE09 Transport',
    ],
  },
  {
    id: 'tools-languages',
    label: { en: 'UI, Languages & Tools', tr: 'UI, Yazılım & Araçlar' },
    items: [
      'Eclipse ADT',
      'SAP GUI',
      'SAPUI5 (Fiori Freestyle)',
      'SEGW',
      'SoapUI',
      'Open SQL',
      'JavaScript / TypeScript',
      'Python',
      'C / C++',
      'Git / GitHub',
    ],
  },
];

export function TechStackSection({ lang }: TechStackSectionProps) {
  const copy = UI_COPY[lang].stack;

  return (
    <section
      id="tech-stack"
      className="border-t border-neutral-200/90 bg-white py-16 sm:py-20 dark:border-neutral-800 dark:bg-[#0C0E12]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
          {lang === 'en' ? 'Technical Stack' : 'Teknik Yetkinlikler'}
        </h2>

        {/* Ultra-Minimal 3-Row Editorial Grid (Matches Timeline Rhythm) */}
        <div className="mt-8 divide-y divide-neutral-200/80 border-y border-neutral-200/80 dark:divide-neutral-800 dark:border-neutral-800">
          {MINIMAL_STACK_ROWS.map((row) => (
            <div
              key={row.id}
              className="grid gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-8"
            >
              <h3 className="text-xs font-semibold tracking-wide text-neutral-500 uppercase sm:col-span-3 dark:text-neutral-400">
                {row.label[lang]}
              </h3>
              <p className="text-sm leading-7 text-neutral-800 sm:col-span-9 dark:text-neutral-200">
                {row.items.map((item, idx) => (
                  <span key={item}>
                    <span>{item}</span>
                    {idx < row.items.length - 1 && (
                      <span className="mx-2 text-neutral-300 dark:text-neutral-700">·</span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          ))}
        </div>

        {/* Clean Minimal SAP Learning Table with Official Verified Badge Links */}
        <div id="sap-learning" className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold text-neutral-950 dark:text-white">
              {copy.learningTitle}
            </h3>
            <span className="font-mono text-xs text-neutral-500 dark:text-neutral-400">
              {copy.provider}
            </span>
          </div>

          <div className="mt-4 divide-y divide-neutral-200/80 border-y border-neutral-200/80 dark:divide-neutral-800 dark:border-neutral-800">
            {SAP_COURSES.map((course) => (
              <div
                key={course.code}
                className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-baseline gap-3">
                  <span className="w-16 shrink-0 font-mono text-xs font-semibold text-[#0070F2] dark:text-[#4DA3FF]">
                    {course.code}
                  </span>
                  <span className="text-sm text-neutral-800 dark:text-neutral-200">
                    {course.title}
                  </span>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 pl-19 text-xs text-neutral-500 sm:pl-0 dark:text-neutral-400">
                  <span>{course.level}</span>
                  <span className="font-mono">{course.date[lang]}</span>
                  {course.badgeUrl ? (
                    <a
                      href={course.badgeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 font-medium text-[#0070F2] transition-colors hover:underline dark:text-[#4DA3FF]"
                    >
                      <span>{lang === 'en' ? 'Verify Badge' : 'Rozeti Doğrula'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="w-[86px] text-right font-mono text-[11px] text-neutral-400 dark:text-neutral-600">
                      —
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
