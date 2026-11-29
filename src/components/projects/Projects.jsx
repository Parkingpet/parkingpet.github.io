import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { KineticText, SPRING_SPIN } from '../motion/MotionSystem';

export default function Projects() {
  return (
    <div style={styles.container}>
      <KineticText text="Projects" as="h2" mode="decode" style={styles.title} />
      <div className="spin-stage" style={styles.grid}>
        {resumeData.projects.map((project, index) => (
          <motion.article
            key={project.company}
            className="motion-card orbit-card"
            style={styles.project}
            initial={{ opacity: 0, rotateY: index % 2 === 0 ? -90 : 90, y: 16 }}
            whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...SPRING_SPIN, delay: index * 0.06 }}
            whileHover={{ y: -4, rotateY: 6 }}
          >
            <div style={styles.projectHeader}>
              <div>
                <KineticText text={project.company} as="h3" mode="decode" delay={index * 0.04} style={styles.company} />
                <KineticText text={project.title} as="div" mode="words" delay={0.05 + index * 0.03} style={styles.projectTitle} />
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={styles.projectLink}
                >
                  View Project →
                </a>
              )}
            </div>
            <ul style={styles.achievements}>
              {project.achievements.map((achievement, idx) => (
                <li key={idx} style={styles.achievement}>
                  <KineticText text={achievement} as="span" mode="words" delay={0.04 + idx * 0.03} />
                </li>
              ))}
            </ul>
          </motion.article>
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: '12px',
    marginTop: '10px'
  },
  project: {
    padding: '14px 16px'
  },
  projectHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: '10px',
    marginBottom: '8px'
  },
  company: {
    fontSize: '16px',
    fontWeight: 600,
    color: '#38bdf8',
    margin: 0
  },
  projectTitle: {
    fontSize: '12.5px',
    color: '#94a3b8',
    marginTop: '2px',
    fontWeight: 500
  },
  projectLink: {
    fontSize: '12px',
    color: '#34d399',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    fontWeight: 600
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
