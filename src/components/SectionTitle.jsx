import { motion } from 'framer-motion';

export default function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  return (
    <motion.header
      className={`section-title section-title--${align}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {eyebrow && <span className="section-title__eyebrow">{eyebrow}</span>}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </motion.header>
  );
}
