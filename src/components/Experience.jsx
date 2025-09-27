import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from './SectionTitle';
import { experience } from '../data/resume';

const topJobs = experience.slice(0, 6);

export default function Experience() {
  const [active, setActive] = useState(0);
  const job = topJobs[active];

  return (
    <section className="section section--alt" id="experience">
      <div className="container">
        <SectionTitle
          eyebrow="Career"
          title="Experience & roles"
          subtitle="Places I've contributed as a developer, from internships to full-time work."
        />

        <div className="exp-panel">
          <div className="exp-panel__tabs" role="tablist">
            {topJobs.map((item, i) => (
              <button
                key={`${item.company}-${item.title}`}
                role="tab"
                aria-selected={active === i}
                className={`exp-panel__tab ${active === i ? 'exp-panel__tab--active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="exp-panel__tab-company">{item.company}</span>
                <span className="exp-panel__tab-role">{item.title}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className="exp-panel__body"
              role="tabpanel"
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="exp-panel__meta">
                <h3 className="exp-panel__title">{job.title}</h3>
                <p className="exp-panel__company">{job.company}</p>
                <div className="exp-panel__tags">
                  <span>{job.period}</span>
                  <span>{job.type}</span>
                </div>
              </div>
              <ul className="exp-panel__list">
                {job.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
