import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import ProjectMedia from './ProjectMedia.jsx';

export default function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog.open) dialog.showModal();
    document.documentElement.classList.add('locked');
    return () => document.documentElement.classList.remove('locked');
  }, []);

  const { title, description, tags, image, video, link, linkLabel } = project;
  const close = () => ref.current.close();

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => event.target === ref.current && close()}
    >
      <div className="dialog-body">
        <button type="button" className="dialog-close" aria-label="Close project" onClick={close}><X aria-hidden="true" /></button>
        <div className="dialog-media"><ProjectMedia project={project} playable /></div>
        <div className="dialog-copy">
          <h2 id="dialog-title">{title}</h2>
          <p>{description}</p>
          <ul className="tags">{tags.map((tag) => <li className="tag" key={tag}>{tag}</li>)}</ul>
          {!image && !video && <p className="muted">This is a placeholder. The finished piece will be added here soon.</p>}
          {link && (
            <a className="btn btn-primary" href={link} target="_blank" rel="noreferrer">
              {linkLabel || 'Open the live version'} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
