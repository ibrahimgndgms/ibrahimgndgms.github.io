import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Language, ProjectScreenshot } from '../types/portfolio';

interface LightboxProps {
  screenshots: ProjectScreenshot[];
  activeIndex: number | null;
  lang: Language;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  screenshots,
  activeIndex,
  lang,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % screenshots.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, screenshots.length, onClose, onChangeIndex]);

  if (activeIndex === null || !screenshots[activeIndex]) return null;

  const current = screenshots[activeIndex];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.tag[lang]}
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-[#11141B]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-3.5 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-neutral-900 dark:text-white">
              {current.tag[lang]}
            </span>
            <span className="font-mono text-sm text-neutral-400">
              {activeIndex + 1} / {screenshots.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-neutral-200 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-950 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            aria-label={lang === 'en' ? 'Close fullscreen preview' : 'Tam ekran önizlemeyi kapat'}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#F8F9FA] p-4 sm:p-6 dark:bg-[#0C0E12]">
          <img
            src={current.src}
            alt={current.caption[lang]}
            className="max-h-[70vh] w-auto rounded-lg border border-neutral-200 bg-white object-contain shadow-xs dark:border-neutral-800"
          />

          {screenshots.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + screenshots.length) % screenshots.length)
                }
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-sm transition-colors hover:border-[#0070F2] hover:text-[#0070F2] dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                aria-label={lang === 'en' ? 'Previous screenshot' : 'Önceki görsel'}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % screenshots.length)}
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-neutral-800 shadow-sm transition-colors hover:border-[#0070F2] hover:text-[#0070F2] dark:border-neutral-700 dark:bg-neutral-900 dark:text-white"
                aria-label={lang === 'en' ? 'Next screenshot' : 'Sonraki görsel'}
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="border-t border-neutral-200 bg-white px-5 py-4 text-[15px] leading-relaxed text-neutral-700 dark:border-neutral-800 dark:bg-[#11141B] dark:text-neutral-300">
          {current.caption[lang]}
        </div>
      </div>
    </div>
  );
}
