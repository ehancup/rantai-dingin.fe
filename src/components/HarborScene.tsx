// Pemandangan pelabuhan saat senja (SVG), pengganti foto.
export default function HarborScene({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 130" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9fb7c4" />
          <stop offset=".55" stopColor="#e8c9a8" />
          <stop offset="1" stopColor="#f4d7b3" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f8f9c" />
          <stop offset="1" stopColor="#2f4f5c" />
        </linearGradient>
      </defs>
      <rect width="320" height="130" fill="url(#sky)" />
      <circle cx="230" cy="70" r="14" fill="#fbe6c8" opacity=".9" />
      <path d="M0 72 40 52l30 12 40-22 46 24 30-10 50 18 34-12 50 14v14H0Z" fill="#7d93a0" opacity=".7" />
      <rect y="78" width="320" height="52" fill="url(#sea)" />
      <rect x="0" y="92" width="150" height="6" fill="#2a3a40" />
      {[10, 40, 70, 100, 130].map((x) => <rect key={x} x={x} y="92" width="3" height="20" fill="#2a3a40" />)}
      {[{ x: 40, s: 1 }, { x: 95, s: 0.85 }, { x: 150, s: 0.7 }].map(({ x, s }) => (
        <g key={x} transform={`translate(${x} 70) scale(${s})`} fill="#1f2d33">
          <path d="M0 22h48l-6 10H6Z" />
          <rect x="14" y="10" width="16" height="12" />
          <rect x="22" y="-14" width="2" height="24" />
          <path d="M24-12 40 6H24Z" opacity=".6" />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${170 + i * 30} ${100 + i * 6}h40`} stroke="#fbe6c8" strokeOpacity=".35" strokeWidth="1.5" />
      ))}
    </svg>
  )
}