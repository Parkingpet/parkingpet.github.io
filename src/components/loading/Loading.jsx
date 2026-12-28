import React from 'react';
import { motion } from 'motion/react';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Loading() {
  return (
    <motion.div
      style={styles.loader}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, pointerEvents: 'none' }}
      transition={{ duration: 0.45, ease: EASE_SMOOTH }}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <motion.div
        layoutId="hero-moose-logo"
        transition={{ duration: 0.72, ease: EASE_SMOOTH }}
        style={styles.mooseStage}
      >
        <img
          src="./moose-logo.png"
          alt="ParkingPet moose emblem"
          width={200}
          height={148}
          className="moose-loader-spin"
          style={styles.mooseImg}
        />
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
    background: '#040a07',
    zIndex: 9999
  },
  mooseStage: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    perspective: '900px'
  },
  mooseImg: {
    width: '200px',
    height: 'auto',
    display: 'block',
    transformStyle: 'preserve-3d',
    filter: 'drop-shadow(0 0 22px rgba(74, 222, 128, 0.34))'
  }
};
