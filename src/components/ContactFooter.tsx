import { useState } from 'react';
import { ArrowUp, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface ContactFooterProps {
  lang: Language;
  onOpenCvPreview: () => void;
}

export function ContactFooter({ lang, onOpenCvPreview }: ContactFooterProps) {
  const [copied, setCopied] = useState(false);
  const copy = UI_COPY[lang].contact;
  const footer = UI_COPY[lang].footer;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      className="border-t border-neutral-200/90 bg-white dark:border-neutral-800 dark:bg-[#0C0E12]"
    >
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h2 className="text-2xl font-bold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
              {copy.eyebrow}
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
              {copy.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0070F2] px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#005BC5]"
              >
                <Mail className="h-4 w-4" />
                <span>{copy.sendEmail}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-[15px] font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span>{copy.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-neutral-400" />
                    <span>{PROFILE.email}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCvPreview}
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-neutral-200 bg-white px-4 py-3 text-[15px] font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:text-[#0070F2] dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-800"
              >
                <FileText className="h-4 w-4 text-neutral-400" />
                <span>{copy.downloadCv}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2 text-sm text-neutral-600 md:col-span-4 md:text-right dark:text-neutral-400">
            <div className="text-sm">{PROFILE.location[lang]}</div>
            <div className="flex items-center gap-5 pt-2 md:justify-end">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-[#0070F2] dark:text-neutral-300 dark:hover:text-[#4DA3FF]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 hover:text-[#0070F2] dark:text-neutral-300 dark:hover:text-[#4DA3FF]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-sm text-neutral-500 sm:flex-row dark:border-neutral-800 dark:text-neutral-500">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex cursor-pointer items-center gap-1 text-neutral-500 transition-colors hover:text-[#0070F2] dark:hover:text-[#4DA3FF]"
          >
            <span>{footer.backToTop}</span>
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
