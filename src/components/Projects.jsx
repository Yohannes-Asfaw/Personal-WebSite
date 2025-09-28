import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { projects } from '../data/resume';

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionTitle
          eyebrow="Portfolio"
          title="Selected projects"
          subtitle="A mix of production work, team projects, and things I've shipped end-to-end."
        />

        <div className="project-grid">
          {projects.map((project, i) => (
            <motion.article
              key={project.name}
              className={`project-card ${project.featured ? 'project-card--large' : ''}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
            >
              <div className="project-card__top">
                <span className="project-card__role">{project.role}</span>
                <ExternalLink size={16} className="project-card__icon" />
              </div>
              <h3 className="project-card__name">{project.name}</h3>
              <p className="project-card__desc">{project.description}</p>
              <div className="project-card__tech">
                {project.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
