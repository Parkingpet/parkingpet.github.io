import React from 'react';
import { motion } from 'motion/react';
import { EASE_SMOOTH } from '../motion/MotionSystem';

const footerTags = [
  'Systems Engineer',
  'DevOps',
  'Infrastructure Automation',
  'Cloud Hybrid Operations',
  'AWS',
  'Docker',
  'Kubernetes',
  'Python',
  'Linux',
  'UI-SDK & Motion'
];

export default function Footer() {
  const marqueeItems = [...footerTags, ...footerTags];

  return (
    <motion.footer
      style={styles.container}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: EASE_SMOOTH }}
    >
      <div style={styles.viewport} aria-label="Core specialties">
        <div className="footer-tile-track" style={styles.track}>
          {marqueeItems.map((tag, index) => (
            <motion.span
              key={`${tag}-${index}`}
              className="footer-tile"
              style={styles.tile}
              whileHover={{ y: -2, scale: 1.04 }}
              aria-hidden={index >= footerTags.length ? 'true' : undefined}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.footer>
  );
}

const styles = {
  container: {
    background: 'linear-gradient(180deg, rgba(12, 19, 36, 0.85), rgba(6, 10, 20, 0.94))',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '14px',
    padding: '16px 12px',
    marginTop: '14px',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
    overflow: 'hidden'
  },
  viewport: {
    width: '100%',
    overflow: 'hidden',
    maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
    WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)'
  },
  track: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: 'max-content',
    padding: '4px 0'
  },
  tile: {
    display: 'inline-flex',
    alignItems: 'center',
    flexShrink: 0,
    background: 'linear-gradient(135deg, rgba(12, 24, 44, 0.92), rgba(20, 14, 34, 0.88))',
    color: '#9fe9ff',
    border: '1px solid rgba(56, 189, 248, 0.28)',
    borderRadius: '8px',
    padding: '8px 14px',
    fontSize: '11.5px',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    fontFamily: 'var(--font-mono)',
    boxShadow: 'inset 0 -6px 16px rgba(0, 0, 0, 0.35), 0 4px 14px rgba(2, 6, 23, 0.35)',
    whiteSpace: 'nowrap',
    cursor: 'default'
  }
};
