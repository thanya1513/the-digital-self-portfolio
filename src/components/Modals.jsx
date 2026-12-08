import { useEffect, useRef, useState } from 'react';
import { Award, ExternalLink, Lock, Printer, ShieldAlert, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PROFILE,
  PROJECTS,
  TECH_CORE_CATEGORIES,
} from '../data/universeData';

export function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <span className="font-mono" style={{ fontSize: '0.74rem', color: '#38BDF8', display: 'block', marginBottom: 4 }}>
              {project.code} • {project.subtitle} • {project.badge}
            </span>
            <h2 className="font-display" style={{ fontSize: '1.65rem', fontWeight: 700 }}>
              {project.title}
            </h2>
          </div>

          <button type="button" className="btn-holo" style={{ padding: '0.42rem 0.65rem' }} onClick={onClose} aria-label="Close project modal">
            <X size={16} />
          </button>
        </div>

        {project.image && (
          <div className="modal-project-preview">
            <img src={project.image} alt={project.imageAlt || project.title} />
          </div>
        )}

        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{project.overview}</p>

        <div className="case-grid">
          <div className="case-cell">
            <div className="font-mono" style={{ fontSize: '0.7rem', color: '#38BDF8', marginBottom: 4 }}>
              PROBLEM STATEMENT
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{project.problem}</p>
          </div>

          <div className="case-cell">
            <div className="font-mono" style={{ fontSize: '0.7rem', color: '#38BDF8', marginBottom: 4 }}>
              SOLUTION
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{project.solution}</p>
          </div>

          <div className="case-cell">
            <div className="font-mono" style={{ fontSize: '0.7rem', color: '#A78BFA', marginBottom: 4 }}>
              ARCHITECTURE
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{project.architecture}</p>
          </div>

          <div className="case-cell">
            <div className="font-mono" style={{ fontSize: '0.7rem', color: '#A78BFA', marginBottom: 4 }}>
              INDIVIDUAL CONTRIBUTION
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{project.contribution}</p>
          </div>
        </div>

        <div className="case-cell" style={{ marginBottom: '1.15rem' }}>
          <div className="font-mono" style={{ fontSize: '0.7rem', color: '#38BDF8', marginBottom: 4 }}>
            VERIFIED OUTCOMES
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{project.outcomes}</p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.85rem', paddingTop: '1rem', borderTop: '1px solid var(--border-glass)' }}>
          <div className="chip-list" style={{ marginTop: 0 }}>
            {project.stack.map((t) => (
              <span key={t} className="holo-chip">
                {t}
              </span>
            ))}
          </div>

          <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-electric">
            <span>GitHub Repository</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ResumeModal({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-panel printable-resume" onClick={(e) => e.stopPropagation()}>
        <div
          className="no-print"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '0.9rem',
            marginBottom: '1.2rem',
            borderBottom: '1px solid var(--border-glass)',
          }}
        >
          <span className="font-mono" style={{ fontSize: '0.75rem', color: '#38BDF8', fontWeight: 600 }}>
            RESUME // {PROFILE.name} — PRINT OR SAVE PDF
          </span>
          <div style={{ display: 'flex', gap: '0.55rem' }}>
            <button type="button" className="btn-electric" onClick={() => window.print()}>
              <Printer size={14} />
              <span>Print / Save PDF</span>
            </button>
            <button type="button" className="btn-holo" style={{ padding: '0.42rem 0.65rem' }} onClick={onClose} aria-label="Close resume modal">
              <X size={16} />
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div style={{ borderBottom: '1px solid var(--border-glass)', paddingBottom: '0.85rem' }}>
            <h2 className="font-display" style={{ fontSize: '1.85rem', fontWeight: 700 }}>
              {PROFILE.name}
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
            </p>
          </div>

          <div>
            <h3 className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', marginBottom: 4 }}>
              PROFESSIONAL SUMMARY
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{PROFILE.resumeSummary}</p>
          </div>

          <div>
            <h3 className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', marginBottom: 4 }}>
              TECHNICAL SKILLS
            </h3>
            {TECH_CORE_CATEGORIES.map((c) => (
              <div key={c.id} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 3 }}>
                <strong style={{ color: 'var(--text-primary)' }}>{c.title}:</strong> {c.skills.join(', ')}
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', marginBottom: 4 }}>
              EXPERIENCE
            </h3>
            {EXPERIENCE_LIST.map((exp) => (
              <div key={exp.id} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
                <strong style={{ color: 'var(--text-primary)' }}>{exp.role}</strong> — {exp.organization} ({exp.period} • {exp.employmentType})
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', marginBottom: 4 }}>
              PROJECTS
            </h3>
            {PROJECTS.map((p) => (
              <div key={p.id} style={{ marginBottom: 8 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                  {p.title} ({p.subtitle})
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{p.overview}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', marginBottom: 4 }}>
              EDUCATION
            </h3>
            {EDUCATION_LIST.map((ed) => (
              <div key={ed.id} style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
                <strong style={{ color: 'var(--text-primary)' }}>{ed.degree}</strong> — {ed.institution} ({ed.period} • {ed.score})
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', marginBottom: 4 }}>
              CERTIFICATIONS &amp; ACHIEVEMENTS
            </h3>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: 4 }}>
              {CERTIFICATIONS.map((c) => `${c.title} – ${c.issuer}`).join(' • ')}
            </div>
            <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
              {ACHIEVEMENTS.map((a) => a.title).join(' • ')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificateModal({ certificate, onClose }) {
  const canvasRef = useRef(null);
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    if (!certificate) return undefined;

    const blockKeys = (e) => {
      const key = e.key?.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && ['s', 'p', 'c', 'u'].includes(key)) {
        e.preventDefault();
      }
    };
    window.addEventListener('keydown', blockKeys);

    setImageReady(false);
    if (!certificate.certificateImage) {
      return () => window.removeEventListener('keydown', blockKeys);
    }

    let cancelled = false;
    const img = new Image();
    img.onload = () => {
      if (cancelled || !canvasRef.current) return;
      const canvas = canvasRef.current;
      canvas.width = img.naturalWidth || 1200;
      canvas.height = img.naturalHeight || 850;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      // Use a neutral white sheet base only behind transparent pixels;
      // opaque original backgrounds (cream, blue, dark, white, etc.) are drawn 1:1 untouched.
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      setImageReady(true);
    };
    img.onerror = () => {
      if (!cancelled) setImageReady(false);
    };
    img.src = certificate.certificateImage;

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', blockKeys);
    };
  }, [certificate]);

  if (!certificate) return null;

  const stopAction = (e) => {
    e.preventDefault();
    return false;
  };

  const hasOriginalScan = Boolean(certificate.certificateImage);

  return (
    <div
      className="modal-backdrop cert-protected-modal"
      onClick={onClose}
      onContextMenu={stopAction}
      onCopy={stopAction}
      role="dialog"
      aria-modal="true"
      aria-label={`${certificate.title} Read-Only Certificate`}
    >
      <div
        className="modal-panel"
        style={{ maxWidth: 920 }}
        onClick={(e) => e.stopPropagation()}
        onContextMenu={stopAction}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.8rem',
            marginBottom: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <div
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.73rem',
                color: '#38BDF8',
                fontWeight: 600,
              }}
            >
              <Lock size={13} />
              <span>READ-ONLY CERTIFICATE VIEWER • DOWNLOADS DISABLED</span>
            </div>
            <h2 className="font-display" style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 4 }}>
              {certificate.title} — {certificate.issuer}
            </h2>
          </div>

          <button
            type="button"
            className="btn-holo"
            style={{ padding: '0.42rem 0.65rem' }}
            onClick={onClose}
            aria-label="Close certificate viewer"
          >
            <X size={16} />
          </button>
        </div>

        {hasOriginalScan ? (
          <div
            className="cert-protected-stage cert-protected-stage--original"
            onContextMenu={stopAction}
            onDragStart={stopAction}
            onCopy={stopAction}
          >
            <canvas
              ref={canvasRef}
              className="cert-canvas"
              style={{ opacity: imageReady ? 1 : 0 }}
            />
            <div
              className="cert-shield-overlay"
              onContextMenu={stopAction}
              onDragStart={stopAction}
              aria-hidden="true"
            />
          </div>
        ) : (
          <div
            className="cert-protected-stage"
            onContextMenu={stopAction}
            onDragStart={stopAction}
            onCopy={stopAction}
            style={{
              padding: '2.4rem 1.75rem',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '0.85rem',
            }}
          >
            <span
              style={{
                width: 52,
                height: 52,
                borderRadius: 14,
                background: 'rgba(37, 99, 235, 0.14)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                color: '#38BDF8',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Award size={24} />
            </span>
            <div className="font-mono" style={{ fontSize: '0.76rem', color: '#38BDF8' }}>
              {certificate.issuer} • {certificate.category || 'Verified Credential'}
            </div>
            <h3 className="font-display" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
              {certificate.title}
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: 540 }}>
              Holder: <strong style={{ color: 'var(--text-primary)' }}>{PROFILE.name}</strong>.
              Original certificate image has not been uploaded to this portfolio yet, so no synthetic
              graphic is displayed.
            </p>
            <div
              className="font-mono"
              style={{
                fontSize: '0.72rem',
                color: 'var(--text-muted)',
                padding: '0.45rem 0.85rem',
                borderRadius: 999,
                border: '1px solid var(--border-glass)',
                background: 'rgba(16, 23, 42, 0.72)',
              }}
            >
              Ready to display original scan from public/certificates/{certificate.id}.jpg
            </div>
          </div>
        )}

        <div
          className="font-mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.6rem',
            marginTop: '0.95rem',
            fontSize: '0.72rem',
            color: 'var(--text-muted)',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <ShieldAlert size={13} style={{ color: '#38BDF8' }} />
            <span>Protected view: right-click, save, print, and direct file access disabled.</span>
          </span>
          <span>Holder: {PROFILE.name}</span>
        </div>
      </div>
    </div>
  );
}
