import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface CvPreviewModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function CvPreviewModal({ open, lang, onClose }: CvPreviewModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'CV Preview' : 'CV Önizleme'}
      onClick={onClose}
    >
      <div
        className="flex h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-[#11141B]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 px-4 py-3 sm:px-5 dark:border-neutral-800">
          <div className="flex min-w-0 items-center gap-2.5">
            <FileText className="h-4 w-4 shrink-0 text-[#0070F2] dark:text-[#4DA3FF]" />
            <span className="truncate font-mono text-xs font-medium text-neutral-800 sm:text-sm dark:text-neutral-200">
              {PROFILE.cvFileName}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`${PROFILE.cvPdfPath}?v=2`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-neutral-300 bg-white px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-400 hover:bg-neutral-50 sm:text-sm dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:border-neutral-600 dark:hover:bg-neutral-800"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {lang === 'en' ? 'Open in New Tab' : 'Yeni Sekmede Aç'}
              </span>
            </a>

            <a
              href={`${PROFILE.cvPdfPath}?v=2`}
              download={PROFILE.cvFileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0070F2] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#005BC5] sm:text-sm"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Download' : 'İndir'}</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
              aria-label={lang === 'en' ? 'Close CV preview' : 'CV önizlemeyi kapat'}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF Viewer */}
        <div className="relative flex-1 bg-[#F5F6F7] dark:bg-[#0C0E12]">
          <iframe
            src={`${PROFILE.cvPdfPath}?v=2#view=FitH`}
            title={lang === 'en' ? 'İbrahim Gündoğmuş CV PDF Preview' : 'İbrahim Gündoğmuş CV PDF Önizleme'}
            className="h-full w-full border-0"
          />
        </div>

        {/* Mobile / Browser Fallback Hint */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 bg-white px-4 py-2.5 text-xs text-neutral-500 sm:px-5 dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-400">
          <span>
            {lang === 'en'
              ? 'If the inline PDF preview does not display on your device, open it in a new tab or download directly.'
              : 'Önizleme cihazınızda görünmüyorsa yeni sekmede açabilir veya doğrudan PDF olarak indirebilirsiniz.'}
          </span>
          <a
            href={`${PROFILE.cvPdfPath}?v=2`}
            download={PROFILE.cvFileName}
            className="font-medium text-[#0070F2] hover:underline dark:text-[#4DA3FF]"
          >
            {lang === 'en' ? 'Direct download' : 'Doğrudan indir'}
          </a>
        </div>
      </div>
    </div>
  );
}
