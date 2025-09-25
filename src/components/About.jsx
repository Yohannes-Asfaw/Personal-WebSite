import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { SkillsPills } from './SkillsPills';
import { personal, achievements, education } from '../data/resume';

function Counter({ value, suffix = '', prefix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1800;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export default function About() {
  const degree = education[0];

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionTitle
          eyebrow="Who I am"
          title="Building software with purpose"
          subtitle="A quick snapshot of my background, skills, and what drives my work."
        />

        <div className="about__layout">
          <motion.div
            className="about__main"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="about__text">{personal.summary}</p>
            <p className="about__text">{personal.summaryExtra}</p>

            <div className="about__edu">
              <span className="about__edu-label">Education</span>
              <p>
                <strong>{degree.degree}</strong> — {degree.school}
                {degree.gpa && <span className="about__edu-gpa"> · CGPA {degree.gpa}</span>}
              </p>
            </div>

            <SkillsPills />
          </motion.div>

          <motion.div
            className="about__metrics"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {achievements.map((stat, i) => (
              <div key={stat.label} className="metric-card" style={{ '--delay': `${i * 0.05}s` }}>
                <div className="metric-card__value">
                  <Counter value={stat.value} suffix={stat.suffix} prefix={stat.prefix || ''} />
                </div>
                <div className="metric-card__label">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
