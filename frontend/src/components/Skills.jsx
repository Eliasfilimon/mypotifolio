import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { colors } from '../constants/colors';
import './Skills.css';

const Skills = () => {
  const theme = useContext(ThemeContext);

  const techStack = [
    { name: 'React', icon: '⚛️', color: '#61dafb' },
    { name: 'Spring Boot', icon: '🍃', color: '#6CB33F' },
    { name: 'PostgreSQL', icon: '🐘', color: '#336791' },
    { name: 'Node.js', icon: '📦', color: '#68A063' },
    { name: 'JavaScript', icon: '💛', color: '#F7DF1E' },
    { name: 'HTML/CSS', icon: '🎨', color: '#E34C26' },
    { name: 'Docker', icon: '🐳', color: '#2496ED' },
    { name: 'Linux', icon: '🐧', color: '#FCC624' },
    { name: 'MongoDB', icon: '🍃', color: '#13AA52' },
    { name: 'Firebase', icon: '🔥', color: '#FFCA28' },
    { name: 'Git', icon: '📚', color: '#F1502F' },
    { name: 'DigitalOcean', icon: '☁️', color: '#0080FF' },
  ];

  return (
    <section
      id="skills"
      className="skills"
      style={{
        background: theme.isDarkMode ? '#1a1a1a' : '#FFFFFF',
        color: theme.text,
      }}
    >
      <div className="skills-container">
        <h2 className="section-title" style={{ color: colors.secondary }}>
          Tech Stack & Skills
        </h2>

        <div className="tech-grid">
          {techStack.map((tech, index) => (
            <div
              key={index}
              className="tech-card"
              style={{
                borderColor: colors.primary,
                background: theme.isDarkMode ? 'rgba(244, 162, 97, 0.05)' : 'rgba(244, 162, 97, 0.1)',
              }}
            >
              <div className="tech-icon">{tech.icon}</div>
              <p className="tech-name">{tech.name}</p>
            </div>
          ))}
        </div>

        <div className="skills-highlight">
          <h3 style={{ color: colors.accent }}>What I Build</h3>
          <div className="highlight-grid">
            <div className="highlight-item">
              <span className="highlight-icon">💼</span>
              <p><strong>SaaS Solutions:</strong> Invoice generators, ERP systems for SMEs</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">📱</span>
              <p><strong>Full-Stack Apps:</strong> Offline-capable, responsive, scalable</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">☁️</span>
              <p><strong>Cloud Deployment:</strong> DigitalOcean, containerized solutions</p>
            </div>
            <div className="highlight-item">
              <span className="highlight-icon">🔧</span>
              <p><strong>System Admin:</strong> Linux, DevOps, CI/CD pipelines</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
