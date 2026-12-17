import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Instagram, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile.js';
import { useTypewriter } from '../hooks/useTypewriter.js';
import Portrait from './Portrait.jsx';

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const typed = useTypewriter(profile.roles, useReducedMotion());

  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.p className="hero-name" {...rise(0)}>
            <strong>{profile.name}</strong>
            <span className="typed" aria-hidden="true">{typed}<i /></span>
            <span className="sr-only">{profile.roles.join(', ')}</span>
          </motion.p>
          <h1>
            {profile.headline.map((line, i) => (
              <motion.span key={line} {...rise(0.1 + i * 0.12)}>{line} </motion.span>
            ))}
          </h1>
          <motion.p className="hero-intro" {...rise(0.45)}>{profile.intro}</motion.p>
          <motion.div className="actions" {...rise(0.55)}>
            <a className="btn btn-primary" href="#work">Explore My Work <ArrowDown size={18} aria-hidden="true" /></a>
            <a className="btn btn-ghost" href="#contact">Contact Me <Mail size={18} aria-hidden="true" /></a>
          </motion.div>
          <motion.ul className="socials" {...rise(0.65)}>
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" />LinkedIn</a></li>
            {profile.instagram.map(({ handle, label, url }) => (
              <li key={url}>
                <a href={url} target="_blank" rel="noreferrer" aria-label={`Instagram, ${label}: ${handle}`}>
                  <Instagram size={18} aria-hidden="true" />{handle}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Portrait />
        </motion.div>
      </div>
    </section>
  );
}
