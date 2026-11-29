import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Education() {
  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <span style={styles.badge} translate="no">EDU</span>
        <h2 style={styles.title}>Education</h2>
      </div>
      <div style={styles.educationList}>
        {resumeData.education.map((item, index) => (
          <motion.div
            key={item}
            className="motion-card"
            style={styles.educationItem}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.32, delay: index * 0.05, ease: EASE_SMOOTH }}
            whileHover={{ y: -2 }}
          >
            <div style={styles.educationText}>{item}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '2px 0'
  },
  headerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px'
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(0, 217, 255, 0.1)',
    color: '#00d9ff',
    border: '1px solid rgba(56, 189, 248, 0.3)',
    padding: '4px 8px',
    fontFamily: 'var(--font-mono)',
    fontSize: '11px',
    fontWeight: 700,
    borderRadius: '6px'
  },
  title: {
    color: '#00d9ff',
    margin: 0,
    fontSize: '18px',
    fontWeight: 600
  },
  educationList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  educationItem: {
    padding: '12px 14px'
  },
  educationText: {
    color: '#e2e8f0',
    fontSize: '14px',
    lineHeight: 1.45
  }
};
