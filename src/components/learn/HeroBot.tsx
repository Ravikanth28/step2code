/**
 * The big "Bit" for the dashboard welcome card: rounder, glossier and livelier than the small lesson robot.
 * Pure SVG + CSS (styles in account.css under .hb-*): floats, blinks, waves hello when the page opens,
 * and cheers with both arms up when today's goal is done.
 */
export function HeroBot({ cheer = false, size = 150 }: { cheer?: boolean; size?: number }) {
  return (
    <svg className={`hb ${cheer ? 'cheer' : 'hello'}`} width={size} height={size * 1.1} viewBox="0 0 160 176" role="img" aria-label={cheer ? 'Bit the robot cheering' : 'Bit the robot waving hello'}>
      <defs>
        <linearGradient id="hb-head" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7aa7ff" />
          <stop offset="1" stopColor="#3b6cf6" />
        </linearGradient>
        <linearGradient id="hb-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6d95fb" />
          <stop offset="1" stopColor="#3457d5" />
        </linearGradient>
        <radialGradient id="hb-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd27a" />
          <stop offset="1" stopColor="#ff9f1c" />
        </radialGradient>
      </defs>
      <ellipse className="hb-shadow" cx="80" cy="168" rx="38" ry="6" />
      <g className="hb-float">
        {/* antenna */}
        <line x1="80" y1="14" x2="80" y2="32" stroke="#c9d6ff" strokeWidth="4" strokeLinecap="round" />
        <circle className="hb-bulb" cx="80" cy="12" r="7" fill="url(#hb-glow)" />
        {/* arms (behind the body) */}
        <g className="hb-arm hb-arm-l">
          <rect x="22" y="104" width="16" height="40" rx="8" fill="#3f66e0" />
          <circle cx="30" cy="148" r="8.5" fill="#e8edff" />
        </g>
        <g className="hb-arm hb-arm-r">
          <rect x="122" y="104" width="16" height="40" rx="8" fill="#3f66e0" />
          <circle cx="130" cy="148" r="8.5" fill="#e8edff" />
        </g>
        {/* body */}
        <rect x="40" y="98" width="80" height="58" rx="22" fill="url(#hb-body)" />
        <rect x="56" y="112" width="48" height="22" rx="8" fill="#22328f" opacity="0.55" />
        <path className="hb-heart" d="M80 130 l-7 -7 a4.5 4.5 0 0 1 7 -5.5 a4.5 4.5 0 0 1 7 5.5 z" fill="#ff8fa3" />
        {/* head */}
        <g className="hb-head">
          <rect x="24" y="30" width="112" height="76" rx="30" fill="url(#hb-head)" />
          <rect x="14" y="56" width="12" height="26" rx="6" fill="#3457d5" />
          <rect x="134" y="56" width="12" height="26" rx="6" fill="#3457d5" />
          <rect x="36" y="42" width="88" height="54" rx="22" fill="#0d1530" />
          <path d="M46 50 q14 -6 30 -4" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="4" fill="none" strokeLinecap="round" />
          {cheer ? (
            <g stroke="#7cf0c0" strokeWidth="5" fill="none" strokeLinecap="round">
              <path d="M54 70 q8 -10 16 0" />
              <path d="M90 70 q8 -10 16 0" />
            </g>
          ) : (
            <g className="hb-eyes" fill="#7cf0c0">
              <ellipse cx="62" cy="67" rx="7.5" ry="9" />
              <ellipse cx="98" cy="67" rx="7.5" ry="9" />
              <circle cx="65" cy="63" r="2.4" fill="#fff" />
              <circle cx="101" cy="63" r="2.4" fill="#fff" />
            </g>
          )}
          <path d={cheer ? 'M66 80 q14 13 28 0' : 'M68 81 q12 8 24 0'} stroke="#7cf0c0" strokeWidth="4" fill={cheer ? '#7cf0c0' : 'none'} fillOpacity="0.25" strokeLinecap="round" />
          <ellipse cx="48" cy="82" rx="6" ry="3.5" fill="#ff8fa3" opacity="0.55" />
          <ellipse cx="112" cy="82" rx="6" ry="3.5" fill="#ff8fa3" opacity="0.55" />
        </g>
      </g>
      {cheer && (
        <g className="hb-sparks">
          <path d="M18 30 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" fill="#ffd27a" />
          <path d="M140 22 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z" fill="#ffffff" />
          <path d="M146 96 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 z" fill="#ffd27a" />
        </g>
      )}
    </svg>
  );
}
