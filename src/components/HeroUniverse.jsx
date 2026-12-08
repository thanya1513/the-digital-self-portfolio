import { motion } from 'framer-motion';
import { ArrowDownRight, FolderGit2, Github, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/universeData';
import AvatarCompanion from './AvatarCompanion';

export default function HeroUniverse() {
  return (
    <section id="home" className="entrance-section">
      <div className="container">
        <div className="entrance-grid">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="env-eyebrow">
              <span>{PROFILE.brandTitle}</span>
              <span>•</span>
              <span>{PROFILE.location}</span>
            </div>

            <h1 className="entrance-name gradient-holo">{PROFILE.name}</h1>

            <div className="entrance-role">{PROFILE.roleLine}</div>

            <h2 className="entrance-headline">{PROFILE.headline}</h2>

            <p className="entrance-desc">{PROFILE.heroDescription}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '1.65rem' }}>
              <a href="#about" className="btn-electric">
                <span>ENTER MY UNIVERSE</span>
                <ArrowDownRight size={17} />
              </a>

              <a href="#projects" className="btn-holo">
                <FolderGit2 size={16} />
                <span>EXPLORE PROJECTS</span>
              </a>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-holo"
                style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
                aria-label="GitHub Profile"
              >
                <Github size={15} />
                <span>GitHub</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-holo"
                style={{ padding: '0.45rem 0.95rem', fontSize: '0.82rem' }}
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>

            <a href="#about" className="scroll-indicator" aria-label="Scroll to Digital Identity">
              <span className="scroll-mouse" aria-hidden="true">
                <span className="scroll-wheel" />
              </span>
              <span>Scroll to Explore Environments</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <AvatarCompanion mode="entrance" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
