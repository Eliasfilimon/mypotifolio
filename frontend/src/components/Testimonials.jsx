import React, { useState, useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import { colors } from '../constants/colors';
import './Testimonials.css';

const Testimonials = () => {
  const theme = useContext(ThemeContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote: 'Elias built our invoice system from scratch and it transformed how we manage billing. His attention to detail and understanding of SME needs is exceptional.',
      author: 'Dr. Sarah Mwami',
      role: 'Founder, TanzDev Solutions',
      avatar: '👩‍💼',
    },
    {
      id: 2,
      quote: 'Working with Elias on the ERP system was incredible. He delivered a scalable, user-friendly platform that handles our entire manufacturing operation seamlessly.',
      author: 'John Kamau',
      role: 'CEO, Brick & Build Co.',
      avatar: '👨‍💼',
    },
    {
      id: 3,
      quote: 'Elly is a passionate developer who not only codes well but understands the broader context of building solutions for Africa. His Swahili tech-culture perspective is unique.',
      author: 'Prof. James Lwela',
      role: 'Computer Science Dept, UDOM',
      avatar: '🧑‍🎓',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonials"
      className="testimonials"
      style={{
        background: theme.isDarkMode ? '#1a1a1a' : '#FFFFFF',
        color: theme.text,
      }}
    >
      <div className="testimonials-container">
        <h2 className="section-title" style={{ color: colors.secondary }}>
          What People Say
        </h2>

        <div className="testimonials-carousel">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`testimonial-card ${index === currentIndex ? 'active' : ''}`}
              style={{
                opacity: index === currentIndex ? 1 : 0,
                pointerEvents: index === currentIndex ? 'auto' : 'none',
              }}
            >
              <div className="quote-mark" style={{ color: colors.accent }}>
                "
              </div>
              <p className="testimonial-quote">{testimonial.quote}</p>
              <div className="testimonial-author">
                <span className="author-avatar">{testimonial.avatar}</span>
                <div className="author-info">
                  <p className="author-name" style={{ color: colors.primary }}>
                    {testimonial.author}
                  </p>
                  <p className="author-role">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="carousel-controls">
          <button
            className="carousel-btn"
            onClick={prevTestimonial}
            style={{ borderColor: colors.primary }}
          >
            ←
          </button>
          <div className="carousel-dots">
            {testimonials.map((_, index) => (
              <div
                key={index}
                className={`dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => setCurrentIndex(index)}
                style={{
                  background: index === currentIndex ? colors.primary : colors.gray400,
                }}
              />
            ))}
          </div>
          <button
            className="carousel-btn"
            onClick={nextTestimonial}
            style={{ borderColor: colors.primary }}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
