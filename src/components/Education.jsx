import { motion } from 'framer-motion';
import { GraduationCap, BookOpen } from 'lucide-react';
import { education } from '../data/resume';

export default function Education() {
  return (
    <section className="section section--dark" id="education">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">Education</span>
          <h2 className="section-title">
            Academic <span className="text-gradient">Background</span>
          </h2>
        </motion.div>

        <div className="education__grid">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              className="edu-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="edu-card__icon">
                {i === 0 ? <GraduationCap size={28} /> : <BookOpen size={28} />}
              </div>
              <h3 className="edu-card__degree">{edu.degree}</h3>
              <p className="edu-card__school">
                {edu.school}
                {edu.note && <span className="edu-card__note"> — {edu.note}</span>}
              </p>
              <p className="edu-card__period">{edu.period}</p>
              {edu.gpa && <p className="edu-card__gpa">CGPA: {edu.gpa}</p>}
              {edu.courses && (
                <div className="edu-card__courses">
                  {edu.courses.map((c) => (
                    <span key={c} className="edu-card__course-tag">{c}</span>
                  ))}
                </div>
              )}
              {edu.highlights && (
                <ul className="edu-card__highlights">
                  {edu.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
