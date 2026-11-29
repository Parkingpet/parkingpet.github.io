import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { KineticText, SPRING_SPIN } from '../motion/MotionSystem';

export default function Summary() {
  return (
    <div style={styles.container}>
      <KineticText text="Professional Summary" as="h2" mode="decode" style={styles.title} />

      <div style={styles.summaryContent}>
        {resumeData.summary.map((paragraph, index) => (
          <KineticText
            key={index}
            text={paragraph}
            as="p"
            mode="words"
            delay={0.05 + index * 0.12}
            style={styles.paragraph}
          />
        ))}
      </div>

      <div id="competencies">
        <KineticText text="Core Competencies" as="h2" mode="decode" delay={0.1} style={styles.title} />

        <div style={styles.competenciesGrid}>
          {resumeData.competencies.map((competency) => (
            <div
              key={competency}
              className="competencyTag"
              style={styles.competencyTag}
            >
              {competency}
            </div>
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
