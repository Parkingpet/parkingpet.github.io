import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { EASE_SMOOTH } from '../motion/MotionSystem';

export default function Clients() {
  const clients = [...resumeData.clients].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div style={{ padding: '2px 0' }}>
      <h2 style={{ color: '#00d9ff' }}>Clients</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginTop: 10 }}>
        {clients.map((client, index) => (
          <motion.article
            key={client.name}
            className="motion-card"
            style={{ padding: 16 }}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.34, delay: Math.min(index * 0.03, 0.25), ease: EASE_SMOOTH }}
            whileHover={{ y: -2 }}
          >
            <small className="tabular-nums" style={{ color: '#7dd3fc', fontWeight: 600 }}>
              {client.years}
            </small>
            <h3 style={{ margin: '4px 0 8px', color: '#e7f2ff' }}>
              {client.link ? (
                <a href={client.link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                  {client.name} →
                </a>
              ) : (
                client.name
              )}
            </h3>
            <p style={{ color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}>{client.description}</p>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
