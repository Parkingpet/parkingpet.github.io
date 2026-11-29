import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { KineticText, SPRING_SPIN } from '../motion/MotionSystem';

export default function Skills() {
  const skillEntries = Object.entries(resumeData.skills);

  return (
    <div style={styles.container}>
      <KineticText text="Technical Skills" as="h2" mode="decode" style={styles.title} />
      <div className="spin-stage" style={styles.grid}>
        {skillEntries.map(([category, skills], index) => (
          <motion.div
            key={category}
            className="motion-card orbit-card"
            style={styles.skillCategory}
            initial={{ opacity: 0, rotateY: index % 2 === 0 ? -90 : 90, y: 14 }}
            whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...SPRING_SPIN, delay: index * 0.04 }}
            whileHover={{ y: -3, rotateY: 6 }}
          >
            <KineticText text={category} as="h3" mode="decode" delay={index * 0.03} style={styles.categoryTitle} />
            <KineticText text={skills} as="p" mode="words" delay={0.04 + index * 0.02} style={styles.skillsList} />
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
