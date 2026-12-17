import { education } from '../data/achievements.js';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Education() {
  return (
    <Section id="education" title="Education" className="tight">
      <ol className="timeline">
        {education.map(({ school, course, period, current }) => (
          <Reveal as="li" key={school} className={current ? 'current' : undefined}>
            <p className="period">{period}</p>
            <div><h3>{school}</h3><p>{course}</p></div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
