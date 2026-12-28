import React from 'react';

export default function HeroSignalGraphic() {
  const ticks = [60, 120, 180, 240, 300, 360, 420, 440, 460, 520, 580, 640, 700, 760, 820];

  return (
    <div style={styles.wrap} aria-hidden="true">
      <svg
        viewBox="0 0 880 42"
        width="880"
        height="42"
        preserveAspectRatio="none"
        style={styles.svg}
      >
        <defs>
          <linearGradient id="railGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#16a34a" stopOpacity="0" />
            <stop offset="18%" stopColor="#4ade80" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#86efac" stopOpacity="0.9" />
            <stop offset="82%" stopColor="#ef4444" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beamGreen" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4ade80" stopOpacity="0" />
            <stop offset="55%" stopColor="#86efac" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="beamRed" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#ef4444" stopOpacity="1" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Precision ruler ticks */}
        {ticks.map((x) => (
          <line
            key={x}
            x1={x}
            y1={x === 440 ? 11 : 16}
            x2={x}
            y2={x === 440 ? 31 : 26}
            stroke={x === 440 ? 'rgba(239, 68, 68, 0.7)' : 'rgba(74, 222, 128, 0.28)'}
            strokeWidth={x === 440 ? '1.5' : '1'}
          />
        ))}

        {/* Primary straight optical bus rail */}
        <line x1="20" y1="21" x2="860" y2="21" stroke="url(#railGrad)" strokeWidth="1.25" />

        {/* Secondary fine parallel framing rails */}
        <line x1="90" y1="15" x2="790" y2="15" stroke="rgba(74, 222, 128, 0.14)" strokeWidth="0.75" />
        <line x1="90" y1="27" x2="790" y2="27" stroke="rgba(239, 68, 68, 0.16)" strokeWidth="0.75" />

        {/* Sweeping green laser pulse (left -> right) */}
        <rect
          x="0"
          y="19.5"
          width="115"
          height="3"
          rx="1.5"
          fill="url(#beamGreen)"
          className="hero-beam-right"
        />

        {/* Sweeping red laser pulse (right -> left) */}
        <rect
          x="0"
          y="20"
          width="88"
          height="2"
          rx="1"
          fill="url(#beamRed)"
          className="hero-beam-left"
        />

        {/* Geometric diamond waypoints */}
        <polygon points="180,16 185,21 180,26 175,21" fill="#091610" stroke="#4ade80" strokeWidth="1.25" />
        <polygon points="440,14 447,21 440,28 433,21" fill="#091610" stroke="#ef4444" strokeWidth="1.5" />
        <circle cx="440" cy="21" r="2.2" fill="#86efac" />
        <polygon points="700,16 705,21 700,26 695,21" fill="#091610" stroke="#4ade80" strokeWidth="1.25" />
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
    height: '30px',
    display: 'block'
  }
};
