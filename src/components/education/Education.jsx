import React from 'react';
import { resumeData } from '../../resumeData';
import { KineticText } from '../motion/MotionSystem';

function parseEducationEntry(entry) {
  const lastComma = entry.lastIndexOf(',');
  if (lastComma === -1) return { label: entry, date: '' };
  return {
    label: entry.slice(0, lastComma).trim(),
    date: entry.slice(lastComma + 1).trim()
  };
}

export default function Education() {
  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <KineticText text="Education" as="h2" mode="decode" style={styles.title} />
      </div>
      <div style={styles.educationList}>
        {resumeData.education.map((item, index) => {
          const { label, date } = parseEducationEntry(item);
          return (
            <div key={item} className="motion-card" style={styles.educationItem}>
              <KineticText text={label} as="div" mode="words" delay={index * 0.04} style={styles.educationText} />
              {date && (
                <small className="tabular-nums" style={styles.datePill}>
                  {date}
                </small>
              )}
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
    alignItems: 'center',
    gap: '10px',
    marginBottom: '12px'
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 14px'
  },
  educationText: {
    color: '#e2e8f0',
    fontSize: '14px',
    lineHeight: 1.45
  },
  datePill: {
    color: '#7dd3fc',
    fontWeight: 600,
    whiteSpace: 'nowrap',
    marginLeft: 'auto',
    padding: '3px 9px',
    borderRadius: '999px',
    background: 'rgba(56, 189, 248, 0.1)',
    border: '1px solid rgba(56, 189, 248, 0.24)'
  }
};
