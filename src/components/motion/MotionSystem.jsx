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

    let fadeTimer = 0;
    const handlePointerMove = (e) => {
      if (motionPaused || prefersReduced || !glowRef.current) return;
      glowRef.current.style.transform = `translate3d(${e.clientX - 320}px, ${e.clientY - 320}px, 0)`;
      glowRef.current.style.opacity = '1';
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => {
        if (glowRef.current) {
          glowRef.current.style.opacity = '0.35';
        }
      }, 320);
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(fadeTimer);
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

export function DevToolsMotionGraphic({ activeToolName = 'Base64', activeKey = 'base64', pulseCount = 0, inputBytes = 0, outputBytes = 0 }) {
  const codeBadge = String(activeKey).slice(0, 4).toUpperCase();
  const bars = [0.42, 0.78, 0.56, 0.94, 0.64, 0.85, 0.48, 0.9, 0.6, 0.76, 0.52, 0.88, 0.7, 0.5];

  return (
    <motion.div
      className="devtools-motion-banner spin-panel"
      style={devToolsStyles.banner}
      initial={{ opacity: 0, rotateX: -45, y: 14 }}
      whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={SPRING_SPIN}
      aria-label={`DevOps workbench motion graphic for ${activeToolName}`}
    >
      <div style={devToolsStyles.orbitalWrap} aria-hidden="true">
        <svg viewBox="0 0 96 96" width="76" height="76" style={{ display: 'block', overflow: 'visible' }}>
          <defs>
            <linearGradient id="dtRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00d9ff" />
              <stop offset="55%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>
          <g className="devtools-orbit-cw">
            <circle cx="48" cy="48" r="42" fill="none" stroke="url(#dtRingGrad)" strokeWidth="2" strokeDasharray="10 7 3 7" />
            <circle cx="48" cy="6" r="3" fill="#00d9ff" />
            <circle cx="90" cy="48" r="2.5" fill="#10b981" />
          </g>
          <g className="devtools-orbit-ccw">
            <circle cx="48" cy="48" r="31" fill="none" stroke="#8b5cf6" strokeOpacity="0.65" strokeWidth="1.5" strokeDasharray="5 6" />
            <circle cx="48" cy="17" r="2.5" fill="#a78bfa" />
          </g>
          <polygon
            points="48,25 68,36.5 68,59.5 48,71 28,59.5 28,36.5"
            fill="rgba(8, 16, 34, 0.95)"
            stroke="#38bdf8"
            strokeWidth="1.6"
          />
          <text
            x="48"
            y="52"
            textAnchor="middle"
            fill="#7ee7ff"
            fontSize="12"
            fontWeight="700"
            fontFamily="SFMono-Regular, Consolas, monospace"
          >
            {codeBadge}
          </text>
        </svg>
      </div>

      <div style={devToolsStyles.infoCol}>
        <div style={devToolsStyles.eyebrowRow}>
          <span style={devToolsStyles.pill}>WORKBENCH // ACTIVE MODULE</span>
          <span className="tabular-nums" style={devToolsStyles.counters}>
            IN {inputBytes}B · OUT {outputBytes}B · RUNS {pulseCount}
          </span>
        </div>
        <KineticText
          key={activeToolName}
          text={`${activeToolName} Engine`}
          as="div"
          mode="decode"
          style={devToolsStyles.moduleTitle}
        />
        <div style={devToolsStyles.waveRow} aria-hidden="true">
          {bars.map((height, idx) => (
            <motion.span
              key={`${pulseCount}-${idx}`}
              className="devtools-wave-bar"
              style={{
                ...devToolsStyles.waveBar,
                background: idx % 3 === 0 ? '#00d9ff' : idx % 3 === 1 ? '#8b5cf6' : '#10b981',
                animationDelay: `${idx * 0.08}s`
              }}
              initial={{ scaleY: 0.25 }}
              animate={{ scaleY: [0.3, height, 0.45, Math.min(1, height + 0.12), 0.35] }}
              transition={{
                duration: 1.8 + (idx % 4) * 0.25,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'easeInOut',
                delay: idx * 0.05
              }}
            />
          ))}
        </div>
      </div>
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
    width: '640px',
    height: '640px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(239, 68, 68, 0.34) 0%, rgba(220, 38, 38, 0.16) 36%, rgba(153, 27, 27, 0.05) 58%, transparent 74%)',
    pointerEvents: 'none',
    zIndex: 0,
    opacity: 0,
    transform: 'translate3d(-999px, -999px, 0)',
    transition: 'transform 0.16s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s ease'
  }
};

const devToolsStyles = {
  banner: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    flexWrap: 'wrap',
    marginBottom: '14px',
    padding: '12px 16px',
    borderRadius: '12px',
    border: '1px solid rgba(56, 189, 248, 0.28)',
    background: 'linear-gradient(135deg, rgba(8, 15, 32, 0.92), rgba(19, 16, 42, 0.78))',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06), 0 12px 26px rgba(2, 6, 23, 0.35)'
  },
  orbitalWrap: {
    flexShrink: 0
  },
  infoCol: {
    flex: '1 1 240px',
    minWidth: 0
  },
  eyebrowRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '6px'
  },
  pill: {
    fontSize: '10.5px',
    fontFamily: 'var(--font-mono)',
    fontWeight: 700,
    letterSpacing: '0.07em',
    color: '#7ee7ff',
    padding: '2px 8px',
    borderRadius: '999px',
    background: 'rgba(0, 217, 255, 0.1)',
    border: '1px solid rgba(0, 217, 255, 0.3)'
  },
  counters: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    color: '#94a3b8'
  },
  moduleTitle: {
    fontSize: '16px',
    fontWeight: 700,
    color: '#e6eef8',
    marginBottom: '8px'
  },
  waveRow: {
    display: 'flex',
    alignItems: 'flex-end',
    gap: '5px',
    height: '24px'
  },
  waveBar: {
    width: '6px',
    height: '100%',
    borderRadius: '3px',
    transformOrigin: '50% 100%',
    opacity: 0.88
  }
};
