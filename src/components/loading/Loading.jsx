import React from 'react';
import { motion } from 'motion/react';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Loading({ progress = 0 }) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <motion.div
      style={styles.loader}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.35, ease: EASE_SMOOTH }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div aria-hidden="true" style={styles.grid} />
      <motion.div
        style={styles.terminal}
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE_SMOOTH }}
      >
        <div style={styles.terminalHeader}>
          <span style={styles.dotGroup} aria-hidden="true">
            <span style={{ ...styles.dot, background: '#38bdf8' }} />
            <span style={{ ...styles.dot, background: '#8b5cf6' }} />
            <span style={{ ...styles.dot, background: '#10b981' }} />
          </span>
          <span>root@resume:~$</span>
        </div>
        <div style={styles.terminalBody}>
          <div>Initializing systems…</div>
          <div>Loading infrastructure telemetry…</div>
          <div>Mounting motion interface…</div>
          <div style={styles.progressTrack}>
            <motion.div
              style={styles.progressBar}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: clamped / 100 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            />
          </div>
          <div className="tabular-nums" style={styles.blink}>
            {clamped}% complete_
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

const styles = {
  loader: {
    position: 'fixed',
    inset: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'radial-gradient(circle at 50% 40%, rgba(15, 23, 42, 0.98), #060712)',
    zIndex: 9999,
    padding: '16px'
  },
  grid: {
    position: 'fixed',
    inset: '-50px',
    background: `
      linear-gradient(90deg, rgba(56,189,248,0.03) 1px, transparent 1px),
      linear-gradient(rgba(56,189,248,0.03) 1px, transparent 1px)`,
    backgroundSize: '50px 50px',
    pointerEvents: 'none',
    animation: 'gridMove 28s linear infinite'
  },
  terminal: {
    position: 'relative',
    background: 'rgba(11, 18, 34, 0.92)',
    border: '1px solid rgba(56, 189, 248, 0.45)',
    borderRadius: '14px',
    padding: '22px 24px',
    fontFamily: 'var(--font-mono)',
    color: '#7ee7ff',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.55), 0 0 32px rgba(56, 189, 248, 0.14)'
  },
  terminalHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#38bdf8',
    marginBottom: '12px',
    fontSize: '13px',
    fontWeight: 600
  },
  dotGroup: {
    display: 'inline-flex',
    gap: '6px'
  },
  dot: {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    display: 'inline-block'
  },
  terminalBody: {
    fontSize: '13px',
    lineHeight: 1.65
  },
  progressTrack: {
    background: 'rgba(56, 189, 248, 0.12)',
    height: '5px',
    borderRadius: '999px',
    margin: '14px 0',
    overflow: 'hidden'
  },
  progressBar: {
    background: 'linear-gradient(90deg, #00d9ff, #8b5cf6, #10b981)',
    height: '100%',
    width: '100%',
    transformOrigin: '0% 50%'
  },
  blink: {
    animation: 'blink 1s infinite',
    fontSize: '12px',
    color: '#94a3b8'
  }
};
