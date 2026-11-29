import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH, KineticText, SPRING_SNAPPY, SPRING_SPIN } from '../motion/MotionSystem';

const ASCII_GLYPHS = '░▒▓█01#<>+=-*';

function scrambleAscii(lines, revealCol, frame) {
  return lines
    .map((line, rowIdx) =>
      line
        .split('')
        .map((ch, colIdx) => {
          if (ch === ' ' || colIdx < revealCol) return ch;
          return ASCII_GLYPHS[(colIdx + rowIdx * 7 + frame * 3) % ASCII_GLYPHS.length];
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
  { src: 'https://img.shields.io/badge/Experience-25%2B_Years-38bdf8?style=flat-square', alt: 'Experience: 25+ Years', width: 136, height: 20 },
  { src: 'https://img.shields.io/badge/AWS-Cloud-FF9900?logo=amazon-aws&logoColor=white&style=flat-square', alt: 'AWS Cloud', width: 88, height: 20 },
  { src: 'https://img.shields.io/badge/Docker-Container-2496ED?logo=docker&logoColor=white&style=flat-square', alt: 'Docker Container', width: 120, height: 20 },
  { src: 'https://img.shields.io/badge/Kubernetes-Orchestration-326CE5?logo=kubernetes&logoColor=white&style=flat-square', alt: 'Kubernetes Orchestration', width: 164, height: 20 },
  { src: 'https://img.shields.io/badge/Python-Automation-3776AB?logo=python&logoColor=white&style=flat-square', alt: 'Python Automation', width: 132, height: 20 },
  { src: 'https://img.shields.io/badge/Linux-Systems-FCC624?logo=linux&logoColor=black&style=flat-square', alt: 'Linux Systems', width: 108, height: 20 }
];

export default function Header({ motionPaused = false, onToggleMotion }) {
  const [activeNav, setActiveNav] = useState('home');
  const asciiText = useMemo(() => resumeData.personal.name.replace(/^\n+|\n+$/g, ''), []);
  const asciiLines = useMemo(() => asciiText.split('\n'), [asciiText]);
  const maxCols = useMemo(() => Math.max(...asciiLines.map((l) => l.length)), [asciiLines]);
  const [renderedAscii, setRenderedAscii] = useState(() => {
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (motionPaused || prefersReduced) return asciiText;
    return scrambleAscii(asciiLines, 0, 1);
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (motionPaused || prefersReduced) {
      setRenderedAscii(asciiText);
      return;
    }

    let frame = 0;
    let rafId = 0;
    const totalFrames = 64;

    const tick = () => {
      frame += 1;
      const revealCol = Math.floor((frame / totalFrames) * (maxCols + 1));
      setRenderedAscii(scrambleAscii(asciiLines, revealCol, frame));
      if (frame < totalFrames) {
        rafId = requestAnimationFrame(tick);
      } else {
        setRenderedAscii(asciiText);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [asciiLines, asciiText, maxCols, motionPaused]);

  const handleNavClick = (e, item) => {
    setActiveNav(item.id);
    if (item.isRoute) {
      e.preventDefault();
      window.history.pushState(null, '', item.href);
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };

  return (
    <motion.header
      className="spin-panel"
      style={styles.header}
      id="top"
      initial={{ opacity: 0, rotateX: -70, rotateY: 18, scale: 0.94, y: -18 }}
      animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1, y: 0 }}
      transition={SPRING_SPIN}
    >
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

      <h1 style={styles.headerName} aria-label="Mustafa McLinn">
        <pre className="ascii" aria-hidden="true" style={styles.ascii}>
          {renderedAscii}
        </pre>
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
    </motion.header>
  );
}

const styles = {
  header: {
    background: 'linear-gradient(180deg, rgba(16, 28, 52, 0.88), rgba(8, 13, 26, 0.92))',
    border: '1px solid rgba(56, 189, 248, 0.28)',
    borderRadius: '16px',
    padding: '16px 18px 16px',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 22px 48px rgba(2, 6, 23, 0.5)'
  },
  topUtilityRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '10px'
  },
  heroEyebrow: {
    fontSize: '11px',
    fontFamily: 'var(--font-mono)',
    letterSpacing: '0.09em',
    color: '#94a3b8'
  },
  motionButton: {
    padding: '5px 11px',
    borderRadius: '999px',
    border: '1px solid rgba(56, 189, 248, 0.35)',
    background: 'rgba(15, 23, 42, 0.72)',
    color: '#bae6fd',
    fontSize: '11.5px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease'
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
    background: 'rgba(6, 10, 22, 0.65)',
    border: '1px solid rgba(56, 189, 248, 0.16)',
    justifyContent: 'center',
    perspective: '700px'
  },
  activePillBg: {
    position: 'absolute',
    inset: 0,
    borderRadius: '6px',
    background: 'linear-gradient(135deg, rgba(0, 217, 255, 0.22), rgba(139, 92, 246, 0.22))',
    boxShadow: 'inset 0 0 0 1px rgba(0, 217, 255, 0.45)'
  },
  subtitle: {
    margin: '12px 0 0 0',
    fontSize: '17px',
    fontWeight: 600,
    color: '#34d399',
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
    color: '#94a3b8',
    textAlign: 'center',
    margin: '8px 0 0 0',
    lineHeight: 1.5
  },
  metaItem: {
    display: 'inline-block',
    margin: '2px 8px'
  },
  metaLink: {
    color: '#7dd3fc',
    textDecoration: 'none',
    cursor: 'pointer',
    transition: 'color 0.2s ease'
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
    color: '#7ee7ff'
  }
};
