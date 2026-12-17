import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/projects.js';
import ProjectDialog from './ProjectDialog.jsx';
import ProjectMedia from './ProjectMedia.jsx';
import Reveal from './Reveal.jsx';
import Section from './Section.jsx';

export default function Work() {
  const [selected, setSelected] = useState(null);

  return (
    <Section id="work" title="Featured creative work" intro="Posts, posters, reels and edits, each shown in the format it was made for.">
      <div className="projects">
        {projects.map((project) => (
          <Reveal as="article" className="project" key={project.id}>
            <div className="project-media"><ProjectMedia project={project} /></div>
            <div className="project-copy">
              <h3>{project.title}</h3>
              <p className="project-text">{project.description}</p>
              <ul className="tags">{project.tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}</ul>
              <button type="button" className="btn btn-ghost" aria-label={`View project: ${project.title}`} onClick={() => setSelected(project)}>
                View Project <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        ))}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </Section>
  );
}
