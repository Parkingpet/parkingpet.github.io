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
  return (
    <motion.footer
      style={styles.container}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, ease: EASE_SMOOTH }}
    >
      <div style={styles.content}>
        <div style={styles.tagRow}>
          {footerTags.map((tag, index) => (
            <motion.span
              key={tag}
              style={styles.tag}
              initial={{ opacity: 0, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.26, delay: index * 0.03, ease: EASE_SMOOTH }}
              whileHover={{ y: -2, borderColor: 'rgba(0, 217, 255, 0.6)' }}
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
    padding: '16px 18px',
    marginTop: '14px',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)'
  },
  content: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap'
  },
  tagRow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '8px'
  },
  tag: {
    display: 'inline-block',
    background: 'rgba(8, 20, 36, 0.85)',
    color: '#9fe9ff',
    border: '1px solid rgba(56, 189, 248, 0.22)',
    borderRadius: '7px',
    padding: '6px 10px',
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
    fontFamily: 'var(--font-mono)',
    boxShadow: 'inset 0 -6px 16px rgba(0, 0, 0, 0.35)'
  }
};
