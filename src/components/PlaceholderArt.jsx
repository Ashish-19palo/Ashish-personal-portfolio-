/*
  Labelled stand-ins for work that has not been added yet. Each one is drawn in the
  true shape of its format, so a finished piece drops into the same composition.
*/
const Defs = () => (
  <defs>
    <linearGradient id="ph-a" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#c084fc" /><stop offset="1" stopColor="#6d28d9" /></linearGradient>
    <linearGradient id="ph-b" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4c1d95" /><stop offset="1" stopColor="#1e0a38" /></linearGradient>
    <linearGradient id="ph-c" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f3e8ff" /><stop offset="1" stopColor="#c084fc" /></linearGradient>
    <radialGradient id="ph-g"><stop stopColor="#a855f7" stopOpacity=".55" /><stop offset="1" stopColor="#a855f7" stopOpacity="0" /></radialGradient>
    <clipPath id="cp-post"><rect width="176" height="220" rx="10" /></clipPath>
    <clipPath id="cp-poster"><rect width="218" height="308" rx="4" /></clipPath>
    <clipPath id="cp-square"><rect width="250" height="250" rx="12" /></clipPath>
    <clipPath id="cp-reel"><rect width="174" height="310" rx="20" /></clipPath>
    <clipPath id="cp-video"><rect width="376" height="212" rx="10" /></clipPath>
    <clipPath id="cp-story"><rect width="126" height="224" rx="12" /></clipPath>
    <clipPath id="cp-banner"><rect width="300" height="120" rx="10" /></clipPath>
    <clipPath id="cp-sq2"><rect width="140" height="140" rx="10" /></clipPath>
  </defs>
);

const Lines = ({ x, y, widths, fill = '#fff', gap = 13, h = 6 }) =>
  widths.map((w, i) => <rect key={i} x={x} y={Number(y) + i * gap} width={w} height={h} rx={h / 2} fill={fill} opacity={i ? 0.6 : 0.95} />);

const Play = ({ x, y, r = 26 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#fff" />
    <path d={`M${-r * 0.28} ${-r * 0.42}v${r * 0.84}l${r * 0.72} ${-r * 0.42}z`} fill="#6d28d9" />
  </g>
);

const art = {
  post: (
    <>
      <g transform="translate(92 104) rotate(-7)"><rect width="176" height="220" rx="10" fill="url(#ph-b)" stroke="#7c3aed" /><circle cx="60" cy="80" r="34" fill="#7c3aed" /><Lines x="20" y="160" widths={[90, 60]} /></g>
      <g transform="translate(376 82) rotate(7)"><rect width="176" height="220" rx="10" fill="url(#ph-b)" stroke="#7c3aed" /><path d="M20 130 70 60l34 44 22-26 30 52z" fill="#7c3aed" /><Lines x="20" y="160" widths={[110, 70]} /></g>
      <g transform="translate(220 62) scale(1.14)"><g clipPath="url(#cp-post)"><rect width="176" height="220" fill="url(#ph-a)" /><circle cx="146" cy="44" r="78" fill="#e9d5ff" opacity=".9" /><path d="M0 150c50-40 120-30 176 16v54H0z" fill="#2e1065" /></g><Lines x="18" y="178" widths={[104, 72]} /></g>
    </>
  ),
  poster: (
    <g transform="translate(211 42)">
      <path d="M14 308 218 308 236 322H30z" fill="#05010a" opacity=".6" />
      <g clipPath="url(#cp-poster)">
        <rect width="218" height="308" fill="url(#ph-c)" />
        <circle cx="109" cy="128" r="84" fill="url(#ph-a)" />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="0" y={118 + i * 21} width="218" height={4 + i * 3} fill="#e0c3fd" />)}
        <path d="M0 238h218v70H0z" fill="#2e1065" />
      </g>
      <Lines x="20" y="254" widths={[150, 96]} gap={18} h={9} />
    </g>
  ),
  event: (
    <g transform="translate(195 60) scale(1.06)">
      <rect x="18" y="-16" width="214" height="60" rx="12" fill="#4c1d95" />
      <g clipPath="url(#cp-square)">
        <rect width="250" height="250" fill="#2e1065" />
        <path d="M60 0 0 190h110z" fill="#a855f7" opacity=".55" /><path d="M190 0 140 190h110z" fill="#c084fc" opacity=".55" /><path d="M125 0 60 190h130z" fill="#e9d5ff" opacity=".5" />
        <path d="M0 190h250v60H0z" fill="#1a0730" />
        {[14, 44, 74, 104, 134, 164, 194, 224].map((x, i) => <path key={x} d={`M${x - 16} 208c0-${22 + (i % 3) * 6} 32-${22 + (i % 3) * 6} 32 0z`} fill="#0d0416" />)}
      </g>
      <Lines x="75" y="86" widths={[100]} h={10} /><Lines x="93" y="106" widths={[64]} />
    </g>
  ),
  reel: (
    <g transform="translate(233 42)">
      <rect x="-70" y="36" width="130" height="232" rx="16" fill="url(#ph-b)" stroke="#5b21b6" /><rect x="114" y="36" width="130" height="232" rx="16" fill="url(#ph-b)" stroke="#5b21b6" />
      <g clipPath="url(#cp-reel)">
        <rect width="174" height="310" fill="url(#ph-a)" />
        <circle cx="87" cy="130" r="70" fill="#f3e8ff" opacity=".35" />
        <path d="M0 220c60-50 110 10 174-30v120H0z" fill="#2e1065" />
      </g>
      <rect width="174" height="310" rx="20" fill="none" stroke="#e9d5ff" strokeWidth="3" />
      <Play x="87" y="140" /><Lines x="18" y="256" widths={[92, 64]} />
      <rect x="18" y="290" width="138" height="4" rx="2" fill="#fff" opacity=".3" /><rect x="18" y="290" width="58" height="4" rx="2" fill="#fff" />
      {[176, 202, 228].map((y) => <circle key={y} cx="152" cy={y} r="8" fill="#fff" opacity=".85" />)}
    </g>
  ),
  video: (
    <g transform="translate(132 28)">
      <g clipPath="url(#cp-video)">
        <rect width="376" height="212" fill="url(#ph-a)" /><circle cx="270" cy="84" r="54" fill="#f3e8ff" />
        <path d="M0 160 90 80l70 70 60-46 156 108H0z" fill="#4c1d95" /><path d="M0 190c120-40 240-30 376 4v18H0z" fill="#1e0a38" />
      </g>
      <Play x="188" y="106" r="30" />
      <g transform="translate(-34 230)">
        <rect width="444" height="92" rx="10" fill="#1a0730" stroke="#5b21b6" />
        {[[12, 96], [112, 60], [176, 130], [310, 80]].map(([x, w]) => <rect key={x} x={x} y="14" width={w} height="26" rx="5" fill="url(#ph-a)" />)}
        {[[40, 70], [190, 100]].map(([x, w]) => <rect key={x} x={x} y="46" width={w} height="12" rx="4" fill="#e9d5ff" />)}
        <path d="M12 74h420" stroke="#a855f7" strokeWidth="10" strokeDasharray="3 4" />
        <path d="M222 4v84" stroke="#fff" strokeWidth="2" /><circle cx="222" cy="6" r="5" fill="#fff" />
      </g>
    </g>
  ),
  campaign: (
    <g transform="translate(100 62)">
      <g clipPath="url(#cp-story)"><rect width="126" height="270" fill="url(#ph-a)" /><circle cx="63" cy="92" r="46" fill="#f3e8ff" /><path d="M0 150h126v80H0z" fill="#2e1065" /></g>
      <Lines x="16" y="172" widths={[80, 56]} />
      <g transform="translate(140 0)"><g clipPath="url(#cp-banner)"><rect width="300" height="120" fill="url(#ph-a)" /><circle cx="236" cy="60" r="46" fill="#f3e8ff" /><path d="M0 0h150l-30 120H0z" fill="#2e1065" /></g><Lines x="18" y="44" widths={[88, 60]} /></g>
      <g transform="translate(140 134)"><g clipPath="url(#cp-sq2)"><rect width="140" height="140" fill="url(#ph-a)" /><circle cx="70" cy="52" r="32" fill="#f3e8ff" /><path d="M0 92h140v48H0z" fill="#2e1065" /></g><Lines x="16" y="106" widths={[70, 46]} /></g>
      <g transform="translate(294 134)"><rect width="146" height="90" rx="10" fill="url(#ph-b)" stroke="#7c3aed" /><circle cx="36" cy="45" r="18" fill="#c084fc" /><Lines x="66" y="36" widths={[60, 40]} /></g>
    </g>
  ),
};

export default function PlaceholderArt({ format, title, size }) {
  return (
    <div className="placeholder">
      <svg viewBox="0 0 640 400" role="img" aria-label={`Placeholder for ${title}`}>
        <Defs />
        <rect width="640" height="400" fill="#1a0730" />
        <ellipse cx="320" cy="210" rx="310" ry="220" fill="url(#ph-g)" />
        {art[format] ?? art.post}
      </svg>
      <span className="placeholder-tag">Placeholder: {size}</span>
    </div>
  );
}
