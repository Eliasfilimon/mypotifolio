import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { colors } from '../constants/colors';
import './About.css';

const About = () => {
  const theme = useContext(ThemeContext);

  const skills = [
    { category: 'Frontend', icon: '⚛️', items: ['React', 'JavaScript', 'HTML/CSS', 'Responsive Design'] },
    { category: 'Backend', icon: '🌱', items: ['Spring Boot', 'Node.js', 'RESTful APIs', 'Microservices'] },
    { category: 'Database', icon: '🐘', items: ['PostgreSQL', 'MongoDB', 'Firebase', 'Data Modeling'] },
    { category: 'DevOps', icon: '🐧', items: ['Linux Admin', 'Docker', 'DigitalOcean', 'CI/CD'] },
  ];

  return (
    <section
      id="about"
      className="about"
      style={{
        background: theme.isDarkMode ? '#264653' : '#F4F4F4',
        color: theme.text,
      }}
    >
      <div className="about-container">
        <h2 className="section-title" style={{ color: colors.primary }}>
          About Me
        </h2>

        <div className="about-grid">
          <div className="about-bio">
            <h3 style={{ color: colors.secondary }}>Building Digital Solutions for Tanzania</h3>
            <p>
              I'm a final-year Software Engineering student at the University of Dodoma, 
              passionate about creating innovative SaaS solutions for Tanzanian SMEs. My journey began with 
              a vision to solve real-world problems—from invoice generators to comprehensive ERP systems.
            </p>

            <p>
              My tech stack spans React, Spring Boot, and PostgreSQL, deployed on DigitalOcean with strong 
              Linux administration practices.
            </p>
          </div>

          <div className="skills-timeline">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="skill-card"
                style={{
                  borderColor: colors.accent,
                  background: theme.isDarkMode ? 'rgba(232, 196, 106, 0.05)' : 'rgba(232, 196, 106, 0.1)',
                }}
              >
                <div className="skill-icon">{skill.icon}</div>
                <h4 style={{ color: colors.accent }}>{skill.category}</h4>
                <ul>
                  {skill.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
