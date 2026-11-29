import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { KineticText, SPRING_SPIN } from '../motion/MotionSystem';

export default function Experience() {
  return (
    <div style={styles.container}>
      <KineticText text="Professional Experience" as="h2" mode="decode" style={styles.title} />
      <div style={styles.timeline}>
        {resumeData.experience.map((job) => (
          <article
            key={`${job.company}-${job.date}`}
            className="motion-card"
            style={styles.job}
          >
            <div style={styles.jobHeader}>
              <div>
                <KineticText text={job.company} as="h3" mode="decode" style={styles.company} />
                <KineticText text={job.title} as="div" mode="words" delay={0.04} style={styles.position} />
              </div>
              <div className="tabular-nums" style={styles.date}>{job.date}</div>
            </div>
            <ul style={styles.achievements}>
              {job.achievements.map((achievement, idx) => (
                <li key={idx} style={styles.achievement}>
                  <KineticText text={achievement} as="span" mode="words" delay={Math.min(idx * 0.025, 0.2)} />
                </li>
              ))}
            </ul>
          </article>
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
  timeline: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
    marginTop: '10px'
  },
  job: {
    padding: '14px 16px'
  },
  jobHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '8px'
  },
  company: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#38bdf8',
    margin: 0
  },
  position: {
    fontSize: '13.5px',
    color: '#94a3b8',
    marginTop: '2px',
    fontWeight: 500
  },
  date: {
    fontSize: '12px',
    color: '#7dd3fc',
    whiteSpace: 'nowrap',
    fontWeight: 600,
    padding: '3px 9px',
    borderRadius: '999px',
    background: 'rgba(56, 189, 248, 0.1)',
    border: '1px solid rgba(56, 189, 248, 0.24)'
  },
  achievements: {
    margin: 0,
    paddingLeft: '16px',
    listStyleType: 'disc'
  },
  achievement: {
    color: '#e2e8f0',
    marginBottom: '4px',
    lineHeight: 1.45,
    fontSize: '13px'
  }
};
