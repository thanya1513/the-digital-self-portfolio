import { motion } from 'framer-motion';
import { UserCheck } from 'lucide-react';
import { AVATAR_STATES, IDENTITY_PANELS } from '../data/universeData';

const IDENTITY_METRICS = [
  { label: 'B.E. CSE CGPA', value: '8.8 / 10' },
  { label: 'CNN Landmark Acc', value: '~93%' },
  { label: 'Hackverse 2025', value: '200+ Peers' },
  { label: 'Certifications', value: '5 Verified' },
];

export default function IdentityStation() {
  return (
    <section id="about" className="env-section band-alt">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="env-eyebrow">
            <UserCheck size={14} />
            <span>Environment 01 // Digital Identity</span>
          </div>
          <h2 className="env-title">
            Profile <span className="gradient-holo">Station</span>
          </h2>
          <p className="env-lead">
            Holographic identity modules detailing engineering background, academic credentials,
            technical interests, and leadership journey.
          </p>
        </div>

        <div className="identity-grid">
          {/* Avatar Companion Station (Stretches cleanly to match right panels) */}
          <motion.div
            className="holo-panel"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '1.15rem',
              height: '100%',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', fontWeight: 600 }}>
                AVATAR_STATES // ENGINEERING &amp; IDEATION
              </div>

              <div className="avatar-companion-grid">
                <div className="companion-thumb">
                  <img src={AVATAR_STATES.coding.image} alt="Thanya S coding AI solutions" />
                  <div style={{ padding: '0.7rem 0.8rem' }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{AVATAR_STATES.coding.label}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {AVATAR_STATES.coding.caption}
                    </div>
                  </div>
                </div>

                <div className="companion-thumb">
                  <img src={AVATAR_STATES.ideation.image} alt="Thanya S researching AI architecture" />
                  <div style={{ padding: '0.7rem 0.8rem' }}>
                    <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>{AVATAR_STATES.ideation.label}</div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--text-secondary)' }}>
                      {AVATAR_STATES.ideation.caption}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="identity-metrics-grid">
              {IDENTITY_METRICS.map((m) => (
                <div key={m.label} className="identity-metric-tile">
                  <div className="font-display" style={{ fontSize: '1.22rem', fontWeight: 700, color: '#38BDF8' }}>
                    {m.value}
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', marginTop: 2 }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div
              className="font-mono"
              style={{
                padding: '0.8rem 0.95rem',
                borderRadius: '12px',
                background: 'rgba(8, 11, 24, 0.7)',
                border: '1px solid var(--border-glass)',
                fontSize: '0.75rem',
                color: '#94A3B8',
              }}
            >
              STATUS: AI Full Stack Trainee @ Walkin Software Bharat Pvt. Ltd. • B.E. CSE (8.8 CGPA) • Hackverse 2025 Coordinator
            </div>
          </motion.div>

          {/* 4 Holographic Information Panels */}
          <div className="identity-panels-grid">
            {IDENTITY_PANELS.map((panel, idx) => (
              <motion.article
                key={panel.id}
                className="holo-panel"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
              >
                <div className="font-mono" style={{ fontSize: '0.7rem', color: '#38BDF8', fontWeight: 600, marginBottom: '0.45rem' }}>
                  {panel.code}
                </div>
                <h3 className="font-display" style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: '0.65rem' }}>
                  {panel.title}
                </h3>

                {panel.body && (
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.7 }}>
                    {panel.body}
                  </p>
                )}

                {panel.tags && (
                  <div className="chip-list" style={{ marginTop: 0 }}>
                    {panel.tags.map((tag) => (
                      <span key={tag} className="holo-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
