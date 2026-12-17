import { Trophy } from 'lucide-react';
import { achievements } from '../data/achievements.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

const prizes = achievements.filter((item) => item.rank);
const others = achievements.filter((item) => !item.rank);

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <div className="prizes">
        {prizes.map(({ rank, label, title, place }, i) => (
          <Reveal key={title} delay={i * 0.08}>
            <article className="card prize">
              <p className="prize-rank">{rank} <span>{label}</span></p>
              <h3>{title}</h3>
              {!title.includes(place) && <p>{place}</p>}
              <Trophy className="prize-mark" strokeWidth={1} aria-hidden="true" />
            </article>
          </Reveal>
        ))}
      </div>
      <ul className="wins">
        {others.map(({ icon, title, place }, i) => (
          <Reveal as="li" key={title} delay={(i % 2) * 0.06}>
            <span className="icon"><Icon name={icon} /></span>
            <div><h3>{title}</h3><p>{place}</p></div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
