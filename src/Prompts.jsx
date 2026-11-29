import React, { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  EASE_SMOOTH,
  KineticText,
  MotionBackdrop,
  SPRING_SPIN,
  ScrollProgressBar
} from './components/motion/MotionSystem';

const DEFAULT_PROMPTS = [
  { title: 'DevOps Code Review', description: 'Review infrastructure code for best practices', url: 'https://gist.github.com/Parkingpet/devops-code-review' },
  { title: 'AWS Architecture', description: 'Design scalable AWS infrastructure', url: 'https://gist.github.com/Parkingpet/aws-architecture' },
  { title: 'Kubernetes Deployment', description: 'Deploy and manage Kubernetes clusters', url: 'https://gist.github.com/Parkingpet/k8s-deployment' },
  { title: 'CI/CD Pipeline', description: 'Build automated deployment pipelines', url: 'https://gist.github.com/Parkingpet/cicd-pipeline' },
  { title: 'Security Hardening', description: 'Secure infrastructure and applications', url: 'https://gist.github.com/Parkingpet/security-hardening' },
  { title: 'Monitoring & Logging', description: 'Setup observability and alerting', url: 'https://gist.github.com/Parkingpet/monitoring-logging' },
  { title: 'Terraform IaC', description: 'Infrastructure as Code with Terraform', url: 'https://gist.github.com/Parkingpet/terraform-iac' },
  { title: 'Ansible Automation', description: 'Configuration management automation', url: 'https://gist.github.com/Parkingpet/ansible-automation' }
];

export default function Prompts() {
  const [prompts, setPrompts] = useState(() => {
    try {
      const saved = localStorage.getItem('userPrompts');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [motionPaused, setMotionPaused] = useState(() => {
    try {
      return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('userPrompts', JSON.stringify(prompts));
    } catch {
      // Ignore storage quota errors
    }
  }, [prompts]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim()) {
      const formattedDate = new Intl.DateTimeFormat(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(new Date());

      setPrompts((prev) => [
        { id: Date.now(), title: title.trim(), description: description.trim(), date: formattedDate },
        ...prev
      ]);
      setTitle('');
      setDescription('');
    }
  };

  const handleDelete = (id) => {
    setPrompts((prev) => prev.filter((p) => p.id !== id));
  };

  const navigateHome = (e) => {
    e.preventDefault();
    window.history.pushState(null, '', './');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <div data-motion={motionPaused ? 'paused' : 'active'}>
        <ScrollProgressBar />
        <MotionBackdrop motionPaused={motionPaused} />

        <motion.div
          style={styles.content}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_SMOOTH }}
        >
          <div className="spin-stage" style={styles.container}>
            <a href="#prompts-main" className="skip-link">Skip to prompt repository</a>

            <motion.header
              className="spin-panel"
              style={styles.header}
              initial={{ opacity: 0, rotateX: -70, rotateY: -16, scale: 0.94 }}
              animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1 }}
              transition={SPRING_SPIN}
            >
              <div style={styles.headerTop}>
                <a href="./" onClick={navigateHome} style={styles.backLink}>
                  ← Back to Resume
                </a>
                <button
                  type="button"
                  onClick={() => setMotionPaused((prev) => !prev)}
                  aria-pressed={motionPaused}
                  style={styles.motionButton}
                >
                  {motionPaused ? 'Resume Motion' : 'Pause Motion'}
                </button>
              </div>
              <KineticText text="Prompt Repository" as="h1" mode="decode" style={styles.h1} />
              <KineticText
                text="DevOps & Infrastructure Automation Prompts"
                as="p"
                mode="words"
                delay={0.12}
                style={styles.subtitle}
              />
            </motion.header>

            <main id="prompts-main" className="page-main" style={styles.main}>
              <motion.section
                className="spin-panel"
                style={styles.section}
                initial={{ opacity: 0, rotateY: -180, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
                transition={{ ...SPRING_SPIN, delay: 0.08 }}
              >
                <KineticText text="Submit New Prompt" as="h2" mode="decode" style={styles.h2} />
                <form onSubmit={handleSubmit} style={styles.form}>
                  <label style={styles.label}>
                    <span>Prompt Title</span>
                    <input
                      type="text"
                      name="promptTitle"
                      autoComplete="off"
                      placeholder="e.g. Zero-Downtime Kubernetes Rollout…"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      style={styles.input}
                      required
                    />
                  </label>
                  <label style={styles.label}>
                    <span>Prompt Description</span>
                    <textarea
                      name="promptDescription"
                      autoComplete="off"
                      placeholder="Describe the automation workflow or target infrastructure…"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      style={styles.textarea}
                    />
                  </label>
                  <motion.button
                    type="submit"
                    style={styles.submitBtn}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Save Prompt
                  </motion.button>
                </form>
              </motion.section>

              <AnimatePresence>
                {prompts.length > 0 && (
                  <motion.section
                    style={styles.section}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.35, ease: EASE_SMOOTH }}
                  >
                    <h2 style={styles.h2} className="tabular-nums">
                      Your Saved Prompts ({prompts.length})
                    </h2>
                    <div style={styles.promptGrid}>
                      <AnimatePresence>
                        {prompts.map((prompt) => (
                          <motion.article
                            key={prompt.id}
                            layout
                            className="motion-card"
                            style={styles.promptCard}
                            initial={{ opacity: 0, scale: 0.96, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: -8 }}
                            transition={{ duration: 0.25, ease: EASE_SMOOTH }}
                            whileHover={{ y: -3 }}
                          >
                            <h3 style={styles.promptTitle}>{prompt.title}</h3>
                            <p style={styles.promptDesc}>{prompt.description || 'No description provided.'}</p>
                            <div style={styles.cardFooter}>
                              <span style={styles.promptDate}>{prompt.date}</span>
                              <button
                                type="button"
                                onClick={() => handleDelete(prompt.id)}
                                style={styles.deleteBtn}
                              >
                                Delete
                              </button>
                            </div>
                          </motion.article>
                        ))}
                      </AnimatePresence>
                    </div>
                  </motion.section>
                )}
              </AnimatePresence>

              <motion.section
                className="spin-panel"
                style={styles.section}
                initial={{ opacity: 0, rotateY: 180, scale: 0.92, y: 22 }}
                whileInView={{ opacity: 1, rotateY: 0, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ ...SPRING_SPIN, delay: 0.12 }}
              >
                <KineticText text="Featured Prompts" as="h2" mode="decode" style={styles.h2} />
                <div style={styles.promptGrid}>
                  {DEFAULT_PROMPTS.map((prompt, index) => (
                    <motion.a
                      key={prompt.title}
                      href={prompt.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="motion-card orbit-card"
                      style={styles.promptCard}
                      initial={{ opacity: 0, rotateY: index % 2 === 0 ? -90 : 90, y: 14 }}
                      whileInView={{ opacity: 1, rotateY: 0, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ ...SPRING_SPIN, delay: 0.05 + index * 0.05 }}
                      whileHover={{ y: -4, rotateY: 6 }}
                    >
                      <KineticText text={prompt.title} as="h3" mode="decode" delay={index * 0.04} style={styles.promptTitle} />
                      <KineticText text={prompt.description} as="p" mode="words" delay={0.06 + index * 0.03} style={styles.promptDesc} />
                      <span style={styles.promptLink}>View Gist →</span>
                    </motion.a>
                  ))}
                </div>
              </motion.section>
            </main>

            <footer style={styles.footer}>
              <p>ParkingPet DevOps Prompt Library</p>
              <p><a href="./" onClick={navigateHome} style={styles.footerLink}>Back to Resume</a></p>
            </footer>
          </div>
        </motion.div>
      </div>
    </MotionConfig>
  );
}

const styles = {
  content: {
    position: 'relative',
    zIndex: 1
  },
  container: {
    maxWidth: '1120px',
    margin: '0 auto',
    padding: '28px 18px 60px',
    color: '#e2e8f0',
    fontFamily: 'var(--font-sans)',
    lineHeight: 1.55
  },
  header: {
    background: 'linear-gradient(180deg, rgba(16, 28, 52, 0.88), rgba(8, 13, 26, 0.92))',
    border: '1px solid rgba(56, 189, 248, 0.28)',
    borderRadius: '16px',
    padding: '20px 22px',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: '0 20px 44px rgba(2, 6, 23, 0.48)',
    marginBottom: '18px'
  },
  headerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
    marginBottom: '14px'
  },
  h1: {
    margin: '0 0 6px',
    fontSize: '32px',
    letterSpacing: '-0.02em',
    color: '#7ee7ff',
    textWrap: 'balance'
  },
  subtitle: {
    margin: 0,
    color: '#94a3b8',
    fontSize: '15px'
  },
  backLink: {
    display: 'inline-flex',
    alignItems: 'center',
    color: '#7ee7ff',
    textDecoration: 'none',
    fontSize: '13px',
    padding: '7px 12px',
    border: '1px solid rgba(56, 189, 248, 0.45)',
    borderRadius: '8px',
    background: 'rgba(56, 189, 248, 0.1)',
    fontWeight: 600,
    transition: 'background-color 0.2s ease, border-color 0.2s ease'
  },
  motionButton: {
    padding: '6px 12px',
    borderRadius: '999px',
    border: '1px solid rgba(56, 189, 248, 0.35)',
    background: 'rgba(15, 23, 42, 0.72)',
    color: '#bae6fd',
    fontSize: '12px',
    fontWeight: 600,
    cursor: 'pointer'
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px'
  },
  section: {
    background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.82), rgba(7, 11, 22, 0.92))',
    border: '1px solid rgba(56, 189, 248, 0.2)',
    borderRadius: '14px',
    padding: '18px 20px',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    boxShadow: '0 16px 34px rgba(2, 6, 23, 0.4)'
  },
  h2: {
    margin: '0 0 12px',
    fontSize: '17px',
    color: '#00d9ff',
    letterSpacing: '-0.01em'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  label: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    fontSize: '12.5px',
    fontWeight: 600,
    color: '#cbd5e1'
  },
  input: {
    background: 'rgba(15, 23, 42, 0.85)',
    border: '1px solid rgba(56, 189, 248, 0.25)',
    borderRadius: '8px',
    color: '#e2e8f0',
    padding: '11px 12px',
    fontSize: '13px'
  },
  textarea: {
    background: 'rgba(15, 23, 42, 0.85)',
    border: '1px solid rgba(56, 189, 248, 0.25)',
    borderRadius: '8px',
    color: '#e2e8f0',
    padding: '11px 12px',
    fontSize: '13px',
    minHeight: '96px',
    resize: 'vertical'
  },
  submitBtn: {
    alignSelf: 'flex-start',
    padding: '10px 18px',
    background: 'linear-gradient(135deg, #00d9ff, #38bdf8)',
    border: 'none',
    borderRadius: '8px',
    color: '#03101a',
    cursor: 'pointer',
    fontSize: '13px',
    fontWeight: 700
  },
  promptGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '14px'
  },
  promptCard: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '16px',
    color: '#e2e8f0',
    textDecoration: 'none'
  },
  promptTitle: {
    margin: '0 0 6px',
    fontSize: '15.5px',
    color: '#7ee7ff',
    fontWeight: 600
  },
  promptDesc: {
    margin: '0 0 12px',
    fontSize: '13.5px',
    color: '#94a3b8'
  },
  cardFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px'
  },
  promptDate: {
    fontSize: '12px',
    color: '#64748b'
  },
  promptLink: {
    display: 'inline-block',
    color: '#34d399',
    fontSize: '13px',
    fontWeight: 600
  },
  deleteBtn: {
    padding: '5px 11px',
    background: 'rgba(239, 68, 68, 0.16)',
    border: '1px solid rgba(239, 68, 68, 0.45)',
    borderRadius: '6px',
    color: '#fca5a5',
    cursor: 'pointer',
    fontSize: '12px',
    fontWeight: 600
  },
  footer: {
    marginTop: '30px',
    color: '#94a3b8',
    fontSize: '12.5px',
    textAlign: 'center'
  },
  footerLink: {
    color: '#7dd3fc',
    textDecoration: 'none'
  }
};
