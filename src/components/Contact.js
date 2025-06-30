import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <section id="contact">
      <h2>Contact Me</h2>
      <p>Email: <a href="mailto:otingamark@gmail.com">otingamark@gmail.com</a></p>

      <div className="social-icons">
        <a href="https://www.linkedin.com/in/mark-otinga" target="_blank" rel="noreferrer">
          <i className="fab fa-linkedin"></i>
        </a>
        <a href="https://github.com/OtingaMark" target="_blank" rel="noreferrer">
          <i className="fab fa-github"></i>
        </a>
        <a href="https://instagram.com/o_o._mark" target="_blank" rel="noreferrer">
          <i className="fab fa-instagram"></i>
        </a>
      </div>
    </section>
  );
}

export default Contact;
