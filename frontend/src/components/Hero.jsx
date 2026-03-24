import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { colors, gradients } from '../constants/colors';
import './Hero.css';

const Hero = () => {
  const theme = useContext(ThemeContext);
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'Full-Stack Innovator Building Tanzania\'s Digital Future';
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayedText((prev) => prev + fullText[index]);
        setIndex(index + 1);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [index, fullText]);

  return (
    <section
      id="hero"
      className="hero"
      style={{
        background: theme.isDarkMode
          ? `${gradients.sunsetGradient}, url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><defs><pattern id="bricks" patternUnits="userSpaceOnUse" width="60" height="60"><rect width="60" height="60" fill="%23264653" opacity="0.05"/><rect x="0" y="0" width="60" height="30" fill="none" stroke="%23F4A261" stroke-width="1" opacity="0.1"/><rect x="0" y="30" width="60" height="30" fill="none" stroke="%23F4A261" stroke-width="1" opacity="0.1"/></pattern></defs><rect width="1200" height="600" fill="%23264653"/><rect width="1200" height="600" fill="url(%23bricks)"/></svg>')`
          : `linear-gradient(135deg, #F4F4F4 0%, #e5e5e5 100%), url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600"><defs><pattern id="bricks" patternUnits="userSpaceOnUse" width="60" height="60"><rect width="60" height="60" fill="%23ffffff" opacity="0.5"/><rect x="0" y="0" width="60" height="30" fill="none" stroke="%23F4A261" stroke-width="1" opacity="0.2"/><rect x="0" y="30" width="60" height="30" fill="none" stroke="%23F4A261" stroke-width="1" opacity="0.2"/></pattern></defs><rect width="1200" height="600" fill="%23F4F4F4"/><rect width="1200" height="600" fill="url(%23bricks)"/></svg>')`,
        backgroundSize: 'cover, 100px 100px',
        backgroundPosition: 'center, 0 0',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="hero-overlay" style={{ background: gradients.darkOverlay }}></div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title" style={{ color: colors.primary }}>
            Elias Filimon
          </h1>

          <p className="hero-subtitle" style={{ color: colors.accent, minHeight: '80px' }}>
            {displayedText}
            <span className="typing-cursor">|</span>
          </p>

          <p className="hero-description" style={{ color: theme.text }}>
            Software Engineer | SaaS Entrepreneur | UDOM Final-Year
          </p>

          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              style={{ background: colors.primary, color: '#264653' }}
            >
              View Projects
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => window.open('https://github.com', '_blank')}
              style={{ borderColor: colors.secondary, color: colors.secondary }}
            >
              GitHub
            </button>
          </div>

          <div className="hero-socials">
            <a href="#" title="LinkedIn" style={{ color: colors.secondary }}>
              💼
            </a>
            <a href="#" title="Twitter" style={{ color: colors.accent }}>
              🐦
            </a>
            <a href="#" title="YouTube" style={{ color: colors.primary }}>
              ▶️
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div
            className="avatar-placeholder"
            style={{
              width: '280px',
              height: '280px',
              borderRadius: '50%',
              background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '120px',
              boxShadow: `0 20px 60px rgba(244, 162, 97, 0.3)`,
            }}
          >
            😊
          </div>
        </div>
      </div>

      <div
        className="scroll-indicator"
        style={{ color: colors.accent }}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
      >
        <span>Scroll to explore</span>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 2v14m0 0l-6-6m6 6l6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;

