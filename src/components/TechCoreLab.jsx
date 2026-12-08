import { lazy, Suspense, useState } from 'react';
import { Cpu, Layers, Sparkles, X } from 'lucide-react';
import { TECH_CORE_CATEGORIES } from '../data/universeData';
import { SceneErrorBoundary } from './three/WebGLGuard';

const TechLabCanvas = lazy(() => import('./three/TechLabCanvas'));

export default function TechCoreLab({ webglSupported, reducedMotion }) {
  const [selectedCategory, setSelectedCategory] = useState(TECH_CORE_CATEGORIES[0]);

  return (
    <section id="skills" className="env-section">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="env-eyebrow">
            <Cpu size={14} />
            <span>Environment 02 // Technology Core</span>
          </div>
          <h2 className="env-title">
            AI <span className="gradient-holo">Laboratory &amp; Stack</span>
          </h2>
          <p className="env-lead">
            Click any orbiting 3D node or holographic station to inspect confirmed technical
            capabilities and project applications.
          </p>
        </div>

        <div className="techlab-layout">
          {/* Left Column: 3D Polyhedra Lab + Active Core Inspector */}
          <div className="techlab-left-col">
            <div className="holo-panel techlab-canvas-card">
              <div
                className="font-mono"
                style={{
                  position: 'absolute',
                  top: 14,
                  left: 16,
                  zIndex: 5,
                  fontSize: '0.7rem',
                  color: '#38BDF8',
                  background: 'rgba(8, 11, 24, 0.78)',
                  padding: '4px 10px',
                  borderRadius: 999,
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                }}
              >
                {webglSupported ? '3D LAB // DRAG TO ORBIT • CLICK NODE' : 'HOLOGRAPHIC TECH MATRIX'}
              </div>

              {webglSupported ? (
                <SceneErrorBoundary
                  fallback={
                    <div style={{ height: '100%', display: 'grid', placeItems: 'center', padding: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                      Interactive 3D Lab fallback active — select any station on the right to inspect details.
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div style={{ height: '100%', display: 'grid', placeItems: 'center', color: 'var(--text-secondary)' }}>
                        Loading 3D Core...
                      </div>
                    }
                  >
                    <TechLabCanvas
                      categories={TECH_CORE_CATEGORIES}
                      selectedId={selectedCategory?.id}
                      onSelect={setSelectedCategory}
                      reducedMotion={reducedMotion}
                    />
                  </Suspense>
                </SceneErrorBoundary>
              ) : (
                <div style={{ height: '100%', display: 'grid', placeItems: 'center', padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  Select any holographic technology station to inspect applied skills.
                </div>
              )}
            </div>

            {selectedCategory ? (
              <div
                className="holo-panel"
                role="region"
                aria-label="Selected technology details"
                style={{ borderColor: 'var(--border-glow)', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.75rem' }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.55rem' }}>
                    <div>
                      <div className="font-mono" style={{ fontSize: '0.7rem', color: '#38BDF8', fontWeight: 600 }}>
                        INSPECTOR // {selectedCategory.code}
                      </div>
                      <h3 className="font-display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                        {selectedCategory.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      className="btn-holo"
                      style={{ padding: '0.35rem 0.55rem' }}
                      onClick={() => setSelectedCategory(null)}
                      aria-label="Close technology detail panel"
                    >
                      <X size={15} />
                    </button>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.91rem' }}>
                    {selectedCategory.detailSummary}
                  </p>
                </div>

                <div
                  className="font-mono"
                  style={{
                    fontSize: '0.75rem',
                    color: '#93C5FD',
                    paddingTop: '0.65rem',
                    borderTop: '1px solid var(--border-glass)',
                  }}
                >
                  Applied in: {selectedCategory.appliedIn}
                </div>
              </div>
            ) : (
              <div
                className="holo-panel"
                style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '0.85rem' }}
              >
                <div>
                  <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', color: '#38BDF8', fontWeight: 600, marginBottom: '0.4rem' }}>
                    <Sparkles size={13} />
                    <span>CORE INSPECTOR READY</span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Select any 3D orbiting node above or click a Core station on the right to
                    inspect how each technology is applied in projects and internship work.
                  </p>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {TECH_CORE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className="btn-holo"
                      style={{ padding: '0.35rem 0.72rem', fontSize: '0.72rem' }}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      {cat.code}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Balanced 2x2 + Full-Width 5th Core Station */}
          <div className="techlab-stations-grid">
            {TECH_CORE_CATEGORIES.map((cat, idx) => {
              const isSelected = selectedCategory?.id === cat.id;
              const isFullSpan = idx === TECH_CORE_CATEGORIES.length - 1;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`holo-panel tech-station-btn ${isSelected ? 'selected' : ''} ${
                    isFullSpan ? 'tech-station-full' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: cat.accent, fontWeight: 600 }}>
                      {cat.code}
                    </span>
                    <Layers size={14} style={{ color: cat.accent }} />
                  </div>
                  <div className="font-display" style={{ fontSize: '1.02rem', fontWeight: 700 }}>
                    {cat.title}
                  </div>
                  <div className="chip-list">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="holo-chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
