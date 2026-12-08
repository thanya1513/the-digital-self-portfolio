import { motion } from 'framer-motion';
import { ArrowUpRight, Brain, FolderGit2, Github, MapPin, Mic } from 'lucide-react';
import { AVATAR_STATES, PROJECTS } from '../data/universeData';

const PROJECT_ICONS = {
  interviewsmitra: Mic,
  'landmark-recognition': MapPin,
  'mood-analyzer': Brain,
};

export default function InnovationHub({ onSelectProject }) {
  return (
    <section id="projects" className="env-section band-alt">
      <div className="container">
        <div style={{ marginBottom: '2.5rem' }}>
          <div className="env-eyebrow">
            <FolderGit2 size={14} />
            <span>Environment 03 // Innovation Hub</span>
          </div>
          <h2 className="env-title">
            Project <span className="gradient-holo">Exhibition Stations</span>
          </h2>
          <p className="env-lead">
            Holographic showcase of AI-powered applications and responsive web systems. Select any
            station to open its complete architecture and contribution breakdown.
          </p>
        </div>

        {/* Avatar Presenter Banner */}
        <motion.div
          className="holo-panel"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
            alignItems: 'center',
            marginBottom: '1.5rem',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <span className="font-mono" style={{ fontSize: '0.72rem', color: '#38BDF8', fontWeight: 600 }}>
              EXHIBITION GUIDE // {AVATAR_STATES.present.label.toUpperCase()}
            </span>
            <h3 className="font-display" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
              Applied AI &amp; Full-Stack Execution
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
              Each station presents verified engineering projects spanning full-stack LLM interview
              and MCQ generation systems (InterviewsMitra), Deep Learning computer vision (~93%
              landmark validation accuracy), and fine-tuned BERT NLP mood analysis.
            </p>
          </div>

          <div
            style={{
              maxWidth: 360,
              width: '100%',
              marginLeft: 'auto',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid var(--border-glow)',
              aspectRatio: '360 / 309',
            }}
          >
            <img
              src={AVATAR_STATES.present.image}
              alt="Thanya S presenting AI Build Innovate Transform"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
            />
          </div>
        </motion.div>

        {/* 3 Holographic Project Cards */}
        <div className="projects-hub-grid">
          {PROJECTS.map((project, idx) => {
            const Icon = PROJECT_ICONS[project.id] || FolderGit2;
            return (
              <motion.article
                key={project.id}
                className="holo-panel project-holo-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
                  <div className="project-holo-screen">
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      className="project-holo-img"
                      loading="lazy"
                    />
                    <div className="project-holo-scrim" />
                    <div className="project-holo-meta">
                      <span className="project-holo-icon" aria-hidden="true">
                        <Icon size={14} />
                      </span>
                      <span className="font-mono project-holo-badge">
                        {project.code} • {project.badge}
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono" style={{ fontSize: '0.72rem', color: '#A78BFA', marginBottom: 4 }}>
                      {project.subtitle}
                    </div>
                    <h3 className="font-display" style={{ fontSize: '1.22rem', fontWeight: 700, lineHeight: 1.25 }}>
                      {project.title}
                    </h3>
                  </div>

                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.91rem' }}>
                    {project.overview}
                  </p>

                  <div className="chip-list" style={{ marginTop: 0 }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="holo-chip">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.6rem',
                    paddingTop: '0.85rem',
                    borderTop: '1px solid var(--border-glass)',
                  }}
                >
                  <button
                    type="button"
                    className="btn-electric"
                    style={{ flex: 1 }}
                    onClick={() => onSelectProject(project)}
                  >
                    <span>Inspect Case Study</span>
                    <ArrowUpRight size={15} />
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-holo"
                    aria-label={`${project.title} GitHub`}
                  >
                    <Github size={15} />
                    <span>GitHub</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
