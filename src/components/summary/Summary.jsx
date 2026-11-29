import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Summary() {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Professional Summary</h2>

      <div style={styles.summaryContent}>
        {resumeData.summary.map((paragraph, index) => (
          <p key={index} style={styles.paragraph}>{paragraph}</p>
        ))}
      </div>

      <div id="competencies">
        <h2 style={styles.title}>Core Competencies</h2>

        <div style={styles.competenciesGrid}>
          {resumeData.competencies.map((competency, index) => (
            <motion.div
              key={competency}
              className="competencyTag"
              style={styles.competencyTag}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: Math.min(index * 0.025, 0.35), ease: EASE_SMOOTH }}
              whileHover={{ y: -2, scale: 1.015 }}
            >
              {competency}
            </motion.div>
          ))}
        </div>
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
    margin: '0 0 10px 0',
    fontSize: '18px',
    fontWeight: 600,
    letterSpacing: '-0.01em'
  },
  summaryContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    marginBottom: '16px'
  },
  paragraph: {
    color: '#e2e8f0',
    margin: 0,
    lineHeight: 1.55,
    fontSize: '13.5px'
  },
  competenciesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
    gap: '8px',
    marginTop: '10px'
  },
  competencyTag: {
    textAlign: 'center',
    cursor: 'default'
  }
};
