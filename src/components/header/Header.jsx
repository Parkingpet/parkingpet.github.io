import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH, KineticText, SPRING_SNAPPY, SPRING_SPIN } from '../motion/MotionSystem';

const ASCII_GLYPHS = '░▒▓█01#<>+=-*';

const ASCII_LETTER_SLICES = [
  { id: 'm1', char: 'M', start: 0, len: 11 },
  { id: 'u1', char: 'U', start: 11, len: 9 },
  { id: 's1', char: 'S', start: 20, len: 8 },
  { id: 't1', char: 'T', start: 28, len: 9 },
  { id: 'a1', char: 'A', start: 37, len: 8 },
  { id: 'f1', char: 'F', start: 45, len: 8 },
  { id: 'a2', char: 'A', start: 53, len: 8 },
  { id: 'sp', char: ' ', start: 61, len: 5, isSpace: true },
  { id: 'm2', char: 'M', start: 66, len: 11 },
  { id: 'c1', char: 'C', start: 77, len: 8 },
  { id: 'l1', char: 'L', start: 85, len: 8 },
  { id: 'i1', char: 'I', start: 93, len: 3 },
  { id: 'n1', char: 'N', start: 96, len: 10 },
  { id: 'n2', char: 'N', start: 106, len: 10 }
];

const LETTER_ENTRANCES = [
  { opacity: 0, y: -28, rotateX: 55, scale: 0.92 },
  { opacity: 0, rotateY: -90, scale: 0.88 },
  { opacity: 0, y: 28, rotateX: -55, scale: 0.92 },
  { opacity: 0, scale: 1.32, y: -6 },
  { opacity: 0, rotateY: 90, scale: 0.88 },
  { opacity: 0, x: -18, y: -16, rotateZ: -6 },
  { opacity: 0, scale: 0.72, rotateZ: 8, y: 14 }
];

function scrambleLetter(lines, progress, frame, letterIdx) {
  if (progress >= 1) return lines.join('\n');
  const maxCols = Math.max(...lines.map((l) => l.length));
  const revealByRow = letterIdx % 2 === 0;
  const revealThreshold = revealByRow
    ? Math.floor(progress * (lines.length + 1))
    : Math.floor(progress * (maxCols + 1));

  return lines
    .map((line, rowIdx) =>
      line
        .split('')
        .map((ch, colIdx) => {
          if (ch === ' ') return ch;
          const revealed = revealByRow ? rowIdx < revealThreshold : colIdx < revealThreshold;
          if (revealed) return ch;
          return ASCII_GLYPHS[(colIdx + rowIdx * 7 + letterIdx * 5 + Math.floor(frame / 2) * 3) % ASCII_GLYPHS.length];
        })
        .join('')
    )
    .join('\n');
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: './', isRoute: true },
  { id: 'summary', label: 'Summary', href: '#summary' },
  { id: 'competencies', label: 'Competencies', href: '#competencies' },
  { id: 'skills', label: 'Technical', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'clients', label: 'Clients', href: '#clients' },
  { id: 'tools', label: 'DevOps Tools', href: '#tools' },
  { id: 'mcp-servers', label: 'MCP Servers', href: '#mcp-servers' },
  { id: 'prompts', label: 'Prompts', href: './prompts', isRoute: true }
];

const BADGES = [
  { src: 'https://img.shields.io/badge/Experience-25%2B_Years-22c55e?style=flat-square&labelColor=091610', alt: 'Experience: 25+ Years', width: 136, height: 20 },
  { src: 'https://img.shields.io/badge/AWS-Cloud-16a34a?logo=amazon-aws&logoColor=white&style=flat-square&labelColor=091610', alt: 'AWS Cloud', width: 88, height: 20 },
  { src: 'https://img.shields.io/badge/Docker-Container-22c55e?logo=docker&logoColor=white&style=flat-square&labelColor=091610', alt: 'Docker Container', width: 120, height: 20 },
  { src: 'https://img.shields.io/badge/Kubernetes-Orchestration-16a34a?logo=kubernetes&logoColor=white&style=flat-square&labelColor=091610', alt: 'Kubernetes Orchestration', width: 164, height: 20 },
  { src: 'https://img.shields.io/badge/JupyterHub-ML_Workspaces-4ade80?logo=jupyter&logoColor=040a07&style=flat-square&labelColor=091610', alt: 'JupyterHub ML Workspaces', width: 168, height: 20 },
  { src: 'https://img.shields.io/badge/Coral_TPU-TFLite_INT8-dc2626?logo=tensorflow&logoColor=white&style=flat-square&labelColor=091610', alt: 'Google Coral Edge TPU — TensorFlow Lite INT8', width: 148, height: 20 },
  { src: 'https://img.shields.io/badge/Linux-Systems-22c55e?logo=linux&logoColor=white&style=flat-square&labelColor=091610', alt: 'Linux Systems', width: 108, height: 20 }
];

export default function Header({ motionPaused = false, onToggleMotion }) {
  const [activeNav, setActiveNav] = useState('home');
  const asciiText = useMemo(() => resumeData.personal.name.replace(/^\n+|\n+$/g, ''), []);
  const asciiLines = useMemo(() => asciiText.split('\n'), [asciiText]);
  const letterGlyphs = useMemo(
    () =>
      ASCII_LETTER_SLICES.map((slice, idx) => {
        const lines = asciiLines.map((line) => line.slice(slice.start, slice.start + slice.len));
        return {
          ...slice,
          idx,
          lines,
          raw: lines.join('\n'),
          entrance: LETTER_ENTRANCES[idx % LETTER_ENTRANCES.length],
          glitchDuration: `${(6.2 + ((idx * 0.7) % 2.8)).toFixed(2)}s`,
          glitchDelay: `${(2.2 + idx * 0.6).toFixed(2)}s`
        };
      }),
    [asciiLines]
  );

  const [renderedLetters, setRenderedLetters] = useState(() => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (motionPaused || prefersReduced) return letterGlyphs.map((g) => g.raw);
    return letterGlyphs.map((g) => (g.isSpace ? g.raw : scrambleLetter(g.lines, 0, 1, g.idx)));
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (motionPaused || prefersReduced) {
      setRenderedLetters(letterGlyphs.map((g) => g.raw));
      return;
    }

    let frame = 0;
    let rafId = 0;
    const totalFrames = 165;
    const perLetterDuration = 58;

    const tick = () => {
      frame += 1;
      setRenderedLetters(
        letterGlyphs.map((g) => {
          if (g.isSpace) return g.raw;
          const startFrame = g.idx * 7;
          const progress = Math.max(0, Math.min(1, (frame - startFrame) / perLetterDuration));
          return scrambleLetter(g.lines, progress, frame, g.idx);
        })
      );
      if (frame < totalFrames) {
        rafId = requestAnimationFrame(tick);
      } else {
        setRenderedLetters(letterGlyphs.map((g) => g.raw));
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [letterGlyphs, motionPaused]);

  const handleNavClick = (e, item) => {
    setActiveNav(item.id);
    if (item.isRoute) {
      e.preventDefault();
      window.history.pushState(null, '', item.href);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <header style={styles.header} id="top">
      <div style={styles.topUtilityRow}>
        <KineticText
          text="PARKINGPET // INFRASTRUCTURE STUDIO"
          as="span"
          mode="decode"
          style={styles.heroEyebrow}
        />
        {onToggleMotion && (
          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={motionPaused}
            style={styles.motionButton}
          >
            {motionPaused ? 'Resume Motion' : 'Pause Motion'}
          </button>
        )}
      </div>

      <div style={styles.logoWrap}>
        <motion.div
          layoutId="hero-moose-logo"
          transition={{ duration: 0.72, ease: EASE_SMOOTH }}
          style={styles.heroLogoShell}
        >
          <motion.img
            src="./moose-logo.png"
            alt="ParkingPet Moose Emblem"
            width={126}
            height={93}
            fetchPriority="high"
            style={styles.heroLogo}
            whileHover={{ scale: 1.05 }}
          />
        </motion.div>
      </div>

      <h1 style={styles.headerName} aria-label="Mustafa McLinn">
        <span className="ascii-word-row" aria-hidden="true" style={styles.asciiRow}>
          {letterGlyphs.map((glyph, i) =>
            glyph.isSpace ? (
              <pre key={glyph.id} className="ascii-space" style={styles.asciiSpace}>
                {glyph.raw}
              </pre>
            ) : (
              <motion.span
                key={glyph.id}
                initial={motionPaused ? false : glyph.entrance}
                animate={{ opacity: 1, x: 0, y: 0, rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1 }}
                transition={{
                  duration: 0.78,
                  delay: 0.08 + i * 0.085,
                  ease: EASE_SMOOTH
                }}
                whileHover={motionPaused ? undefined : { y: -4, scale: 1.06 }}
                style={{ display: 'inline-block', transformStyle: 'preserve-3d' }}
              >
                <pre
                  className="ascii ascii-letter"
                  style={{
                    ...styles.ascii,
                    animationDuration: glyph.glitchDuration,
                    animationDelay: glyph.glitchDelay
                  }}
                >
                  {renderedLetters[i]}
                </pre>
              </motion.span>
            )
          )}
        </span>
      </h1>

      <nav aria-label="Primary portfolio navigation" style={styles.nav}>
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.id;
          return (
            <motion.a
              key={item.id}
              href={item.href}
              className="nav-pill-link nav-spin-tile"
              data-active={isActive ? 'true' : 'false'}
              onClick={(e) => handleNavClick(e, item)}
              whileHover={{ rotateY: 360, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{
                rotateY: { duration: 0.55, ease: EASE_SMOOTH },
                scale: { duration: 0.18, ease: EASE_SMOOTH }
              }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNavPill"
                  aria-hidden="true"
                  style={styles.activePillBg}
                  transition={SPRING_SNAPPY}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
            </motion.a>
          );
        })}
      </nav>

      <KineticText
        text={resumeData.personal.title}
        as="p"
        mode="words"
        delay={0.14}
        style={styles.subtitle}
      />

      <div style={styles.badges}>
        {BADGES.map((badge, index) => (
          <motion.img
            key={badge.alt}
            src={badge.src}
            alt={badge.alt}
            width={badge.width}
            height={badge.height}
            style={styles.badgeImg}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.08 + index * 0.04, ease: EASE_SMOOTH }}
            whileHover={{ y: -2, scale: 1.03 }}
          />
        ))}
      </div>

      <p style={styles.meta}>
        <span style={styles.metaItem}>
          <a href="https://maps.google.com/?q=Oakland+San+Francisco+CA" target="_blank" rel="noopener noreferrer" style={styles.metaLink}>
            {resumeData.personal.location}
          </a>
        </span>
        <span style={styles.metaItem}>
          <a href={`tel:${resumeData.personal.phone.replace(/\s/g, '')}`} style={styles.metaLink}>
            {resumeData.personal.phone}
          </a>
        </span>
        <span style={styles.metaItem}>
          <a href={`mailto:${resumeData.personal.email}`} style={styles.metaLink}>
            {resumeData.personal.email}
          </a>
        </span>
        <span style={styles.metaItem}>
          <a href={resumeData.personal.github} target="_blank" rel="noopener noreferrer" style={styles.metaLink}>GitHub</a>
        </span>
        <span style={styles.metaItem}>
          <a href={resumeData.personal.linkedin} target="_blank" rel="noopener noreferrer" style={styles.metaLink}>LinkedIn</a>
        </span>
        <span style={styles.metaItem}>
          <a href="./Mustafa_McLinn_Resume_2025.pdf" download style={styles.metaLink}>Resume PDF</a>
        </span>
        <span style={styles.metaItem}>
          <a href="./resume.txt" download style={styles.metaLink}>Resume TXT</a>
        </span>
      </p>
    </header>
  );
}

const styles = {
  header: {
    background: 'linear-gradient(180deg, rgba(11, 29, 20, 0.94), rgba(4, 10, 7, 0.97))',
    border: '1px solid rgba(74, 222, 128, 0.28)',
    borderTop: '2px solid rgba(239, 68, 68, 0.72)',
    borderRadius: '16px',
    padding: '16px 18px 16px',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    boxShadow: 'inset 0 1px 0 rgba(134, 239, 172, 0.08), 0 22px 48px rgba(0, 0, 0, 0.64)'
  },
  topUtilityRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '6px'
  },
  heroEyebrow: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.1em',
    color: '#4ade80'
  },
  motionButton: {
    padding: '5px 11px',
    borderRadius: '999px',
    border: '1px solid rgba(239, 68, 68, 0.55)',
    background: 'rgba(9, 22, 16, 0.85)',
    color: '#bbf7d0',
    fontSize: '11.5px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease'
  },
  logoWrap: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '2px 0 6px'
  },
  heroLogoShell: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    perspective: '900px'
  },
  heroLogo: {
    width: '126px',
    height: 'auto',
    display: 'block',
    filter: 'drop-shadow(0 0 16px rgba(74, 222, 128, 0.3))'
  },
  headerName: {
    margin: '4px 0 12px 0',
    padding: '6px 0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    overflowX: 'auto'
  },
  nav: {
    marginTop: '8px',
    padding: '6px 8px',
    display: 'flex',
    flexWrap: 'wrap',
    gap: '5px',
    borderRadius: '10px',
    background: 'rgba(4, 11, 8, 0.82)',
    border: '1px solid rgba(74, 222, 128, 0.2)',
    borderBottom: '1px solid rgba(239, 68, 68, 0.35)',
    justifyContent: 'center',
    perspective: '700px'
  },
  activePillBg: {
    position: 'absolute',
    inset: 0,
    borderRadius: '6px',
    background: 'linear-gradient(135deg, rgba(34, 197, 94, 0.28), rgba(239, 68, 68, 0.24))',
    boxShadow: 'inset 0 0 0 1px rgba(239, 68, 68, 0.65)'
  },
  subtitle: {
    margin: '12px 0 0 0',
    fontSize: '17px',
    fontWeight: 600,
    color: '#4ade80',
    textAlign: 'center',
    letterSpacing: '-0.01em',
    textWrap: 'balance'
  },
  badges: {
    display: 'flex',
    gap: '7px',
    flexWrap: 'wrap',
    justifyContent: 'center',
    margin: '10px 0',
    alignItems: 'center'
  },
  badgeImg: {
    borderRadius: '4px',
    height: '20px',
    width: 'auto'
  },
  meta: {
    fontSize: '12.5px',
    color: '#86a896',
    textAlign: 'center',
    margin: '8px 0 0 0',
    lineHeight: 1.5
  },
  metaItem: {
    display: 'inline-block',
    margin: '2px 8px'
  },
  metaLink: {
    color: '#bbf7d0',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'color 0.2s ease'
  },
  asciiRow: {
    display: 'inline-flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    perspective: '900px',
    gap: '0px'
  },
  asciiSpace: {
    margin: 0,
    fontFamily: '"Cascadia Mono", "Consolas", "SFMono-Regular", "Liberation Mono", "Courier New", monospace',
    fontSize: 'clamp(4.5px, 1.02vw, 9.2px)',
    lineHeight: 1.08,
    letterSpacing: 0,
    whiteSpace: 'pre',
    display: 'inline-block',
    userSelect: 'none'
  },
  ascii: {
    margin: 0,
    fontFamily: '"Cascadia Mono", "Consolas", "SFMono-Regular", "Liberation Mono", "Courier New", monospace',
    fontSize: 'clamp(4.5px, 1.02vw, 9.2px)',
    lineHeight: 1.08,
    letterSpacing: 0,
    whiteSpace: 'pre',
    textAlign: 'left',
    display: 'inline-block',
    color: '#86efac',
    transformStyle: 'preserve-3d'
  }
};
