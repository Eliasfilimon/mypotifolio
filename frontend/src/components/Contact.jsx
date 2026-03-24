import React, { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { colors } from '../constants/colors';
import './Contact.css';

const Contact = () => {
  const theme = useContext(ThemeContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section
      id="contact"
      className="contact"
      style={{
        background: theme.isDarkMode ? '#264653' : '#F4F4F4',
        color: theme.text,
      }}
    >
      <div className="contact-container">
        <h2 className="section-title" style={{ color: colors.primary }}>
          Get In Touch
        </h2>
        <p className="section-subtitle">
          Let's collaborate and build something amazing together
        </p>

        <div className="contact-grid">
          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{
                  background: theme.isDarkMode ? '#1a1a1a' : '#FFFFFF',
                  borderColor: colors.primary,
                  color: theme.text,
                }}
              />
            </div>

            <div className="form-group">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{
                  background: theme.isDarkMode ? '#1a1a1a' : '#FFFFFF',
                  borderColor: colors.primary,
                  color: theme.text,
                }}
              />
            </div>

            <div className="form-group">
              <textarea
                name="message"
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
                style={{
                  background: theme.isDarkMode ? '#1a1a1a' : '#FFFFFF',
                  borderColor: colors.primary,
                  color: theme.text,
                }}
              />
            </div>

            <button
              type="submit"
              className="submit-btn"
              style={{
                background: colors.primary,
                color: '#264653',
              }}
            >
              {submitted ? '✓ Message Sent!' : 'Send Message'}
            </button>
          </form>

          {/* Contact Info */}
          <div className="contact-info">
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <h4 style={{ color: colors.secondary }}>Location</h4>
                <p>Dar es Salaam, Tanzania</p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <h4 style={{ color: colors.secondary }}>Email</h4>
                <p>
                  <a
                    href="mailto:eliasfilimon26@gmail.com"
                    style={{ color: colors.accent }}
                  >
                    eliasfilimon26@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="info-item">
              <span className="info-icon">📱</span>
              <div>
                <h4 style={{ color: colors.secondary }}>WhatsApp</h4>
                <p>
                  <a href="https://wa.me/0743289749" style={{ color: colors.accent }}>
                    +255 743 289 749
                  </a>
                </p>
              </div>
            </div>

            <div className="social-links">
              <h4 style={{ color: colors.secondary }}>Connect With Me</h4>
              <div className="links-grid">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: colors.primary, color: '#264653' }}
                >
                  💻 GitHub
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: colors.secondary, color: '#264653' }}
                >
                  💼 LinkedIn
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: colors.accent, color: '#264653' }}
                >
                  ▶️ YouTube
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ background: colors.primary, color: '#264653' }}
                >
                  🐦 Twitter
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Elias Filimon. All rights reserved.</p>
        <p>Built with React, crafted for impact 🚀</p>
      </footer>
    </section>
  );
};

export default Contact;
