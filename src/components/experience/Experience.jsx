import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH, KineticText } from '../motion/MotionSystem';

const DEFAULT_EXPANDED_COUNT = 3;

export default function Experience() {
  const [expandedKeys, setExpandedKeys] = useState(() => {
    const initial = {};
    resumeData.experience.forEach((job, idx) => {
      initial[`${job.company}-${job.date}`] = idx < DEFAULT_EXPANDED_COUNT;
    });
    return initial;
  });

  const allExpanded = resumeData.experience.every(
    (job) => expandedKeys[`${job.company}-${job.date}`]
  );

  const toggleRole = (key) => {
    setExpandedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAll = () => {
    const next = !allExpanded;
    const updated = {};
    resumeData.experience.forEach((job, idx) => {
      updated[`${job.company}-${job.date}`] = next ? true : idx < DEFAULT_EXPANDED_COUNT;
    });
    setExpandedKeys(updated);
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <KineticText text="Professional Experience" as="h2" mode="decode" style={styles.title} />
        <button
          type="button"
          onClick={toggleAll}
          style={styles.toggleAllBtn}
        >
          {allExpanded ? 'Collapse Older Roles' : `Expand All (${resumeData.experience.length})`}
        </button>
      </div>

      <div style={styles.timeline}>
        <div aria-hidden="true" style={styles.rail} />
        {resumeData.experience.map((job, idx) => {
          const key = `${job.company}-${job.date}`;
          const isOpen = !!expandedKeys[key];
          return (
            <div key={key} style={styles.timelineRow}>
              <span
                aria-hidden="true"
                style={{
                  ...styles.nodeDot,
                  background: isOpen ? '#4ade80' : '#0b291a',
                  borderColor: isOpen ? '#ef4444' : 'rgba(74, 222, 128, 0.5)',
                  boxShadow: isOpen ? '0 0 12px rgba(74, 222, 128, 0.65)' : 'none'
                }}
              />
              <article
                className="motion-card"
                style={{
                  ...styles.job,
                  borderLeftColor: isOpen ? 'rgba(239, 68, 68, 0.8)' : 'rgba(74, 222, 128, 0.32)'
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleRole(key)}
                  aria-expanded={isOpen}
                  style={styles.jobHeaderBtn}
                >
                  <div style={styles.jobHeaderLeft}>
                    <KineticText text={job.company} as="h3" mode="decode" style={styles.company} />
                    <div style={styles.position}>{job.title}</div>
                  </div>
                  <div style={styles.jobHeaderRight}>
                    <span className="tabular-nums" style={styles.date}>{job.date}</span>
                    <span style={styles.chevron}>{isOpen ? '▾' : `▸ ${job.achievements.length} items`}</span>
                  </div>
                </button>

                {!isOpen && job.achievements[0] && (
                  <p style={styles.previewLine}>{job.achievements[0]}</p>
                )}

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="body"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: EASE_SMOOTH }}
                      style={{ overflow: 'hidden' }}
                    >
                      <ul style={styles.achievements}>
                        {job.achievements.map((achievement, aIdx) => (
                          <li key={aIdx} style={styles.achievement}>
                            {idx < DEFAULT_EXPANDED_COUNT ? (
                              <KineticText text={achievement} as="span" mode="words" delay={Math.min(aIdx * 0.02, 0.16)} />
                            ) : (
                              achievement
                            )}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </div>
          );
        })}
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
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '12px'
  },
  title: {
    color: '#86efac',
    margin: 0,
    fontSize: '20px',
    fontWeight: 700,
    letterSpacing: '-0.02em'
  },
  toggleAllBtn: {
    padding: '5px 11px',
    borderRadius: '999px',
    border: '1px solid rgba(239, 68, 68, 0.55)',
    background: 'rgba(8, 24, 16, 0.88)',
    color: '#bbf7d0',
    fontSize: '11.5px',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease'
  },
  timeline: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    paddingLeft: '22px',
    marginTop: '8px'
  },
  rail: {
    position: 'absolute',
    left: '6px',
    top: '14px',
    bottom: '14px',
    width: '2px',
    background: 'linear-gradient(180deg, #ef4444 0%, #4ade80 35%, #16a34a 80%, rgba(239, 68, 68, 0.4) 100%)',
    borderRadius: '2px'
  },
  timelineRow: {
    position: 'relative'
  },
  nodeDot: {
    position: 'absolute',
    left: '-21px',
    top: '18px',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    border: '2px solid #ef4444',
    transition: 'background-color 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease'
  },
  job: {
    padding: '13px 16px'
  },
  jobHeaderBtn: {
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '8px',
    background: 'transparent',
    border: 'none',
    padding: 0,
    textAlign: 'left',
    cursor: 'pointer',
    color: 'inherit'
  },
  jobHeaderLeft: {
    minWidth: 0
  },
  jobHeaderRight: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    marginLeft: 'auto'
  },
  company: {
    fontSize: '15.5px',
    fontWeight: 600,
    color: '#4ade80',
    margin: 0
  },
  position: {
    fontSize: '13px',
    color: '#86a896',
    marginTop: '2px',
    fontWeight: 500
  },
  date: {
    fontSize: '11.5px',
    color: '#bbf7d0',
    whiteSpace: 'nowrap',
    fontWeight: 600,
    padding: '3px 9px',
    borderRadius: '999px',
    background: 'rgba(22, 163, 74, 0.16)',
    border: '1px solid rgba(74, 222, 128, 0.28)'
  },
  chevron: {
    fontSize: '11.5px',
    color: '#86efac',
    fontFamily: 'var(--font-mono)',
    whiteSpace: 'nowrap'
  },
  previewLine: {
    margin: '8px 0 0 0',
    color: '#9fb8aa',
    fontSize: '12.5px',
    lineHeight: 1.45,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap'
  },
  achievements: {
    margin: '10px 0 0 0',
    paddingLeft: '16px',
    listStyleType: 'disc'
  },
  achievement: {
    color: '#ecfdf5',
    marginBottom: '5px',
    lineHeight: 1.5,
    fontSize: '13px'
  }
};
