import React from 'react';
import { motion } from 'motion/react';
import { resumeData } from '../../resumeData';
import { KineticText, SPRING_SPIN } from '../motion/MotionSystem';

export default function Clients() {
  const clients = [...resumeData.clients].sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div style={{ padding: '2px 0' }}>
      <KineticText text="Clients" as="h2" mode="decode" style={{ color: '#00d9ff' }} />
      <div className="spin-stage" style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12, marginTop: 10 }}>
        {clients.map((client, index) => (
          <motion.article
            key={client.name}
            className="motion-card orbit-card"
            style={{ padding: 16 }}
            initial={{ opacity: 0, rotateY: index % 2 === 0 ? -90 : 90, y: 14 }}
            whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ ...SPRING_SPIN, delay: Math.min(index * 0.03, 0.25) }}
            whileHover={{ y: -3, rotateY: 4 }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 12,
                marginBottom: 8
              }}
            >
              <h3 style={{ margin: 0, color: '#e7f2ff' }}>
                {client.link ? (
                  <a href={client.link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                    <KineticText text={`${client.name} →`} as="span" mode="decode" delay={Math.min(index * 0.02, 0.2)} />
                  </a>
                ) : (
                  <KineticText text={client.name} as="span" mode="decode" delay={Math.min(index * 0.02, 0.2)} />
                )}
              </h3>
              <small
                className="tabular-nums"
                style={{
                  color: '#7dd3fc',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                  marginLeft: 'auto',
                  padding: '3px 9px',
                  borderRadius: '999px',
                  background: 'rgba(56, 189, 248, 0.1)',
                  border: '1px solid rgba(56, 189, 248, 0.24)'
                }}
              >
                {client.years}
              </small>
            </div>
            <KineticText
              text={client.description}
              as="p"
              mode="words"
              delay={0.04}
              style={{ color: '#cbd5e1', margin: 0, lineHeight: 1.6 }}
            />
          </motion.article>
        ))}
      </div>
    </div>
  );
}
