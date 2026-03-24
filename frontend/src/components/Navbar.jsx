import React, { useState, useEffect, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { colors, gradients } from '../constants/colors';
import './Navbar.css';

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const theme = useContext(ThemeContext);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMenuOpen(false);
    }
  };

  return (
    <nav
      className="navbar"
      style={{
        background: scrolled
          ? theme.isDarkMode
            ? 'rgba(38, 70, 83, 0.95)'
            : 'rgba(244, 244, 244, 0.95)'
          : 'transparent',
        borderBottom: scrolled ? `1px solid ${theme.borderColor}` : 'none',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        color: theme.text,
      }}
    >
      <div className="navbar-container">
        <div className="navbar-logo">
          <span style={{ color: colors.primary, fontWeight: 'bold', fontSize: '24px' }}>
            EF
          </span>
        </div>

        {/* Desktop Menu */}
        <ul className="nav-menu">
          <li>
            <button
              onClick={() => scrollToSection('about')}
              className="nav-link"
              style={{ color: theme.text }}
            >
              About
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('skills')}
              className="nav-link"
              style={{ color: theme.text }}
            >
              Skills
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('projects')}
              className="nav-link"
              style={{ color: theme.text }}
            >
              Projects
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="nav-link"
              style={{ color: theme.text }}
            >
              Testimonials
            </button>
          </li>
          <li>
            <button
              onClick={() => scrollToSection('contact')}
              className="nav-link"
              style={{ color: theme.text }}
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={theme.toggleTheme}
          style={{
            background: colors.primary,
            color: '#264653',
          }}
          title="Toggle dark/light mode"
        >
          {theme.isDarkMode ? '☀️' : '🌙'}
        </button>

        {/* Hamburger Menu */}
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: theme.text }}
        >
          <span
            style={{
              background: theme.text,
              transform: menuOpen ? 'rotate(45deg) translateY(8px)' : 'none',
            }}
          />
          <span
            style={{
              background: theme.text,
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              background: theme.text,
              transform: menuOpen ? 'rotate(-45deg) translateY(-8px)' : 'none',
            }}
          />
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="mobile-menu"
          style={{
            background: theme.isDarkMode ? '#1a1a1a' : '#FFFFFF',
            borderTop: `1px solid ${theme.borderColor}`,
          }}
        >
          <button
            onClick={() => scrollToSection('about')}
            className="mobile-menu-link"
            style={{ color: theme.text }}
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="mobile-menu-link"
            style={{ color: theme.text }}
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="mobile-menu-link"
            style={{ color: theme.text }}
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('testimonials')}
            className="mobile-menu-link"
            style={{ color: theme.text }}
          >
            Testimonials
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="mobile-menu-link"
            style={{ color: theme.text }}
          >
            Contact
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
