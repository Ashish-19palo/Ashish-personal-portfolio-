import { skillGroups } from '../data/skills.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Skills() {
  return (
    <Section id="skills" title="Skills and tools">
      <div className="skills-grid">
        {skillGroups.map(({ id, title, note, items }, i) => (
          <Reveal key={id} delay={(i % 3) * 0.06} className={`skill-slot skill-${id}`}>
            <article className="card skill-card">
              <h3>{title}{note && <span className="tag">{note}</span>}</h3>
              <ul>
                {items.map(({ icon, name }) => (
                  <li key={name}><span className="icon"><Icon name={icon} /></span>{name}</li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
