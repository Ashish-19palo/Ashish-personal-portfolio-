import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/experience.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Experience() {
  return (
    <Section id="experience" title="Experience" intro="Leading social media and design for two student clubs, plus time spent writing Python.">
      <div className="exp-grid">
        {experience.map(({ role, org, period, icon, points, link }, i) => (
          <Reveal key={org} delay={i * 0.08} className="exp-slot">
            <article className="card exp-card">
              <span className="icon icon-lg"><Icon name={icon} size={26} /></span>
              <div className="exp-title">
                <h3>{org}</h3>
                <p>{role}</p>
                {period && <p className="muted">{period}</p>}
              </div>
              <ul className="points">{points.map((point) => <li key={point}>{point}</li>)}</ul>
              {link && (
                <a className="text-link" href={link.url} target="_blank" rel="noreferrer">
                  {link.label} on Instagram <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
