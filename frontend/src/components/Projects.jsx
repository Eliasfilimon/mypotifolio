import React, { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { colors } from '../constants/colors';
import './Projects.css';

const Projects = () => {
  const theme = useContext(ThemeContext);

  const projects = [
    {
      id: 1,
      title: 'Invoice Generator SaaS',
      description: 'A powerful web-based invoice generation system for Tanzanian SMEs, enabling businesses to create, customize, and manage invoices effortlessly. Features PDF export, multi-currency support, and cloud storage.',
      tech: ['React', 'Spring Boot', 'PostgreSQL', 'Stripe API'],
      demoLink: '#',
      githubLink: '#',
      image: '📄',
      color: colors.primary,
    },
    {
      id: 2,
      title: 'Matofali ERP System',
      description: 'Comprehensive brick-making enterprise resource planning solution with POS, accounting, fleet management, and manufacturing modules. Supports offline operation with cloud sync for distributed operations.',
      tech: ['React Native', 'Node.js', 'MongoDB', 'Firebase'],
      demoLink: 'https://possystem-1-ia7e.onrender.com/',
      githubLink: '#',
      image: '🏭',
      color: colors.secondary,
    },
    {
      id: 3,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce platform with real-time inventory management, secure payment processing, and analytics dashboard. Deployed on DigitalOcean with Docker containerization.',
      tech: ['React', 'Spring Boot', 'PostgreSQL', 'Docker'],
      demoLink: '#',
      githubLink: '#',
      image: '🛒',
      color: colors.accent,
    },
  ];

  return (
    <section
      id="projects"
      className="projects"
      style={{
        background: theme.isDarkMode ? '#264653' : '#F4F4F4',
        color: theme.text,
      }}
    >
      <div className="projects-container">
        <h2 className="section-title" style={{ color: colors.primary }}>
          Featured Projects
        </h2>
        <p className="section-subtitle">
          Building innovative solutions for Tanzanian businesses
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card"
              style={{
                borderColor: project.color,
                background: theme.isDarkMode ? 'rgba(26, 26, 26, 0.8)' : 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="project-image" style={{ background: project.color }}>
                {project.image}
              </div>

              <div className="project-content">
                <h3 style={{ color: project.color }}>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech, index) => (
                    <span
                      key={index}
                      className="tech-badge"
                      style={{
                        background: `${project.color}20`,
                        color: project.color,
                        borderColor: project.color,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <a href={project.demoLink} className="project-link" style={{ color: project.color }}>
                    �� Live Demo
                  </a>
                  <a href={project.githubLink} className="project-link" style={{ color: project.color }}>
                    💻 GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
