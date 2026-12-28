import React, { useState, useEffect } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';
import Header from './components/header/Header';
import StickyNav from './components/header/StickyNav';
import Loading from './components/loading/Loading';
import Summary from './components/summary/Summary';
import Tools from './components/tools/Tools';
import Experience from './components/experience/Experience';
import Skills from './components/skills/Skills';
import Projects from './components/projects/Projects';
import Education from './components/education/Education';
import Clients from './components/clients/Clients';
import MCPServers from './components/mcp/MCPServers';
import Footer from './components/footer/Footer';
import { initVisitorAnalytics } from './utils/analytics';
import {
  EASE_SMOOTH,
  MotionBackdrop,
  MotionSection,
  ScrollProgressBar
} from './components/motion/MotionSystem';

export default function App() {
  const [loading, setLoading] = useState(() => {
    try {
      return sessionStorage.getItem('parkingpet_boot_seen') !== '1';
    } catch {
      return true;
    }
  });
  const [progress, setProgress] = useState(0);
  const [motionPaused, setMotionPaused] = useState(() => {
    try {
      return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    return initVisitorAnalytics();
  }, []);

  useEffect(() => {
    if (!loading) return undefined;

    const interval = setInterval(() => {
      setProgress((p) => (p < 92 ? Math.min(92, p + 12 + Math.random() * 14) : p));
    }, 75);

    const timer = setTimeout(() => {
      setProgress(100);
      try {
        sessionStorage.setItem('parkingpet_boot_seen', '1');
      } catch {
        // Ignore private-mode storage restrictions
      }
      setTimeout(() => setLoading(false), 160);
      clearInterval(interval);
    }, 720);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [loading]);

  useEffect(() => {
    if (!loading) {
      const handleHashChange = () => {
        const hash = window.location.hash;
        if (hash) {
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: motionPaused ? 'auto' : 'smooth', block: 'start' });
          }
        }
      };

      handleHashChange();
      window.addEventListener('hashchange', handleHashChange);
      return () => window.removeEventListener('hashchange', handleHashChange);
    }
  }, [loading, motionPaused]);

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <LayoutGroup>
        <div data-motion={motionPaused ? 'paused' : 'active'}>
          <AnimatePresence>
            {loading && <Loading key="loader" progress={progress} />}
          </AnimatePresence>

          {!loading && (
            <>
              <ScrollProgressBar />
              <StickyNav
                motionPaused={motionPaused}
                onToggleMotion={() => setMotionPaused((prev) => !prev)}
              />
              <MotionBackdrop motionPaused={motionPaused} />
              <motion.div
                style={styles.content}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: EASE_SMOOTH }}
              >
                <div className="spin-stage" style={styles.container}>
                  <a href="#main-content" className="skip-link">Skip to main content</a>
                  <Header
                    motionPaused={motionPaused}
                    onToggleMotion={() => setMotionPaused((prev) => !prev)}
                  />
                  <main id="main-content" className="page-main">
                    <MotionSection id="summary" spinDirection={1}><Summary /></MotionSection>
                    <MotionSection id="skills" delay={0.05} spinDirection={-1}><Skills /></MotionSection>
                    <MotionSection id="projects" delay={0.05} spinDirection={1}><Projects /></MotionSection>
                    <MotionSection id="experience" delay={0.05} spinDirection={-1}><Experience /></MotionSection>
                    <MotionSection id="education" delay={0.05} spinDirection={1}><Education /></MotionSection>
                    <MotionSection id="clients" delay={0.05} spinDirection={-1}><Clients /></MotionSection>
                    <MotionSection id="tools" delay={0.05} spinDirection={1}><Tools /></MotionSection>
                    <MotionSection id="mcp-servers" delay={0.05} spinDirection={-1}><MCPServers /></MotionSection>
                  </main>
                  <Footer />
                </div>
              </motion.div>
            </>
          )}
        </div>
      </LayoutGroup>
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
    padding: '18px 16px 40px',
    color: '#e2e8f0',
    fontFamily: 'Inter, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    lineHeight: 1.5,
    fontSize: '16px'
  }
};
