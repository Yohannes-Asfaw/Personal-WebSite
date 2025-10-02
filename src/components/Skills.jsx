import { motion } from 'framer-motion';
import { skills } from '../data/resume';

const categories = [
  { key: 'languages', title: 'Languages', color: '#00d4ff' },
  { key: 'frameworks', title: 'Frameworks & Libraries', color: '#a855f7' },
  { key: 'databases', title: 'Databases', color: '#22d3ee' },
  { key: 'soft', title: 'Core Strengths', color: '#f472b6' },
];

export default function Skills() {
  return (
    <section className="section section--dark" id="skills">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Skills</span>
          <h2 className="section-title">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
        </motion.div>

        <div className="skills__grid">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.key}
              className="skill-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="skill-card__header" style={{ '--accent': cat.color }}>
                <h3>{cat.title}</h3>
              </div>
              <div className="skill-card__tags">
                {skills[cat.key].map((skill, si) => (
                  <motion.span
                    key={skill}
                    className="skill-tag"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: ci * 0.1 + si * 0.03 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
