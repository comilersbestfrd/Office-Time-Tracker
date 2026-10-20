'use client';

import React from 'react';
import styles from './Footer.module.css';

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className={`${styles.footerWrapper} ${className || ''}`}>
      {/* Luminous Gradient Divider */}
      <div className={styles.glowingDivider} aria-hidden="true" />

      <div className={styles.footerContainer}>
        {/* Animated Title Box */}
        <div className={styles.titleBox}>
          {/* Subtle light beam sweep effect */}
          <div className={styles.lightBeam} aria-hidden="true" />

          {/* Badge */}
          <div className={styles.creatorBadge}>
            <span className={styles.sparkleIcon}>✦</span>
            <span>PORTFOLIO SHOWCASE</span>
            <span className={styles.sparkleIcon}>✦</span>
          </div>

          {/* Animative Title: Created By Madhavdas */}
          <h2 className={styles.animatedTitle}>
            <span className={styles.createdPrefix}>Created By</span>
            <span className={styles.creatorName}>
              Madhavdas
            </span>
            <span className={styles.sparkleDot} aria-hidden="true">✨</span>
          </h2>
        </div>

        {/* Tagline */}
        <p className={styles.tagline}>
          Crafted with passion for precision work tracking, seamless break management, and workplace productivity.
        </p>

        {/* Metadata Bar & Actions */}
        <div className={styles.metaBar}>
          <div className={styles.metaItem}>
            <span className={styles.statusIndicator} aria-hidden="true"></span>
            <span>Office Timer v2.5</span>
          </div>

          <span className={styles.metaDot}>•</span>

          <div className={styles.metaItem}>
            <span>Crafted with</span>
            <span className={styles.heartIcon} aria-label="love">❤️</span>
          </div>

          <span className={styles.metaDot}>•</span>

          <div className={styles.metaItem}>
            <span>© {currentYear} All Rights Reserved</span>
          </div>

          <span className={styles.metaDot}>•</span>

          <button
            type="button"
            onClick={handleScrollTop}
            className={styles.backToTopBtn}
            title="Scroll back to top"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="18 15 12 9 6 15" />
            </svg>
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
