import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ArrowUp, Info } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroUniverse from './components/HeroUniverse';
import IdentityStation from './components/IdentityStation';
import TechCoreLab from './components/TechCoreLab';
import InnovationHub from './components/InnovationHub';
import ExperienceSection from './components/ExperienceSection';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import ContactPortal from './components/ContactPortal';
import RecruiterClassicView from './components/RecruiterClassicView';
import WelcomeBook from './components/welcome/WelcomeBook';
import { CertificateModal, ProjectModal, ResumeModal } from './components/Modals';
import { isWebGLAvailable, SceneErrorBoundary } from './components/three/WebGLGuard';
import { PROFILE } from './data/universeData';

const UniverseScene = lazy(() => import('./components/three/UniverseScene'));

const DEEP_LINK_SECTIONS = new Set([
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
  'contact',
]);

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
  'contact',
];

export default function App() {
  const [welcomeOpen, setWelcomeOpen] = useState(() => {
    const hashId = window.location.hash.replace('#', '');
    return !DEEP_LINK_SECTIONS.has(hashId);
  });
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [recruiterMode, setRecruiterMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [toast, setToast] = useState('');

  const [webglSupported, setWebglSupported] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
    const updateViewport = () => setIsMobile(window.innerWidth < 768);
    updateViewport();
    window.addEventListener('resize', updateViewport);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onMq);

    return () => {
      window.removeEventListener('resize', updateViewport);
      mq.removeEventListener?.('change', onMq);
    };
  }, []);

  const notify = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? '' : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedCert(null);
        setResumeOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(100, Math.max(0, (window.scrollY / docH) * 100)) : 0);

      let current = 'home';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.35) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [recruiterMode, welcomeOpen]);

  useEffect(() => {
    const htmlEl = document.documentElement;
    if (welcomeOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.height = '100dvh';
      htmlEl.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      document.body.style.height = '';
      htmlEl.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      document.body.style.height = '';
      htmlEl.style.overflow = '';
    };
  }, [welcomeOpen]);

  const handleEnterPortfolio = useCallback(() => {
    setWelcomeOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayWelcome = useCallback(() => {
    setSelectedProject(null);
    setSelectedCert(null);
    setResumeOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setWelcomeOpen(true);
  }, []);

  return (
    <>
      {welcomeOpen && (
        <WelcomeBook
          reducedMotion={reducedMotion}
          onEnterPortfolio={handleEnterPortfolio}
        />
      )}

      <div aria-hidden={welcomeOpen ? 'true' : undefined}>
        <div className="space-grid-overlay" aria-hidden="true" />

        {!recruiterMode && webglSupported && (
          <SceneErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <UniverseScene isMobile={isMobile} reducedMotion={reducedMotion} />
            </Suspense>
          </SceneErrorBoundary>
        )}

        <div className="progress-rail" aria-hidden="true">
          <div className="progress-fill" style={{ width: `${scrollPct}%` }} />
        </div>

        <Navbar
          activeSection={activeSection}
          scrolled={scrolled}
          recruiterMode={recruiterMode}
          onToggleRecruiterMode={() => {
            setRecruiterMode((m) => !m);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenResume={() => setResumeOpen(true)}
          onReplayWelcome={handleReplayWelcome}
        />

      <main className="universe-main">
        {recruiterMode ? (
          <RecruiterClassicView
            onExitClassic={() => setRecruiterMode(false)}
            onOpenResume={() => setResumeOpen(true)}
            onSelectProject={setSelectedProject}
            onSelectCertificate={setSelectedCert}
          />
        ) : (
          <>
            <HeroUniverse />
            <IdentityStation />
            <TechCoreLab webglSupported={webglSupported} reducedMotion={reducedMotion} />
            <InnovationHub onSelectProject={setSelectedProject} />
            <ExperienceSection />
            <EducationSection />
            <CertificationsSection onSelectCertificate={setSelectedCert} />
            <ContactPortal onOpenResume={() => setResumeOpen(true)} onNotify={notify} />
          </>
        )}
      </main>

      <footer
        style={{
          position: 'relative',
          zIndex: 2,
          background: 'rgba(8, 11, 24, 0.9)',
          borderTop: '1px solid var(--border-glass)',
          padding: '2rem 0',
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
            <img
              src="/ai-hero-portrait.jpg"
              alt={PROFILE.displayName}
              className="nav-avatar-thumb"
              style={{ width: 32, height: 32 }}
            />
            <span style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
              <strong style={{ color: 'var(--text-primary)' }}>{PROFILE.brandTitle}</strong> — {PROFILE.displayName}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <span className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {PROFILE.location} • © {new Date().getFullYear()}
            </span>
            <a href="#home" className="btn-holo" style={{ padding: '0.4rem 0.8rem', fontSize: '0.76rem' }}>
              <ArrowUp size={14} />
              <span>Top</span>
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CertificateModal certificate={selectedCert} onClose={() => setSelectedCert(null)} />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {toast && (
        <div className="toast-bar" role="status">
          <Info size={16} style={{ color: '#38BDF8' }} />
          <span>{toast}</span>
        </div>
      )}
      </div>
    </>
  );
}
