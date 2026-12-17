import { Clapperboard, Megaphone, Palette } from 'lucide-react';
import { profile } from '../data/profile.js';

export default function Portrait() {
  return (
    <div className="portrait">
      <div className="portrait-glow" aria-hidden="true" />
      <div className="orbit" aria-hidden="true" />
      <div className="portrait-frame">
        {profile.photo ? (
          <img src={profile.photo} alt={profile.name} width="640" height="800" fetchPriority="high" />
        ) : (
          <>
            <svg viewBox="0 0 320 400" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Placeholder for Ashish Palo's profile photo">
              <defs>
                <linearGradient id="pt-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#2a0f4d" /><stop offset="1" stopColor="#7c3aed" />
                </linearGradient>
                <radialGradient id="pt-sun">
                  <stop stopColor="#f0dcff" /><stop offset=".55" stopColor="#c084fc" /><stop offset="1" stopColor="#9333ea" />
                </radialGradient>
                <linearGradient id="pt-body" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#3b1470" /><stop offset=".6" stopColor="#150624" />
                </linearGradient>
              </defs>
              <rect width="320" height="400" fill="url(#pt-sky)" />
              <circle cx="178" cy="172" r="112" fill="url(#pt-sun)" />
              <path d="M18 400c4-74 44-104 106-114l72 0c62 10 102 40 106 114z" fill="url(#pt-body)" />
              <path d="M130 232h60v52c0 18-60 18-60 0z" fill="#1d0933" />
              <path d="M160 112c38 0 57 27 54 66-3 41-26 72-54 72s-51-31-54-72c-3-39 16-66 54-66z" fill="url(#pt-body)" />
              <path d="M102 176c-12-50 18-82 60-82 44 0 70 30 57 82-4-22-14-36-30-42-26 10-58 6-74-2-8 10-12 24-13 44z" fill="#0d0416" />
              <path d="M215 160c3 52-22 88-55 90 26-8 46-40 55-90z" fill="#d8b4fe" opacity=".75" />
              <path d="M196 286c62 10 102 40 106 114h-9c-6-66-40-98-97-108z" fill="#d8b4fe" opacity=".6" />
            </svg>
            <span className="placeholder-tag">Profile photo placeholder</span>
          </>
        )}
      </div>
      <span className="chip chip-a" aria-hidden="true"><Palette size={22} /></span>
      <span className="chip chip-b" aria-hidden="true"><Clapperboard size={22} /></span>
      <span className="chip chip-c" aria-hidden="true"><Megaphone size={22} /></span>
    </div>
  );
}
