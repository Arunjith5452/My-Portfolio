'use client';

import { useEffect, useState, useRef } from 'react';
import { m, AnimatePresence, useReducedMotion } from 'framer-motion';

import styles from './LoadingScreen.module.scss';

const MIN_LOAD_TIME = 1200;
const MAX_LOAD_TIME = 3500;

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
  const reduceMotion = useReducedMotion();
  const isLoadedRef = useRef(false);

  useEffect(() => {
    if (sessionStorage.getItem('portfolio_loaded')) {
      queueMicrotask(() => setVisible(false));
      return;
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startTime = Date.now();
    let animFrame: number;

    const checkReadiness = async () => {
      try {
        if (typeof document !== 'undefined' && 'fonts' in document) {
          await document.fonts.ready;
        }
      } catch {
        // empty
      }

      if (document.readyState === 'complete') {
        isLoadedRef.current = true;
      } else {
        const onWindowLoad = () => {
          isLoadedRef.current = true;
          window.removeEventListener('load', onWindowLoad);
        };
        window.addEventListener('load', onWindowLoad);
      }
    };

    checkReadiness();

    const fallbackTimer = setTimeout(() => {
      isLoadedRef.current = true;
    }, MAX_LOAD_TIME);

    let currentProgress = 0;
    let hasCompleted = false;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const isReady = isLoadedRef.current && elapsed >= MIN_LOAD_TIME;

      if (isReady) {
        currentProgress += (100 - currentProgress) * 0.18 + 0.6;
        if (currentProgress >= 100) {
          currentProgress = 100;
          setProgress(100);

          if (!hasCompleted) {
            hasCompleted = true;
            setTimeout(() => {
              setVisible(false);
              document.body.style.overflow = originalOverflow;
              sessionStorage.setItem('portfolio_loaded', '1');
            }, 250);
          }
          return;
        }
      } else {
        const ratio = Math.min(elapsed / 2000, 1);
        const easeOut = 1 - Math.pow(1 - ratio, 3);
        const target = easeOut * 88;
        currentProgress = Math.max(currentProgress, target);
      }

      setProgress(currentProgress);
      animFrame = requestAnimationFrame(tick);
    };

    animFrame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animFrame);
      clearTimeout(fallbackTimer);
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          className={styles.loader}
          initial={{ opacity: 1 }}
          exit={
            reduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 1.04, filter: 'blur(12px)' }
          }
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
        >
          <span className={styles.srOnly}>
            {progress < 100
              ? 'Loading Arunjith portfolio, please wait...'
              : 'Portfolio loaded successfully.'}
          </span>

          <div className={styles.orb1} aria-hidden="true" />
          <div className={styles.orb2} aria-hidden="true" />

          <div className={styles.content}>
            <m.div
              className={styles.logoWrap}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              aria-hidden="true"
            >
              <svg
                className={styles.logoSvg}
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Logo"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="url(#ringGrad)"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                  className={styles.ringRotate}
                />
                <path
                  d="M40 14 L62 27 L62 53 L40 66 L18 53 L18 27 Z"
                  stroke="url(#hexGrad)"
                  strokeWidth="1.5"
                  fill="none"
                  className={styles.hexDraw}
                />
                <text
                  x="50%"
                  y="53%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  className={styles.initials}
                  fill="url(#textGrad)"
                >
                  AKS
                </text>
                <defs>
                  <linearGradient id="ringGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                  <linearGradient id="hexGrad" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#c084fc" />
                  </linearGradient>
                  <linearGradient id="textGrad" x1="0" y1="0" x2="80" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#c084fc" />
                  </linearGradient>
                </defs>
              </svg>

              <div className={styles.logoGlow} />
            </m.div>

            <m.p
              className={styles.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: [0.23, 1, 0.32, 1] }}
            >
              Arunjith K S
            </m.p>

            <m.p
              className={styles.role}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              Full Stack Developer
            </m.p>

            <m.div
              className={styles.progressWrap}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.6 }}
            >
              <div
                className={styles.progressTrack}
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Page loading progress"
              >
                <div
                  className={styles.progressFill}
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className={styles.progressLabel} aria-hidden="true">
                {Math.round(progress)}%
              </span>
            </m.div>
          </div>

          <div className={styles.cornerTL} aria-hidden="true" />
          <div className={styles.cornerBR} aria-hidden="true" />
        </m.div>
      )}
    </AnimatePresence>
  );
}
