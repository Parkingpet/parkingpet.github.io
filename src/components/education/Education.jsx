import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { KineticText, SPRING_SPIN } from '../motion/MotionSystem';

export default function Education() {
  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <span style={styles.badge} translate="no">EDU</span>
        <KineticText text="Education" as="h2" mode="decode" style={styles.title} />
      </div>
      <div className="spin-stage" style={styles.educationList}>
        {resumeData.education.map((item, index) => (
          <motion.div
            key={item}
            className="motion-card orbit-card"
            style={styles.educationItem}
            initial={{ opacity: 0, rotateX: -55, y: 12 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...SPRING_SPIN, delay: index * 0.05 }}
            whileHover={{ y: -2, rotateY: 4 }}
          >
            <KineticText text={item} as="div" mode="words" delay={index * 0.04} style={styles.educationText} />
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
