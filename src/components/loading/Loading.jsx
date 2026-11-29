import React from 'react';
import { motion } from 'motion/react';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Loading({ progress = 0 }) {
  const clamped = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <motion.div
      style={styles.loader}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.4, ease: EASE_SMOOTH }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div aria-hidden="true" style={styles.grid} />
      <motion.div
        style={styles.terminal}
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: EASE_SMOOTH }}
      >
        <div style={styles.mooseStage}>
          <motion.img
            src="./digital-moose.svg"
            alt="Spinning digital moose emblem"
            width={148}
            height={148}
            style={styles.mooseImg}
            initial={{ rotateY: 0, scale: 0.88 }}
            animate={{ rotateY: 360, scale: 1 }}
            transition={{
              rotateY: { duration: 1.35, repeat: Infinity, ease: 'linear' },
              scale: { duration: 0.4, ease: EASE_SMOOTH }
            }}
          />
        </div>

        <div style={styles.terminalHeader}>
          <span style={styles.dotGroup} aria-hidden="true">
            <span style={{ ...styles.dot, background: '#38bdf8' }} />
            <span style={{ ...styles.dot, background: '#8b5cf6' }} />
            <span style={{ ...styles.dot, background: '#10b981' }} />
          </span>
          <span>moose@parkingpet:~$</span>
        </div>
        <div style={styles.terminalBody}>
          <div>Initializing digital moose core…</div>
          <div>Decrypting infrastructure telemetry…</div>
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
    borderRadius: '16px',
    padding: '22px 26px',
    fontFamily: 'var(--font-mono)',
    color: '#7ee7ff',
    width: '100%',
    maxWidth: '420px',
    boxShadow: '0 24px 60px rgba(0, 0, 0, 0.6), 0 0 36px rgba(0, 217, 255, 0.16)'
  },
  mooseStage: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '14px',
    perspective: '900px'
  },
  mooseImg: {
    width: '148px',
    height: '148px',
    display: 'block',
    filter: 'drop-shadow(0 0 18px rgba(0, 217, 255, 0.42))',
    transformStyle: 'preserve-3d'
  },
  terminalHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    color: '#38bdf8',
    marginBottom: '10px',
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
    fontSize: '12.5px',
    lineHeight: 1.6
  },
  progressTrack: {
    background: 'rgba(56, 189, 248, 0.12)',
    height: '5px',
    borderRadius: '999px',
    margin: '12px 0',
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
