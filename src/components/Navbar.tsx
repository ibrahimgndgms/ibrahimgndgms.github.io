import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE, UI_COPY } from '../data/portfolioData';
import type { Language } from '../types/portfolio';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  darkMode: boolean;
  onToggleTheme: () => void;
  onNavigateSection: (sectionId: string) => void;
  onNavigateHome: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  darkMode,
  onToggleTheme,
  onNavigateSection,
  onNavigateHome,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang].nav;

  const navLinks = [
    { id: 'projects', label: copy.projects },
    { id: 'tech-stack', label: copy.stack },
    { id: 'timeline', label: copy.timeline },
    { id: 'contact', label: copy.contact },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200/90 bg-white/95 backdrop-blur-sm transition-colors dark:border-neutral-800 dark:bg-[#0C0E12]/95">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-2 px-4 sm:px-8">
        <button
          type="button"
          onClick={onNavigateHome}
          className="group inline-flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-left focus:outline-none"
        >
          <img
            src="./favicon.svg?v=2"
            alt=""
            aria-hidden="true"
            className="h-7 w-7 shrink-0 rounded-md transition-transform group-hover:scale-[1.03]"
          />
          <span className="text-[15px] font-semibold tracking-tight text-neutral-950 transition-colors group-hover:text-[#0070F2] sm:text-base dark:text-neutral-100 dark:group-hover:text-[#4DA3FF]">
            {PROFILE.name}
          </span>
        </button>

        <nav className="hidden items-center gap-5 lg:gap-7 md:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="cursor-pointer text-[15px] font-medium whitespace-nowrap text-neutral-600 transition-colors hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <div
            className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-50 p-0.5 dark:border-neutral-800 dark:bg-neutral-900"
            role="group"
            aria-label={lang === 'en' ? 'Language switcher' : 'Dil seçimi'}
          >
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`cursor-pointer rounded px-2 py-1 text-xs font-medium transition-colors sm:px-2.5 sm:text-[13px] ${
                lang === 'en'
                  ? 'bg-white text-[#0070F2] shadow-2xs dark:bg-neutral-800 dark:text-[#4DA3FF]'
                  : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
              }`}
              aria-pressed={lang === 'en'}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('tr')}
              className={`cursor-pointer rounded px-2 py-1 text-xs font-medium transition-colors sm:px-2.5 sm:text-[13px] ${
                lang === 'tr'
                  ? 'bg-white text-[#0070F2] shadow-2xs dark:bg-neutral-800 dark:text-[#4DA3FF]'
                  : 'text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
              }`}
              aria-pressed={lang === 'tr'}
            >
              TR
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-950 sm:h-9 sm:w-9 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            aria-label={
              darkMode
                ? lang === 'en'
                  ? 'Switch to light mode'
                  : 'Açık temaya geç'
                : lang === 'en'
                  ? 'Switch to dark mode'
                  : 'Koyu temaya geç'
            }
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 sm:h-9 sm:w-9 md:hidden dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
            aria-label={lang === 'en' ? 'Toggle menu' : 'Menüyü aç/kapat'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden dark:border-neutral-800 dark:bg-[#0C0E12]">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="cursor-pointer rounded-md px-2 py-2.5 text-left text-[15px] font-medium text-neutral-700 hover:bg-neutral-100 dark:text-neutral-300 dark:hover:bg-neutral-900"
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
