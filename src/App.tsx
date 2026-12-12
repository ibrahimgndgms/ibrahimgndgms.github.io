import { useCallback, useEffect, useState } from 'react';
import { ContactFooter } from './components/ContactFooter';
import { CvPreviewModal } from './components/CvPreviewModal';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStackSection } from './components/TechStackSection';
import { TimelineSection } from './components/TimelineSection';
import { CASE_STUDIES } from './data/portfolioData';
import type { Language, ProjectScreenshot } from './types/portfolio';

function parseProjectIdFromHash(): string | null {
  const hash = window.location.hash;
  const match = hash.match(/^#\/project\/([a-z0-9-]+)$/i);
  if (!match) return null;
  const exists = CASE_STUDIES.some((p) => p.id === match[1]);
  return exists ? match[1] : null;
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('sap_portfolio_lang');
    return saved === 'tr' ? 'tr' : 'en';
  });

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('sap_portfolio_theme');
    return saved === 'dark';
  });

  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    parseProjectIdFromHash()
  );

  const [cvPreviewOpen, setCvPreviewOpen] = useState(false);

  const [lightboxState, setLightboxState] = useState<{
    screenshots: ProjectScreenshot[];
    index: number | null;
  }>({ screenshots: [], index: null });

  const activeProject = activeProjectId
    ? CASE_STUDIES.find((p) => p.id === activeProjectId) ?? null
    : null;

  useEffect(() => {
    const onHashChange = () => {
      const id = parseProjectIdFromHash();
      setActiveProjectId(id);
      if (id) {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    localStorage.setItem('sap_portfolio_lang', lang);
    document.documentElement.lang = lang;
    if (activeProject) {
      document.title = `${activeProject.title[lang]} — İbrahim Gündoğmuş`;
    } else {
      document.title =
        lang === 'en'
          ? 'İbrahim Gündoğmuş — SAP ABAP & Cloud Developer'
          : 'İbrahim Gündoğmuş — SAP ABAP & Cloud Geliştirici';
    }
  }, [lang, activeProject]);

  useEffect(() => {
    localStorage.setItem('sap_portfolio_theme', darkMode ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  const handleSelectProject = useCallback((projectId: string) => {
    window.location.hash = `#/project/${projectId}`;
    setActiveProjectId(projectId);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleNavigateHome = useCallback(() => {
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    setActiveProjectId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (activeProjectId) {
        history.pushState(null, '', window.location.pathname + window.location.search);
        setActiveProjectId(null);
        requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 40);
        });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
    },
    [activeProjectId]
  );

  const handleOpenLightbox = (screenshots: ProjectScreenshot[], index: number) => {
    setLightboxState({ screenshots, index });
  };

  return (
    <div className="min-h-screen bg-white text-neutral-950 transition-colors dark:bg-[#0C0E12] dark:text-neutral-100">
      <Navbar
        lang={lang}
        onToggleLang={setLang}
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((prev) => !prev)}
        onNavigateSection={handleNavigateSection}
        onNavigateHome={handleNavigateHome}
      />

      {activeProject ? (
        <main>
          <ProjectDetailPage
            project={activeProject}
            lang={lang}
            onBack={() => handleNavigateSection('projects')}
            onSelectProject={handleSelectProject}
            onOpenLightbox={handleOpenLightbox}
          />
        </main>
      ) : (
        <main>
          <Hero
            lang={lang}
            onExploreProjects={() => handleNavigateSection('projects')}
            onOpenCvPreview={() => setCvPreviewOpen(true)}
          />
          <ProjectsSection lang={lang} onSelectProject={handleSelectProject} />
          <TechStackSection lang={lang} />
          <TimelineSection lang={lang} />
        </main>
      )}

      <ContactFooter lang={lang} onOpenCvPreview={() => setCvPreviewOpen(true)} />

      <CvPreviewModal
        open={cvPreviewOpen}
        lang={lang}
        onClose={() => setCvPreviewOpen(false)}
      />

      <Lightbox
        screenshots={lightboxState.screenshots}
        activeIndex={lightboxState.index}
        lang={lang}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(index) => setLightboxState((prev) => ({ ...prev, index }))}
      />
    </div>
  );
}

export default App;
