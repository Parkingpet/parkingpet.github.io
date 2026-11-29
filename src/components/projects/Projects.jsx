import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Projects() {
  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Projects</h2>
      <div style={styles.grid}>
        {resumeData.projects.map((project, index) => (
          <motion.article
            key={project.company}
            className="motion-card"
            style={styles.project}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.36, delay: index * 0.05, ease: EASE_SMOOTH }}
            whileHover={{ y: -3 }}
          >
            <div style={styles.projectHeader}>
              <div>
                <h3 style={styles.company}>{project.company}</h3>
                <div style={styles.projectTitle}>{project.title}</div>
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
                <li key={idx} style={styles.achievement}>{achievement}</li>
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
