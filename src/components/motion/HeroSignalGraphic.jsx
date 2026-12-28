import React from 'react';

export default function HeroSignalGraphic() {
  return (
    <div style={styles.wrap} aria-hidden="true">
      <svg
        viewBox="0 0 880 56"
        width="880"
        height="56"
        preserveAspectRatio="none"
        style={styles.svg}
      >
        <defs>
          <linearGradient id="heroTraceGreen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#16a34a" stopOpacity="0" />
            <stop offset="22%" stopColor="#4ade80" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#86efac" stopOpacity="1" />
            <stop offset="78%" stopColor="#ef4444" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroLaserRed" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0" />
            <stop offset="50%" stopColor="#ef4444" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#4ade80" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Static architectural baseline */}
        <line x1="24" y1="28" x2="856" y2="28" stroke="rgba(74, 222, 128, 0.16)" strokeWidth="1" />

        {/* Animated signal wave */}
        <path
          d="M 24 28 C 110 8, 170 48, 250 28 C 330 8, 390 48, 440 28 C 490 8, 550 48, 630 28 C 710 8, 770 48, 856 28"
          fill="none"
          stroke="url(#heroTraceGreen)"
          strokeWidth="1.75"
          className="telemetry-path-animated"
        />

        {/* Counter-phase laser trace */}
        <path
          d="M 24 28 Q 220 44, 440 28 T 856 28"
          fill="none"
          stroke="url(#heroLaserRed)"
          strokeWidth="1.1"
          className="hero-laser-trace"
        />

        {/* Telemetry anchor nodes */}
        <g transform="translate(150, 28)">
          <circle r="7" fill="none" stroke="#4ade80" strokeOpacity="0.5" strokeWidth="1" className="telemetry-pulse-ring" />
          <circle r="3" fill="#86efac" />
        </g>
        <g transform="translate(440, 28)">
          <circle r="9" fill="none" stroke="#ef4444" strokeOpacity="0.65" strokeWidth="1.2" className="telemetry-pulse-ring" />
          <circle r="3.5" fill="#ef4444" />
        </g>
        <g transform="translate(730, 28)">
          <circle r="7" fill="none" stroke="#4ade80" strokeOpacity="0.5" strokeWidth="1" className="telemetry-pulse-ring" />
          <circle r="3" fill="#4ade80" />
        </g>
      </svg>
    </div>
  );
}

const styles = {
  wrap: {
    width: '100%',
    maxWidth: '880px',
    margin: '6px auto 2px',
    overflow: 'hidden',
    pointerEvents: 'none'
  },
  svg: {
    width: '100%',
    height: '38px',
    display: 'block'
  }
};
