import { ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <p>Designed &amp; Created by Ashish Palo.</p>
        <a className="text-link" href="#home">Back to top <ArrowUp size={18} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
