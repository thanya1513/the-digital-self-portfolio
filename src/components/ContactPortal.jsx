import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Github, Linkedin, Mail, Phone, Radio } from 'lucide-react';
import { PROFILE } from '../data/universeData';

export default function ContactPortal({ onOpenResume, onNotify }) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onNotify?.(`Copied: ${PROFILE.email}`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onNotify?.(PROFILE.email);
    }
  };

  const handleCompose = (e) => {
    e.preventDefault();
    const subject = `Digital Self Portfolio Inquiry — ${form.name}`;
    const body = `Hi ${PROFILE.displayName},\n\n${form.message}\n\nBest regards,\n${form.name} (${form.email})`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    onNotify?.('Opening your default email client with your draft.');
  };

  return (
    <section id="contact" className="env-section band-alt">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="env-eyebrow">
            <Radio size={14} />
            <span>Environment 05 // Contact Portal</span>
          </div>
          <h2 className="env-title">
            Communication <span className="gradient-holo">Station</span>
          </h2>
          <p className="env-lead" style={{ fontSize: '1.08rem', color: '#E2E8F0' }}>
            &ldquo;{PROFILE.closingStatement}&rdquo;
          </p>
        </div>

        <div className="contact-portal-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div className="holo-panel" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img
                src="/ai-hero-portrait.jpg"
                alt={PROFILE.displayName}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  objectFit: 'cover',
                  objectPosition: 'top center',
                  border: '2px solid #38BDF8',
                  flexShrink: 0,
                }}
              />
              <div>
                <div className="font-display" style={{ fontWeight: 700, fontSize: '1.1rem' }}>
                  {PROFILE.name}
                </div>
                <div style={{ fontSize: '0.84rem', color: '#38BDF8' }}>{PROFILE.roleLine}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{PROFILE.location}</div>
              </div>
            </div>

            <button
              type="button"
              className="holo-panel"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.85rem',
                width: '100%',
                textAlign: 'left',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
              onClick={copyEmail}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', minWidth: 0 }}>
                <Mail size={18} style={{ color: '#38BDF8', flexShrink: 0 }} />
                <div style={{ minWidth: 0 }}>
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    EMAIL
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', wordBreak: 'break-all' }}>
                    {PROFILE.email}
                  </div>
                </div>
              </div>
              {copied ? <Check size={16} style={{ color: '#34D399' }} /> : <Copy size={16} style={{ color: 'var(--text-secondary)' }} />}
            </button>

            <div className="holo-panel" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Phone size={18} style={{ color: '#38BDF8', flexShrink: 0 }} />
                <div>
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                    PHONE
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{PROFILE.phone}</div>
                </div>
              </div>
              <button type="button" className="btn-holo" style={{ padding: '0.42rem 0.85rem', fontSize: '0.78rem' }} onClick={onOpenResume}>
                <Download size={13} />
                <span>Resume</span>
              </button>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="btn-holo" style={{ flex: 1 }}>
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn-holo" style={{ flex: 1 }}>
                <Github size={15} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="holo-panel">
            <h3 className="font-display" style={{ fontSize: '1.22rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              Direct Transmission
            </h3>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '1.1rem' }}>
              Opens your default email client pre-addressed to{' '}
              <span className="font-mono" style={{ color: '#38BDF8' }}>
                {PROFILE.email}
              </span>
              .
            </p>

            <form onSubmit={handleCompose} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.85rem' }}>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  className="portal-input"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  className="portal-input"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <textarea
                rows={4}
                required
                placeholder="Share details about AI or Full-Stack opportunities..."
                className="portal-input"
                style={{ resize: 'vertical' }}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />

              <button type="submit" className="btn-electric" style={{ width: '100%' }}>
                <span>Open Email Draft</span>
                <ExternalLink size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
