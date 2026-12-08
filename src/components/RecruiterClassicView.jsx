import { Download, ExternalLink, Mail, Sparkles } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PROFILE,
  PROJECTS,
  TECH_CORE_CATEGORIES,
} from '../data/universeData';

export default function RecruiterClassicView({ onExitClassic, onOpenResume, onSelectProject, onSelectCertificate }) {
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div className="recruiter-classic-sheet">
        <div
          className="holo-panel"
          style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img
              src="/ai-hero-portrait.jpg"
              alt={PROFILE.displayName}
              style={{ width: 64, height: 64, borderRadius: 14, objectFit: 'cover', objectPosition: 'top center', border: '2px solid #38BDF8' }}
            />
            <div>
              <h1 className="font-display" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
                {PROFILE.name}
              </h1>
              <div className="font-mono" style={{ fontSize: '0.8rem', color: '#38BDF8' }}>
                {PROFILE.roleLine} • {PROFILE.location}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                {PROFILE.email} | {PROFILE.phone}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button type="button" className="btn-electric" onClick={onOpenResume}>
              <Download size={15} />
              <span>Download Resume</span>
            </button>
            <button type="button" className="btn-holo" onClick={onExitClassic}>
              <Sparkles size={15} />
              <span>Return to 3D Universe</span>
            </button>
          </div>
        </div>

        <div className="holo-panel">
          <h2 className="font-display" style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#38BDF8' }}>
            Professional Summary
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{PROFILE.resumeSummary}</p>
        </div>

        <div className="holo-panel">
          <h2 className="font-display" style={{ fontSize: '1.15rem', marginBottom: '0.85rem', color: '#38BDF8' }}>
            Technical Skills
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
            {TECH_CORE_CATEGORIES.map((cat) => (
              <div key={cat.id} style={{ padding: '0.9rem', borderRadius: 12, background: 'rgba(8,11,24,0.65)', border: '1px solid var(--border-glass)' }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.45rem' }}>{cat.title}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{cat.skills.join(', ')}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="holo-panel">
          <h2 className="font-display" style={{ fontSize: '1.15rem', marginBottom: '0.85rem', color: '#38BDF8' }}>
            Experience
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {EXPERIENCE_LIST.map((exp) => (
              <div key={exp.id} style={{ padding: '0.9rem', borderRadius: 12, background: 'rgba(8,11,24,0.65)', border: '1px solid var(--border-glass)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: 4 }}>
                  <strong>{exp.role} — {exp.organization}</strong>
                  <span className="font-mono" style={{ color: '#38BDF8', fontSize: '0.78rem' }}>{exp.period} ({exp.employmentType})</span>
                </div>
                <ul style={{ paddingLeft: '1.15rem', color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
                  {exp.points.map((pt, idx) => <li key={idx}>{pt}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="holo-panel">
          <h2 className="font-display" style={{ fontSize: '1.15rem', marginBottom: '0.85rem', color: '#38BDF8' }}>
            Projects
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            {PROJECTS.map((p) => (
              <div key={p.id} style={{ padding: '1rem', borderRadius: 12, background: 'rgba(8,11,24,0.65)', border: '1px solid var(--border-glass)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                  <strong style={{ fontSize: '1rem' }}>
                    {p.title} ({p.subtitle})
                  </strong>
                  <button
                    type="button"
                    className="btn-holo"
                    style={{ padding: '0.3rem 0.75rem', fontSize: '0.76rem' }}
                    onClick={() => onSelectProject(p)}
                  >
                    <span>Case Study</span>
                    <ExternalLink size={12} />
                  </button>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>{p.overview}</p>
                <div className="font-mono" style={{ fontSize: '0.75rem', color: '#93C5FD' }}>
                  Contribution: {p.contribution}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="holo-panel">
          <h2 className="font-display" style={{ fontSize: '1.15rem', marginBottom: '0.85rem', color: '#38BDF8' }}>
            Education, Certifications &amp; Achievements
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginBottom: '1rem' }}>
            {EDUCATION_LIST.map((ed) => (
              <div key={ed.id} style={{ fontSize: '0.9rem' }}>
                <strong>{ed.degree}</strong> — {ed.institution} <span className="font-mono" style={{ color: '#38BDF8', fontSize: '0.78rem' }}>({ed.period} • {ed.score})</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', alignItems: 'center', marginBottom: '0.6rem', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            <strong style={{ marginRight: 4 }}>Certifications:</strong>
            {CERTIFICATIONS.map((c) => (
              <button
                key={c.id}
                type="button"
                className="holo-chip"
                style={{ cursor: 'pointer' }}
                onClick={() => onSelectCertificate?.(c)}
              >
                {c.title} ({c.issuer})
              </button>
            ))}
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            <strong>Achievements:</strong> {ACHIEVEMENTS.map((a) => a.title).join(' • ')}
          </div>
        </div>

        <div className="holo-panel" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <strong>Direct Contact:</strong> {PROFILE.email} • {PROFILE.phone}
          </div>
          <a href={`mailto:${PROFILE.email}`} className="btn-electric">
            <Mail size={15} />
            <span>Email {PROFILE.displayName}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
