import { Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data/profile.js';
import ContactForm from './ContactForm.jsx';
import Reveal from './Reveal.jsx';

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap contact-grid">
        <Reveal>
          <h2 id="contact-title">Let's Create Something Meaningful Together.</h2>
          <p className="contact-intro">
            I'm always interested in creative opportunities, digital marketing collaborations and projects
            where ideas can turn into impactful digital experiences.
          </p>
          <ul className="details">
            <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Phone size={20} aria-hidden="true" /><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
            <li><MapPin size={20} aria-hidden="true" /><span>{profile.location}</span></li>
          </ul>
          <div className="actions">
            <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" />LinkedIn</a>
            {profile.instagram.map(({ handle, label, url }) => (
              <a key={url} className="btn btn-ghost" href={url} target="_blank" rel="noreferrer" aria-label={`Instagram, ${label}: ${handle}`}>
                <Instagram size={18} aria-hidden="true" />{handle}
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </div>
    </section>
  );
}
