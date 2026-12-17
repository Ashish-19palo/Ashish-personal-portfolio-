import { Award } from 'lucide-react';
import { certifications } from '../data/achievements.js';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications" className="tight">
      <ul className="certs">
        {certifications.map(({ title, issuer }, i) => (
          <Reveal as="li" key={title} delay={(i % 3) * 0.06}>
            <article className="card cert">
              <Award size={28} strokeWidth={1.5} aria-hidden="true" />
              <h3>{title}</h3>
              <p>{issuer}</p>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
