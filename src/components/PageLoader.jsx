import React, { useState, useEffect } from 'react';
import './PageLoader.css';

const PageLoader = () => {
  const [isHiding, setIsHiding] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  useEffect(() => {
    // Start exit animation after 1.8 seconds
    const hideTimer = setTimeout(() => {
      setIsHiding(true);
    }, 1800);

    // Completely remove from DOM after 2.5 seconds
    const removeTimer = setTimeout(() => {
      setIsRemoved(true);
    }, 2500);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (isRemoved) return null;

  return (
    <div className={`modern-loader-wrapper ${isHiding ? 'fade-out-up' : ''}`}>
      <div className="modern-loader-content">
        <div className="spinner-container">
          <svg className="spinner-svg" viewBox="0 0 100 100">
            <defs>
              <linearGradient id="loader-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-primary, #fe6b12)" />
                <stop offset="100%" stopColor="#ff3e3e" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            {/* Outer dynamic rotating ring */}
            <circle
              cx="50" cy="50" r="45"
              stroke="url(#loader-gradient)"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="283"
              className="modern-spinner-circle"
              strokeLinecap="round"
            />
            {/* Inner dashed ring for depth */}
            <circle
              cx="50" cy="50" r="38"
              stroke="rgba(254, 107, 18, 0.3)"
              strokeWidth="0.5"
              fill="none"
              strokeDasharray="4 6"
              className="inner-spinner-circle"
            />
          </svg>
          <div className="teefusion-text-container">
            <span className="teefusion-text">TeeFusion</span>
          </div>
        </div>
        <div className="modern-loading-subtitle">Preparing Your Experience...</div>
      </div>

      {/* Dynamic Background Grid Pattern for ultra modern aesthetic */}
      <div className="loader-bg-grid"></div>
    </div>
  );
};

export default PageLoader;
