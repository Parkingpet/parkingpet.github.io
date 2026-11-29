import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Skills() {
  const skillEntries = Object.entries(resumeData.skills);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Technical Skills</h2>
      <div style={styles.grid}>
        {skillEntries.map(([category, skills], index) => (
          <motion.div
            key={category}
            className="motion-card"
            style={styles.skillCategory}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.34, delay: index * 0.04, ease: EASE_SMOOTH }}
            whileHover={{ y: -2 }}
          >
            <h3 style={styles.categoryTitle}>{category}</h3>
            <p style={styles.skillsList}>{skills}</p>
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
  title: {
    color: '#00d9ff',
    margin: '0 0 12px 0',
    fontSize: '18px',
    fontWeight: 600,
    letterSpacing: '-0.01em'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '10px',
    marginTop: '10px'
  },
  skillCategory: {
    padding: '12px 14px'
  },
  categoryTitle: {
    color: '#38bdf8',
    margin: '0 0 6px 0',
    fontSize: '15px',
    fontWeight: 600
  },
  skillsList: {
    color: '#cbd5e1',
    margin: 0,
    lineHeight: 1.5,
    fontSize: '13px'
  }
};
