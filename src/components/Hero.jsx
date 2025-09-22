import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Scene3D from './Scene3D';
import { GitHubIcon, LinkedInIcon } from './SocialIcons';
import { personal } from '../data/resume';

const socials = [
  { icon: GitHubIcon, href: personal.links.github, label: 'GitHub' },
  { icon: LinkedInIcon, href: personal.links.linkedin, label: 'LinkedIn' },
];

export default function Hero() {
  const [first, ...rest] = personal.name.split(' ');

  return (
    <section className="hero" id="home">
      <div className="hero__bg" aria-hidden="true" />

      <div className="container hero__layout">
        <div className="hero__content">
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="hero__badge-dot" />
            Open to opportunities · {personal.title}
          </motion.div>

          <motion.h1
            className="hero__name"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="hero__name-accent">{first}</span>
            <br />
            {rest.join(' ')}
          </motion.h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            I design and ship full-stack &amp; mobile software — from Go and Node APIs
            to React and Flutter interfaces built for real users and real scale.
          </motion.p>

          <motion.div
            className="hero__actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <a href="#projects" className="btn btn--primary">
              See my work
              <ArrowRight size={16} />
            </a>
            <a href="#contact" className="btn btn--ghost">Contact me</a>
          </motion.div>

          <motion.div
            className="hero__socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            {socials.map(({ icon: Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <Icon size={18} />
              </a>
            ))}
            <a href={`mailto:${personal.email}`} className="hero__email">
              {personal.email}
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <div className="hero__canvas">
            <Canvas
              camera={{ position: [0, 0, 5.5], fov: 45 }}
              dpr={[1, 1.5]}
              gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            >
              <Suspense fallback={null}>
                <Scene3D />
              </Suspense>
            </Canvas>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
