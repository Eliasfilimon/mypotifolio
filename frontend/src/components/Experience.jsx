import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      location: 'Remote',
      period: '2023 - Present',
      description: 'Leading development of enterprise web applications using React, Spring Boot, and PostgreSQL.',
      achievements: [
        'Architected and implemented microservices-based e-commerce platform',
        'Improved application performance by 40% through optimization',
        'Mentored junior developers and conducted code reviews',
        'Implemented CI/CD pipelines reducing deployment time by 60%'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Innovations',
      location: 'New York, NY',
      period: '2021 - 2023',
      description: 'Developed and maintained multiple web applications for various clients.',
      achievements: [
        'Built RESTful APIs serving 100K+ daily requests',
        'Developed responsive frontend applications using React',
        'Implemented database optimization reducing query time by 50%',
        'Collaborated with cross-functional teams in agile environment'
      ]
    },
    {
      title: 'Junior Software Developer',
      company: 'StartUp Ventures',
      location: 'San Francisco, CA',
      period: '2020 - 2021',
      description: 'Contributed to development of web applications and learned best practices.',
      achievements: [
        'Developed features for customer-facing web applications',
        'Participated in agile development processes',
        'Fixed bugs and improved code quality',
        'Collaborated with senior developers on complex features'
      ]
    }
  ];

  return (
    <section id="experience" className="experience">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2>Work Experience</h2>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title + exp.company}
              className="timeline-item"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div className="timeline-content">
                <div className="timeline-header">
                  <h3 className="job-title">{exp.title}</h3>
                  <div className="company-info">
                    <span className="company-name">
                      <FaBriefcase /> {exp.company}
                    </span>
                    <span className="location">
                      <FaMapMarkerAlt /> {exp.location}
                    </span>
                    <span className="period">
                      <FaCalendar /> {exp.period}
                    </span>
                  </div>
                </div>
                
                <p className="job-description">{exp.description}</p>
                
                <ul className="achievements">
                  {exp.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
              
              <div className="timeline-marker"></div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
