import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { EASE_SMOOTH, SPRING_SNAPPY } from '../motion/MotionSystem';

const STICKY_LINKS = [
  { id: 'summary', label: 'Summary', href: '#summary' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'clients', label: 'Clients', href: '#clients' },
  { id: 'tools', label: 'Tools', href: '#tools' },
  { id: 'mcp-servers', label: 'MCP', href: '#mcp-servers' },
  { id: 'prompts', label: 'Prompts', href: './prompts', isRoute: true }
];

export default function StickyNav({ motionPaused = false, onToggleMotion }) {
  const [visible, setVisible] = useState(false);
  const [activeId, setActiveId] = useState('summary');

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 300);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = STICKY_LINKS.filter((l) => !l.isRoute).map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (intersecting[0]?.target?.id) {
          setActiveId(intersecting[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, item) => {
    if (item.isRoute) {
      e.preventDefault();
      window.history.pushState(null, '', item.href);
      window.dispatchEvent(new PopStateEvent('popstate'));
      return;
    }
    setActiveId(item.id);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          aria-label="Sticky quick navigation"
          initial={{ y: -72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -72, opacity: 0 }}
          transition={{ duration: 0.28, ease: EASE_SMOOTH }}
          style={styles.bar}
        >
          <div style={styles.inner}>
            <a href="#top" style={styles.brand} aria-label="Scroll back to top">
              <img
                src="./moose-logo.png"
                alt=""
                aria-hidden="true"
                width={30}
                height={22}
                style={styles.brandLogo}
              />
              <span style={styles.brandText}>MOOSE</span>
            </a>

            <nav aria-label="Section jump links" style={styles.navList}>
              {STICKY_LINKS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    style={{
                      ...styles.navItem,
                      color: isActive ? '#ffffff' : '#bbf7d0'
                    }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="stickyActivePill"
                        aria-hidden="true"
                        style={styles.activeBg}
                        transition={SPRING_SNAPPY}
                      />
                    )}
                    <span style={{ position: 'relative', zIndex: 1 }}>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            <div style={styles.actions}>
              {onToggleMotion && (
                <button
                  type="button"
                  onClick={onToggleMotion}
                  aria-pressed={motionPaused}
                  style={styles.motionBtn}
                >
                  {motionPaused ? 'Motion Off' : 'Motion On'}
                </button>
              )}
              <a
                href="./Mustafa_McLinn_Resume_2025.pdf"
                download
                style={styles.resumeBtn}
              >
                Resume PDF
              </a>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

const styles = {
  bar: {
    position: 'fixed',
    top: '8px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: 'min(1090px, calc(100% - 20px))',
    zIndex: 90,
    borderRadius: '12px',
    background: 'rgba(5, 15, 10, 0.9)',
    border: '1px solid rgba(74, 222, 128, 0.28)',
    borderBottom: '2px solid rgba(239, 68, 68, 0.7)',
    backdropFilter: 'blur(14px)',
    WebkitBackdropFilter: 'blur(14px)',
    boxShadow: '0 14px 34px rgba(0, 0, 0, 0.62)'
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
    padding: '7px 12px',
    flexWrap: 'wrap'
  },
  brand: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    textDecoration: 'none',
    color: '#86efac',
    fontFamily: 'var(--font-mono)',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.1em'
  },
  brandLogo: {
    width: '30px',
    height: 'auto',
    display: 'block'
  },
  brandText: {
    color: '#ecfdf5'
  },
  navList: {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '3px'
  },
  navItem: {
    position: 'relative',
    padding: '4px 8px',
    borderRadius: '6px',
    fontSize: '11.5px',
    fontWeight: 600,
    textDecoration: 'none',
    transition: 'color 0.2s ease'
  },
  activeBg: {
    position: 'absolute',
    inset: 0,
    borderRadius: '6px',
    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.36), rgba(239, 68, 68, 0.28))',
    boxShadow: 'inset 0 0 0 1px rgba(239, 68, 68, 0.65)'
  },
  actions: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px'
  },
  motionBtn: {
    padding: '4px 9px',
    borderRadius: '999px',
    border: '1px solid rgba(74, 222, 128, 0.3)',
    background: 'rgba(9, 26, 17, 0.85)',
    color: '#bbf7d0',
    fontSize: '11px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'border-color 0.2s ease, color 0.2s ease'
  },
  resumeBtn: {
    padding: '5px 11px',
    borderRadius: '999px',
    border: '1px solid rgba(239, 68, 68, 0.75)',
    background: 'linear-gradient(135deg, rgba(22, 163, 74, 0.85), rgba(15, 118, 62, 0.92))',
    color: '#ffffff',
    fontSize: '11.5px',
    fontWeight: 700,
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease'
  }
};
