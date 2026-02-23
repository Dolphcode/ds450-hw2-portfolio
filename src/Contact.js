import React from 'react';
import './Contact.css';

function Contact() {
  const contactInfo = [
    {
      title: 'Email',
      detail: 'nzv@njit.com',
      link: 'mailto:nzv@njit.edu',
      icon: '📧'
    },
    {
      title: 'Phone',
      detail: '+1 (973) 897-3904',
      link: 'tel:+19738973904',
      icon: '📱'
    },
    {
      title: 'NJIT',
      detail: 'Newark, NJ',
      link: null,
      icon: '📍'
    },
  ];

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-info">
          <h3 className="info-title">Contact Information</h3>
          {contactInfo.map((info, index) => (
            <div key={index} className="contact-card">
              <span className="contact-icon">{info.icon}</span>
              {info.link ? (
                <span><strong>{info.title}:</strong> <a href={info.link} className="contact-value">{info.detail}</a></span>
              ) : (
                <span><strong>{info.title}:</strong> <span className="contact-value">{info.detail}</span></span>
              )}
            </div>
          ))}
          
          <div className="social-media">
            <h4 className="social-title">Follow Me</h4>
            <div className="social-links">
              <a href="https://github.com/Dolphcode" className="social-link github">
                <span className="social-icon">🐙</span> GitHub
              </a>
              <a href="https://www.linkedin.com/in/sebastian-vargas-427a6b222/" className="social-link linkedin">
                <span className="social-icon">💼</span> LinkedIn
              </a>
              <a href="https://dolphinus.itch.io/" className="social-link twitter">
                <span className="social-icon">🎮</span> Itch.io
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;