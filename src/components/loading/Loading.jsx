import React from 'react';
import { motion } from 'motion/react';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Loading() {
  return (
    <motion.div
      style={styles.loader}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.38, ease: EASE_SMOOTH }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div style={styles.mooseStage}>
        <motion.img
          src="./digital-moose.svg"
          alt="Digital moose head"
          width={180}
          height={180}
          style={styles.mooseImg}
          initial={{ opacity: 0, rotateY: 0, scale: 0.9 }}
          animate={{ opacity: 1, rotateY: 360, scale: 1 }}
          transition={{
            opacity: { duration: 0.25, ease: EASE_SMOOTH },
            scale: { duration: 0.35, ease: EASE_SMOOTH },
            rotateY: { duration: 1.35, repeat: Infinity, ease: 'linear' }
          }}
        />
      </div>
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
    background: '#060712',
    zIndex: 9999
  },
  mooseStage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    perspective: '900px'
  },
  mooseImg: {
    width: '180px',
    height: '180px',
    display: 'block',
    transformStyle: 'preserve-3d'
  }
};
