import { Award, BadgeCheck, Eye, Lock, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/universeData';

export default function CertificationsSection({ onSelectCertificate }) {
  return (
    <section id="certifications" className="env-section">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="env-eyebrow">
            <Award size={14} />
            <span>Environment 06 // Credentials &amp; Honors</span>
          </div>
          <h2 className="env-title">
            Certifications &amp; <span className="gradient-holo">Achievements</span>
          </h2>
          <p className="env-lead">
            Verified industry certifications from IBM, Microsoft, Deloitte, and Udemy alongside
            national-level hackathon coordination and academic honors. Select any certificate to inspect
            it in protected read-only view.
          </p>
        </div>

        <div className="certs-strip" style={{ marginTop: 0, marginBottom: '1.5rem' }}>
          {CERTIFICATIONS.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="holo-panel cert-card-btn"
              onClick={() => onSelectCertificate?.(cert)}
              aria-label={`View ${cert.title} certificate by ${cert.issuer} (read-only)`}
            >
              <div>
                <div
                  className="font-mono"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.74rem', color: '#38BDF8', fontWeight: 600 }}
                >
                  <BadgeCheck size={14} />
                  <span>{cert.issuer}</span>
                </div>
                <h3 className="font-display" style={{ fontSize: '0.98rem', fontWeight: 700, marginTop: '0.5rem' }}>
                  {cert.title}
                </h3>
              </div>
              <div className="cert-card-footer font-mono">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Eye size={12} />
                  <span>View Certificate</span>
                </span>
                <Lock size={12} aria-hidden="true" />
              </div>
            </button>
          ))}
        </div>

        <div className="achievements-grid">
          {ACHIEVEMENTS.map((item) => {
            const interactive = Boolean(item.hasCertificate && onSelectCertificate);
            const CardTag = interactive ? 'button' : 'article';
            return (
              <CardTag
                key={item.id}
                type={interactive ? 'button' : undefined}
                className={`holo-panel ${interactive ? 'cert-achievement-btn' : ''}`}
                style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', textAlign: 'left' }}
                onClick={
                  interactive
                    ? () =>
                        onSelectCertificate({
                          id: item.id,
                          title: item.title,
                          issuer: item.issuer || 'Hackverse 2025',
                          category: item.badge || 'Certificate of Appreciation',
                          certificateImage: item.certificateImage || null,
                        })
                    : undefined
                }
              >
                <span
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: 'rgba(139, 92, 246, 0.16)',
                    border: '1px solid rgba(139, 92, 246, 0.35)',
                    color: '#C4B5FD',
                    display: 'grid',
                    placeItems: 'center',
                    flexShrink: 0,
                  }}
                >
                  {item.id === 'hackverse-2025' ? <Trophy size={19} /> : <Award size={19} />}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <h3 className="font-display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>
                      {item.title}
                    </h3>
                    <span className="font-mono" style={{ fontSize: '0.7rem', color: '#38BDF8', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      {interactive && <Lock size={11} />}
                      <span>{item.badge}</span>
                    </span>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.91rem' }}>
                    {item.detail}
                  </p>
                </div>
              </CardTag>
            );
          })}
        </div>
      </div>
    </section>
  );
}
