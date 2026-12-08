import { GraduationCap } from 'lucide-react';
import { EDUCATION_LIST } from '../data/universeData';

export default function EducationSection() {
  return (
    <section id="education" className="env-section band-alt">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="env-eyebrow">
            <GraduationCap size={14} />
            <span>Environment 05 // Academic Background</span>
          </div>
          <h2 className="env-title">
            Academic <span className="gradient-holo">Education</span>
          </h2>
          <p className="env-lead">
            Computer Science Engineering degree at Visvesvaraya Technological University along with
            Pre-University and Secondary distinction records.
          </p>
        </div>

        <div className="edu-grid">
          {EDUCATION_LIST.map((edu) => (
            <article
              key={edu.id}
              className="holo-panel"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.65rem' }}>
                  <span className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', fontWeight: 600 }}>
                    {edu.period}
                  </span>
                  <span
                    className="font-mono"
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.2rem 0.6rem',
                      borderRadius: 999,
                      background: 'rgba(37, 99, 235, 0.16)',
                      border: '1px solid rgba(56, 189, 248, 0.35)',
                      color: '#E0F2FE',
                      fontWeight: 600,
                    }}
                  >
                    {edu.score}
                  </span>
                </div>

                <h3 className="font-display" style={{ fontSize: '1.14rem', fontWeight: 700, lineHeight: 1.3, marginBottom: '0.45rem' }}>
                  {edu.degree}
                </h3>
                <div style={{ color: '#A78BFA', fontWeight: 600, fontSize: '0.9rem' }}>
                  {edu.institution}
                </div>
                <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--text-muted)', marginTop: 4 }}>
                  {edu.university}
                </div>
              </div>

              <div
                style={{
                  fontSize: '0.84rem',
                  color: 'var(--text-secondary)',
                  paddingTop: '0.75rem',
                  borderTop: '1px solid var(--border-glass)',
                }}
              >
                {edu.note}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
