import { Briefcase, CheckCircle2, Headphones } from 'lucide-react';
import { AVATAR_STATES, EXPERIENCE_LIST } from '../data/universeData';

export default function ExperienceSection() {
  return (
    <section id="experience" className="env-section">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="env-eyebrow">
            <Briefcase size={14} />
            <span>Environment 04 // Work &amp; Internships</span>
          </div>
          <h2 className="env-title">
            Professional <span className="gradient-holo">Experience</span>
          </h2>
          <p className="env-lead">
            Industry experience and full-stack software engineering roles—structured to expand as
            new employee milestones are added.
          </p>
        </div>

        <div className="journey-split">
          <div className="journey-timeline">
            {EXPERIENCE_LIST.map((exp) => (
              <article
                key={exp.id}
                className="holo-panel"
                style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
              >
                <span className="milestone-node" aria-hidden="true" />

                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.55rem' }}>
                    <span className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', fontWeight: 600 }}>
                      {exp.period}
                    </span>
                    <span
                      className="font-mono"
                      style={{
                        fontSize: '0.7rem',
                        padding: '0.22rem 0.65rem',
                        borderRadius: 999,
                        background: 'rgba(37, 99, 235, 0.16)',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        color: '#E0F2FE',
                      }}
                    >
                      {exp.employmentType}
                    </span>
                  </div>

                  <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.25rem' }}>
                    {exp.role}
                  </h3>
                  <div style={{ color: '#A78BFA', fontWeight: 600, fontSize: '0.96rem', marginBottom: '1rem' }}>
                    {exp.organization}
                  </div>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {exp.points.map((pt, idx) => (
                      <li
                        key={idx}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', color: 'var(--text-secondary)', fontSize: '0.94rem' }}
                      >
                        <CheckCircle2 size={15} style={{ color: '#38BDF8', marginTop: 4, flexShrink: 0 }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="font-mono"
                  style={{
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-glass)',
                    fontSize: '0.74rem',
                    color: '#93C5FD',
                  }}
                >
                  {exp.stackLabel}
                </div>
              </article>
            ))}
          </div>

          <aside className="holo-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            <div style={{ flex: '1 1 320px', minHeight: 320, borderRadius: '16px', overflow: 'hidden', border: '1px solid var(--border-glow)' }}>
              <img
                src={AVATAR_STATES.focus.image}
                alt="Thanya S deep focus engineering"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 15%', display: 'block' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  <Headphones size={16} style={{ color: '#38BDF8' }} />
                  <span>{AVATAR_STATES.focus.label}</span>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  Building end-to-end AI applications at Walkin Software Bharat Pvt. Ltd. across
                  Python, Django REST Framework, React.js, relational databases, and LLM integration.
                </p>
              </div>

              <div className="identity-metrics-grid" style={{ marginTop: 0 }}>
                <div className="identity-metric-tile">
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: '#38BDF8', fontWeight: 600 }}>
                    CURRENT ROLE
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: 2 }}>
                    Walkin Software Bharat
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}>
                    Oct 2026 – Present
                  </div>
                </div>

                <div className="identity-metric-tile">
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: '#A78BFA', fontWeight: 600 }}>
                    INTERNSHIP
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, marginTop: 2 }}>
                    Besant Technologies
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.66rem', color: 'var(--text-secondary)' }}>
                    Feb 2026 – May 2026
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
