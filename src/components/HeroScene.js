// Layered hills and a lake, drawn as SVG (no photo needed)
export default function HeroScene() {
  return (
    <svg viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#CFE6E4" />
          <stop offset="1" stopColor="#F6EFE0" />
        </linearGradient>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3C93B0" />
          <stop offset="1" stopColor="#1E6A86" />
        </linearGradient>
      </defs>
      <rect width="1440" height="600" fill="url(#sky)" />
      <circle cx="1130" cy="150" r="48" fill="#F3D9A4" />
      <path d="M0 330 L170 210 L320 300 L520 160 L720 310 L900 200 L1100 320 L1260 230 L1440 330 V600 H0Z" fill="#7FA997" />
      <path d="M0 390 L210 280 L400 370 L610 250 L820 380 L1040 270 L1240 390 L1440 310 V600 H0Z" fill="#3F7F63" />
      <path d="M0 450 L180 370 L380 440 L600 360 L860 450 L1100 380 L1440 460 V600 H0Z" fill="#1F5F46" />
      <path d="M0 500 Q360 470 720 500 T1440 490 V600 H0Z" fill="url(#lake)" />
      <path d="M120 540 H420 M640 520 H980 M1120 550 H1340" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
