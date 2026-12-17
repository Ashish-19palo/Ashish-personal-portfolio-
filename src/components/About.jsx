import { about } from '../data/profile.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid">
        <Reveal className="about-copy">
          <p className="lead">{about.lead}</p>
          {about.paragraphs.map((text) => <p key={text}>{text}</p>)}
        </Reveal>
        <ul className="focus-list">
          {about.focus.map(({ icon, title, text }, i) => (
            <Reveal as="li" key={title} delay={i * 0.05}>
              <span className="icon"><Icon name={icon} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
