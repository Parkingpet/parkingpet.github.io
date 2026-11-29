import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring } from 'motion/react';

export const SPRING_SNAPPY = {
  type: 'spring',
  stiffness: 340,
  damping: 26,
  mass: 0.85
};

export const SPRING_SPIN = {
  type: 'spring',
  stiffness: 150,
  damping: 18,
  mass: 0.9
};

export const EASE_SMOOTH = [0.22, 1, 0.36, 1];

const DECODE_GLYPHS = '01█▓▒░<>/\\#_*+=-';

export function KineticText({
  text,
  as = 'span',
  mode = 'decode',
  delay = 0,
  className = '',
  style = {}
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    if (mode !== 'decode' || !inView) return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const motionPaused = document.querySelector('[data-motion="paused"]');
    if (prefersReduced || motionPaused) {
      setDisplayText(text);
      return;
    }

    let frame = 0;
    let rafId = 0;
    const totalFrames = Math.max(18, Math.min(34, text.length * 1.4));
    const startTimer = setTimeout(() => {
      const tick = () => {
        frame += 1;
        const progress = frame / totalFrames;
        const revealCount = Math.floor(progress * text.length);
        const scrambled = text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '\n' || idx < revealCount) return ch;
            return DECODE_GLYPHS[(idx + frame * 3) % DECODE_GLYPHS.length];
          })
          .join('');
        setDisplayText(scrambled);
        if (frame < totalFrames) {
          rafId = requestAnimationFrame(tick);
        } else {
          setDisplayText(text);
        }
      };
      rafId = requestAnimationFrame(tick);
    }, Math.round(delay * 1000));

    return () => {
      clearTimeout(startTimer);
      cancelAnimationFrame(rafId);
    };
  }, [inView, mode, text, delay]);

  if (mode === 'words') {
    const words = String(text).split(' ');
    const Tag = motion[as] || motion.span;
    return (
      <Tag ref={ref} className={className} style={{ ...style, display: as === 'span' ? 'inline-block' : style.display }}>
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            style={{ display: 'inline-block', marginRight: '0.28em' }}
            initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.34,
              delay: delay + Math.min(idx * 0.018, 0.45),
              ease: EASE_SMOOTH
            }}
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    );
  }

  const Tag = motion[as] || motion.span;
  return (
    <Tag
      ref={ref}
      className={className}
      style={style}
      initial={{ opacity: 0, letterSpacing: '0.06em', y: 6 }}
      whileInView={{ opacity: 1, letterSpacing: style.letterSpacing || '-0.01em', y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, delay, ease: EASE_SMOOTH }}
    >
      {displayText}
    </Tag>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001
  });

  return (
    <motion.div
      aria-hidden="true"
      className="scroll-progress-bar"
      style={{ scaleX }}
    />
  );
}

export function MotionBackdrop({ motionPaused = false }) {
  const canvasRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles = Array.from({ length: 38 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1 + (i % 3) * 0.65,
      color: i % 3 === 0 ? '#00d9ff' : i % 3 === 1 ? '#8b5cf6' : '#10b981'
    }));

    let frameId = 0;

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (advance) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
          if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        }
        ctx.globalAlpha = 0.48;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            ctx.globalAlpha = (1 - dist / 155) * 0.16;
            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
    };

    if (motionPaused || prefersReduced) {
      drawFrame(false);
    } else {
      const tick = () => {
        drawFrame(true);
        frameId = requestAnimationFrame(tick);
      };
      frameId = requestAnimationFrame(tick);
    }

    const handlePointerMove = (e) => {
      if (motionPaused || prefersReduced || !glowRef.current) return;
      glowRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [motionPaused]);

  return (
    <>
      <div aria-hidden="true" className="ambient-grid" style={backdropStyles.grid} />
      <div aria-hidden="true" className="ambient-scanline" style={backdropStyles.scanline} />
      <div aria-hidden="true" ref={glowRef} style={backdropStyles.pointerGlow} />
      <canvas aria-hidden="true" ref={canvasRef} style={backdropStyles.canvas} />
    </>
  );
}

export function MotionSection({ id, className = 'content-section spin-panel', children, delay = 0, spinDirection = 1 }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{
        opacity: 0,
        y: 28,
        rotateY: spinDirection * -180,
        rotateX: 10,
        scale: 0.92
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        rotateY: 0,
        rotateX: 0,
        scale: 1
      }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ ...SPRING_SPIN, delay }}
      style={{ transformStyle: 'preserve-3d' }}
    >
      {children}
    </motion.section>
  );
}

export function TelemetryGraphic({ motionPaused = false }) {
  const nodes = [
    { id: 'cloud', x: 88, y: 58, label: 'Hybrid Cloud', sub: 'AWS · GCP · Azure', color: '#38bdf8' },
    { id: 'k8s', x: 310, y: 58, label: 'Containers', sub: 'Docker · K8s', color: '#8b5cf6' },
    { id: 'iac', x: 532, y: 58, label: 'Automation', sub: 'Terraform · Ansible', color: '#10b981' },
    { id: 'mcp', x: 754, y: 58, label: 'AI & MCP', sub: 'Skills · Agents', color: '#00d9ff' }
  ];

  return (
    <motion.div
      className="telemetry-shell spin-panel"
      initial={{ opacity: 0, rotateX: -75, y: 18 }}
      animate={{ opacity: 1, rotateX: 0, y: 0 }}
      transition={{ ...SPRING_SPIN, delay: 0.14 }}
      style={{ transformStyle: 'preserve-3d' }}
      aria-label="Live infrastructure architecture telemetry graphic"
    >
      <div style={telemetryStyles.topBar}>
        <span style={telemetryStyles.statusPill}>
          <span
            aria-hidden="true"
            style={{
              ...telemetryStyles.dot,
              backgroundColor: motionPaused ? '#94a3b8' : '#10b981',
              boxShadow: motionPaused ? 'none' : '0 0 10px #10b981'
            }}
          />
          {motionPaused ? 'TELEMETRY PAUSED' : 'SYSTEM SIGNAL NOMINAL'}
        </span>
        <span className="tabular-nums" style={telemetryStyles.metaText}>
          25+ YRS OPS · ZERO-DOWNTIME PIPELINES · OAKLAND, CA
        </span>
      </div>

      <svg
        viewBox="0 0 842 116"
        width="100%"
        height="116"
        role="img"
        aria-label="Animated signal flow connecting Hybrid Cloud, Containers, Automation, and AI MCP nodes"
        style={{ display: 'block', width: '100%', height: 'auto', maxHeight: '120px' }}
      >
        <defs>
          <linearGradient id="signalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="35%" stopColor="#8b5cf6" />
            <stop offset="70%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#00d9ff" />
          </linearGradient>
        </defs>

        <path
          d="M 88 58 C 165 20, 235 96, 310 58 C 385 20, 455 96, 532 58 C 605 20, 680 96, 754 58"
          fill="none"
          stroke="rgba(56, 189, 248, 0.18)"
          strokeWidth="2.5"
        />
        <path
          d="M 88 58 C 165 20, 235 96, 310 58 C 385 20, 455 96, 532 58 C 605 20, 680 96, 754 58"
          fill="none"
          stroke="url(#signalGrad)"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="telemetry-path-animated"
        />

        {nodes.map((node, index) => (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            <circle
              r="17"
              fill="none"
              stroke={node.color}
              strokeWidth="1.5"
              opacity="0.45"
              className="telemetry-pulse-ring"
              style={{ animationDelay: `${index * 0.55}s` }}
            />
            <circle
              r="11"
              fill="#081022"
              stroke={node.color}
              strokeWidth="2"
            />
            <circle r="4" fill={node.color} />
            <text
              y="-24"
              textAnchor="middle"
              fill="#e6eef8"
              fontSize="12"
              fontWeight="600"
              fontFamily="Inter, Segoe UI, sans-serif"
            >
              {node.label}
            </text>
            <text
              y="33"
              textAnchor="middle"
              fill="#94a3b8"
              fontSize="10.5"
              fontFamily="SFMono-Regular, Consolas, monospace"
            >
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </motion.div>
  );
}

const backdropStyles = {
  canvas: {
    position: 'fixed',
    inset: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 0,
    opacity: 0.65
  },
  grid: {
    position: 'fixed',
    inset: '-50px',
    backgroundImage: `
      linear-gradient(90deg, rgba(56, 189, 248, 0.03) 1px, transparent 1px),
      linear-gradient(rgba(56, 189, 248, 0.03) 1px, transparent 1px)
    `,
    backgroundSize: '50px 50px',
    pointerEvents: 'none',
    zIndex: 0,
    animation: 'gridMove 28s linear infinite'
  },
  scanline: {
    position: 'fixed',
    left: 0,
    right: 0,
    top: 0,
    height: '140px',
    background: 'linear-gradient(180deg, transparent, rgba(0, 217, 255, 0.045), transparent)',
    pointerEvents: 'none',
    zIndex: 0,
    animation: 'scanline 11s linear infinite'
  },
  pointerGlow: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '480px',
    height: '480px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(56, 189, 248, 0.11) 0%, rgba(139, 92, 246, 0.05) 40%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: 0,
    transform: 'translate3d(-999px, -999px, 0)',
    transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
  }
};

const telemetryStyles = {
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '6px'
  },
  statusPill: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 600,
    letterSpacing: '0.06em',
    color: '#bae6fd',
    padding: '3px 9px',
    borderRadius: '999px',
    background: 'rgba(16, 185, 129, 0.1)',
    border: '1px solid rgba(16, 185, 129, 0.3)'
  },
  dot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  metaText: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: '#94a3b8',
    letterSpacing: '0.04em'
  }
};
