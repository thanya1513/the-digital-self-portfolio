import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  Code2,
  Globe,
} from 'lucide-react';
import { PROFILE } from '../../data/universeData';
import './WelcomeBook.css';

function DigitalGlobeHolo() {
  return (
    <div className="holo-widget holo-globe-widget" aria-hidden="true">
      <div className="holo-widget-head">
        <Globe size={12} style={{ color: '#38BDF8' }} />
        <span>GLOBAL AI MESH</span>
        <span className="holo-live-dot" />
      </div>
      <div className="holo-globe-orb">
        <svg viewBox="0 0 120 120" className="holo-globe-svg">
          <defs>
            <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0.38)" />
              <stop offset="68%" stopColor="rgba(37, 99, 235, 0.16)" />
              <stop offset="100%" stopColor="rgba(8, 11, 24, 0)" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="46" fill="url(#globeGlow)" stroke="#38BDF8" strokeOpacity="0.72" strokeWidth="1.25" />
          <ellipse cx="60" cy="60" rx="22" ry="46" fill="none" stroke="#38BDF8" strokeOpacity="0.48" strokeWidth="1" />
          <ellipse cx="60" cy="60" rx="38" ry="46" fill="none" stroke="#8B5CF6" strokeOpacity="0.42" strokeWidth="0.9" />
          <ellipse cx="60" cy="60" rx="46" ry="18" fill="none" stroke="#38BDF8" strokeOpacity="0.48" strokeWidth="1" />
          <ellipse cx="60" cy="40" rx="41" ry="11" fill="none" stroke="#38BDF8" strokeOpacity="0.3" strokeWidth="0.8" />
          <ellipse cx="60" cy="80" rx="41" ry="11" fill="none" stroke="#8B5CF6" strokeOpacity="0.3" strokeWidth="0.8" />
          <circle cx="38" cy="44" r="2.8" fill="#7DD3FC" />
          <circle cx="80" cy="52" r="2.9" fill="#C4B5FD" />
          <circle cx="56" cy="76" r="2.6" fill="#38BDF8" />
          <path d="M38 44 Q60 30 80 52 T56 76" fill="none" stroke="#7DD3FC" strokeWidth="1.15" strokeDasharray="3 3" />
        </svg>
        <div className="holo-globe-ring" />
      </div>
    </div>
  );
}

function NeuralBrainHolo() {
  return (
    <div className="holo-widget holo-brain-widget" aria-hidden="true">
      <div className="holo-widget-head">
        <Brain size={12} style={{ color: '#C4B5FD' }} />
        <span>NEURAL ENGINE</span>
        <span className="holo-live-dot" />
      </div>
      <svg viewBox="0 0 180 88" className="holo-brain-svg">
        <path
          d="M66 18 C46 18 34 30 34 45 C34 61 48 70 66 70 L86 70 L86 18 Z"
          fill="rgba(37, 99, 235, 0.16)"
          stroke="#38BDF8"
          strokeOpacity="0.72"
          strokeWidth="1.35"
        />
        <path
          d="M114 18 C134 18 146 30 146 45 C146 61 132 70 114 70 L94 70 L94 18 Z"
          fill="rgba(139, 92, 246, 0.16)"
          stroke="#A78BFA"
          strokeOpacity="0.72"
          strokeWidth="1.35"
        />
        <line x1="52" y1="34" x2="76" y2="44" stroke="#38BDF8" strokeOpacity="0.75" strokeWidth="1.1" />
        <line x1="76" y1="44" x2="58" y2="58" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.1" />
        <line x1="76" y1="44" x2="104" y2="38" stroke="#E0F2FE" strokeOpacity="0.8" strokeWidth="1.25" />
        <line x1="104" y1="38" x2="128" y2="54" stroke="#A78BFA" strokeOpacity="0.75" strokeWidth="1.1" />
        <line x1="104" y1="38" x2="124" y2="28" stroke="#A78BFA" strokeOpacity="0.65" strokeWidth="1.1" />
        <circle cx="52" cy="34" r="3.2" fill="#38BDF8" />
        <circle cx="76" cy="44" r="3.6" fill="#7DD3FC" />
        <circle cx="58" cy="58" r="2.8" fill="#38BDF8" />
        <circle cx="104" cy="38" r="3.6" fill="#C4B5FD" />
        <circle cx="128" cy="54" r="3.2" fill="#8B5CF6" />
        <circle cx="124" cy="28" r="2.8" fill="#C4B5FD" />
      </svg>
      <div className="holo-brain-meta">
        <span>CNN • NLP • GEN-AI • ACTIVE</span>
      </div>
    </div>
  );
}

function CodeTelemetryHolo() {
  return (
    <div className="holo-widget holo-code-widget" aria-hidden="true">
      <div className="holo-widget-head">
        <Code2 size={12} style={{ color: '#38BDF8' }} />
        <span>MODEL_PIPELINE.PY</span>
        <span className="holo-editor-dots">
          <i />
          <i />
          <i />
        </span>
      </div>
      <div className="holo-code-lines">
        <div>
          <span className="tok-kw">class</span> <span className="tok-fn">DigitalTwinAI</span>:
        </div>
        <div>
          &nbsp;&nbsp;&nbsp;&nbsp;stack = [<span className="tok-str">&apos;Python&apos;</span>, <span className="tok-str">&apos;ML&apos;</span>, <span className="tok-str">&apos;DL&apos;</span>]
        </div>
        <div>
          &nbsp;&nbsp;&nbsp;&nbsp;<span className="tok-kw">return</span> <span className="tok-fn">innovate</span>(vision, nlp)
        </div>
      </div>
    </div>
  );
}

function MlMetricsHolo() {
  return (
    <div className="holo-widget holo-ml-widget" aria-hidden="true">
      <div className="holo-widget-head">
        <Activity size={12} style={{ color: '#38BDF8' }} />
        <span>TRAINING CURVE</span>
      </div>
      <svg viewBox="0 0 156 54" className="holo-ml-svg">
        <defs>
          <linearGradient id="trainLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <polyline
          fill="none"
          stroke="rgba(148, 163, 184, 0.16)"
          strokeWidth="1"
          points="6,46 150,46"
        />
        <polyline
          fill="none"
          stroke="#8B5CF6"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          strokeDasharray="3 3"
          points="8,16 36,22 66,28 96,35 124,40 148,43"
        />
        <polyline
          className="holo-train-path"
          fill="none"
          stroke="url(#trainLineGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points="8,44 32,37 58,28 84,26 110,15 132,11 148,6"
        />
        <circle cx="148" cy="6" r="3.4" fill="#7DD3FC" />
      </svg>
      <div className="holo-ml-bars">
        <span style={{ width: '76%' }} />
        <span style={{ width: '93%' }} />
        <span style={{ width: '86%' }} />
      </div>
    </div>
  );
}

function WelcomeSurface({
  particles,
  pulsing,
  tilt = { x: 0, y: 0 },
  isClone = false,
  onPointerMove,
  onPointerLeave,
  onExplore,
  onSkip,
}) {
  return (
    <div
      className={`welcome-surface ${isClone ? 'is-clone' : ''}`}
      onMouseMove={isClone ? undefined : onPointerMove}
      onMouseLeave={isClone ? undefined : onPointerLeave}
    >
      <div className="welcome-rays" aria-hidden="true" />
      <div className="welcome-grid-veil" aria-hidden="true" />

      <div className="welcome-particles" aria-hidden="true">
        {particles.map((pt) => (
          <span
            key={pt.id}
            className={`welcome-particle ${pt.twinkle ? 'is-star' : ''}`}
            style={{
              left: pt.left,
              top: pt.top,
              width: pt.size,
              height: pt.size,
              '--dur': pt.dur,
              '--delay': pt.delay,
              '--dx': pt.dx,
              '--dy': pt.dy,
            }}
          />
        ))}
      </div>

      <div className="welcome-topbar">
        <div className="welcome-brand-tag">
          <BookOpen size={14} style={{ color: '#38BDF8' }} />
          <span>{PROFILE.brandTitle} // AI ENGINEER UNIVERSE</span>
        </div>

        <button
          type="button"
          className="welcome-skip-top"
          onClick={onSkip}
          tabIndex={isClone ? -1 : 0}
        >
          <span>SKIP INTRO →</span>
        </button>
      </div>

      <div className="welcome-stage">
        {/* LEFT SIDE: Welcome Content */}
        <div className="welcome-copy-col">
          <h1 className="welcome-heading">
            <span className="welcome-heading-top">WELCOME TO MY</span>
            <span className="welcome-heading-gradient">DIGITAL WORLD</span>
          </h1>

          <p className="welcome-subtitle">Where imagination meets innovation.</p>

          <div className="welcome-story-card">
            <p className="welcome-story-lead">Hello, Explorer!</p>
            <p>
              I&apos;m Thanya, an aspiring AI Engineer passionate about technology, creativity
              and building intelligent solutions.
            </p>
            <p>
              This isn&apos;t just a portfolio. It&apos;s a little universe filled with my ideas,
              skills, experiments, projects and professional journey.
            </p>
            <p>Every page has a story. Every project has a purpose.</p>
            <p className="welcome-story-prompt">Are you ready to explore?</p>
          </div>

          <div className="welcome-cta-row">
            <button
              type="button"
              className={`welcome-explore-btn ${pulsing ? 'is-pulsing' : ''}`}
              onClick={onExplore}
              disabled={pulsing}
              tabIndex={isClone ? -1 : 0}
            >
              <BookOpen size={17} />
              <span>{pulsing ? 'OPENING MY WORLD...' : "LET'S EXPLORE MY WORLD →"}</span>
            </button>

            <button
              type="button"
              className="welcome-skip-inline"
              onClick={onSkip}
              tabIndex={isClone ? -1 : 0}
            >
              SKIP INTRO →
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: Transparent 3D Avatar + Layered Elliptical Orbits + Futuristic AI Dashboards */}
        <div className="welcome-workstation-col">
          <div className="workstation-stage">
            <div className="workstation-halo-blue" aria-hidden="true" />
            <div className="workstation-halo-violet" aria-hidden="true" />

            {/* Back Layer Elliptical Orbital Rings (Behind Avatar z-index: 1) */}
            <div className="orbit-layer-back" aria-hidden="true">
              <div className="orbit-ellipse orbit-ellipse-1">
                <span className="orbit-node orbit-node-cyan" />
              </div>
              <div className="orbit-ellipse orbit-ellipse-2">
                <span className="orbit-node orbit-node-violet" />
              </div>
              <div className="orbit-ellipse orbit-ellipse-3" />
            </div>

            {/* Transparent Semi-Realistic 3D Avatar Layer (z-index: 3) */}
            <div className="workstation-hero-stage">
              <div
                className="workstation-avatar-wrap"
                style={{
                  transform: `perspective(1000px) rotateY(${tilt.x * 4.5}deg) rotateX(${-tilt.y * 3.5}deg)`,
                }}
              >
                <img
                  src="/ai-welcome-avatar.png"
                  alt={`${PROFILE.displayName} — AI Engineer Digital Twin`}
                  className="workstation-avatar-img"
                />
              </div>

              {/* Front Lower Arc Ribbons Passing Gracefully In Front of Lower Torso (z-index: 4, clear of face!) */}
              <div className="orbit-layer-front" aria-hidden="true">
                <div className="orbit-front-arc orbit-front-arc-cyan" />
                <div className="orbit-front-arc orbit-front-arc-violet" />
              </div>
            </div>

            {/* E. Avatar Status Bar Below Avatar */}
            <div className="workstation-desk" aria-hidden="true">
              <div className="workstation-desk-beam" />
              <div className="workstation-console-strip">
                <span>TWIN_CORE // {PROFILE.name}</span>
                <span>AI WORKSTATION READY</span>
              </div>
            </div>

            {/* Floating AI Dashboard Cards A-D */}
            <div className="workstation-hud-grid">
              <NeuralBrainHolo />
              <DigitalGlobeHolo />
              <CodeTelemetryHolo />
              <MlMetricsHolo />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function WelcomeBook({ reducedMotion, onEnterPortfolio }) {
  // Phases: 'idle' -> 'pulsing' -> 'primed' -> 'open' -> unmounts via onEnterPortfolio
  const [phase, setPhase] = useState('idle');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const overlayRef = useRef(null);
  const timersRef = useRef([]);

  const handlePointerMove = useCallback(
    (e) => {
      if (reducedMotion || phase !== 'idle') return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setTilt({ x: nx, y: ny });
    },
    [reducedMotion, phase]
  );

  const handlePointerLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
  }, []);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => clearAllTimers, [clearAllTimers]);

  const particles = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 5) % 96}%`,
        top: `${(i * 23 + 7) % 94}%`,
        size: 2 + (i % 4) * 1.3,
        twinkle: i % 3 === 0,
        dur: `${6.5 + (i % 6) * 1.6}s`,
        delay: `${-(i * 0.7)}s`,
        dx: `${(i % 2 === 0 ? 1 : -1) * (10 + (i % 4) * 5)}px`,
        dy: `${-(14 + (i % 5) * 6)}px`,
      })),
    []
  );

  const handleSkip = useCallback(() => {
    clearAllTimers();
    onEnterPortfolio?.();
  }, [clearAllTimers, onEnterPortfolio]);

  const handleExplore = useCallback(() => {
    if (phase !== 'idle') return;

    if (overlayRef.current) {
      overlayRef.current.scrollTop = 0;
    }

    if (reducedMotion) {
      setPhase('reduced-fading');
      timersRef.current.push(setTimeout(() => onEnterPortfolio?.(), 240));
      return;
    }

    setPhase('primed');

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setPhase('open');
      });
    });

    timersRef.current.push(
      setTimeout(() => {
        onEnterPortfolio?.();
      }, 1380)
    );
  }, [phase, reducedMotion, onEnterPortfolio]);

  const isSplitMounted = phase === 'primed' || phase === 'open';

  return (
    <div
      ref={overlayRef}
      className={`welcome-overlay ${isSplitMounted ? 'is-splitting' : ''} ${phase === 'reduced-fading' ? 'reduced-fading' : ''}`}
      role="region"
      aria-label="Welcome to Thanya S Digital World"
    >
      {!isSplitMounted && (
        <WelcomeSurface
          particles={particles}
          pulsing={phase === 'pulsing'}
          tilt={tilt}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onExplore={handleExplore}
          onSkip={handleSkip}
        />
      )}

      {isSplitMounted && (
        <div
          className={`welcome-split-stage ${phase === 'primed' ? 'is-primed' : 'is-open'}`}
          aria-hidden="true"
        >
          <div className="welcome-center-spine-glow" />

          <div className="welcome-book-half welcome-book-half-left">
            <div className="welcome-half-canvas">
              <WelcomeSurface particles={particles} pulsing isClone />
            </div>
            <div className="welcome-fold-shade-left" />
          </div>

          <div className="welcome-book-half welcome-book-half-right">
            <div className="welcome-half-canvas">
              <WelcomeSurface particles={particles} pulsing isClone />
            </div>
            <div className="welcome-fold-shade-right" />
          </div>
        </div>
      )}
    </div>
  );
}
