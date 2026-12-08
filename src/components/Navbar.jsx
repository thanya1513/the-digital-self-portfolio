import { useState } from 'react';
import { BookOpen, Download, Home, Layers, Menu, Sparkles, X } from 'lucide-react';
import { PROFILE } from '../data/universeData';

const NAV_DESTINATIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  activeSection,
  scrolled,
  recruiterMode,
  onToggleRecruiterMode,
  onOpenResume,
  onReplayWelcome,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className={`nav-shell ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#home" className="nav-brand" aria-label="Go to Home">
          <img
            src="/ai-hero-portrait.jpg"
            alt={PROFILE.displayName}
            className="nav-avatar-thumb"
          />
          <div>
            <div className="font-display" style={{ fontWeight: 700, fontSize: '0.96rem', lineHeight: 1.1 }}>
              {PROFILE.brandTitle}
            </div>
            <div className="font-mono" style={{ fontSize: '0.66rem', color: '#38BDF8' }}>
              {PROFILE.displayName} • AI Universe
            </div>
          </div>
        </a>

        {!recruiterMode && (
          <nav className="nav-links" aria-label="Universe navigation">
            {NAV_DESTINATIONS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        <div className="nav-actions">
          <button
            type="button"
            className="mode-toggle-btn"
            onClick={onToggleRecruiterMode}
            title="Switch between 3D Universe and Recruiter Classic View"
          >
            {recruiterMode ? <Sparkles size={13} /> : <Layers size={13} />}
            <span>{recruiterMode ? '3D Universe' : 'Recruiter View'}</span>
          </button>

          <button
            type="button"
            className="btn-holo desktop-only"
            style={{ padding: '0.48rem 0.72rem', fontSize: '0.8rem' }}
            onClick={onReplayWelcome}
            title="Replay Welcome Book"
            aria-label="Replay Welcome Book"
          >
            <BookOpen size={14} />
          </button>

          <a
            href="#home"
            className="btn-holo desktop-only"
            style={{ padding: '0.48rem 0.85rem', fontSize: '0.8rem' }}
            onClick={() => {
              if (recruiterMode) onToggleRecruiterMode();
            }}
            aria-label="Home"
          >
            <Home size={14} />
          </a>

          <button
            type="button"
            className="btn-electric desktop-only"
            onClick={onOpenResume}
          >
            <Download size={15} />
            <span>Download Resume</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav className={`mobile-drawer ${mobileOpen ? 'open' : ''}`} aria-label="Mobile navigation">
        {!recruiterMode &&
          NAV_DESTINATIONS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        <button
          type="button"
          className="btn-holo"
          style={{ marginTop: '0.35rem', width: '100%' }}
          onClick={() => {
            setMobileOpen(false);
            onReplayWelcome?.();
          }}
        >
          <BookOpen size={15} />
          <span>Replay Welcome Book</span>
        </button>

        <button
          type="button"
          className="btn-electric"
          style={{ marginTop: '0.45rem', width: '100%' }}
          onClick={() => {
            setMobileOpen(false);
            onOpenResume();
          }}
        >
          <Download size={15} />
          <span>Download Resume</span>
        </button>
      </nav>
    </header>
  );
}
