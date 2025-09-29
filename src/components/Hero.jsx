import React, { useState, useEffect } from "react";
import "../styles/Hero.css";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const roles = ["Software Developer", "Frontend Developer", "Backend Developer", "Full Stack Developer"];
  const [currentRole, setCurrentRole] = useState(0);

  useEffect(() => {
    let timeout;
    const currentText = roles[currentRole];
    
    if (displayText.length < currentText.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentText.slice(0, displayText.length + 1));
      }, 100);
    } else {
      timeout = setTimeout(() => {
        setDisplayText("");
        setCurrentRole((prev) => (prev + 1) % roles.length);
      }, 2000);
    }
    
    return () => clearTimeout(timeout);
  }, [displayText, currentRole, roles]);

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-greeting"> Hello, I'm</div>
          <h1 className="hero-name">
            <span className="highlight">Bhavina Parmar</span>
          </h1>
          <h2 className="hero-role">
            <span className="typing-text">Software Developer</span>
          </h2>
          <p className="hero-description">
            I'm learning to build modern software applications with cutting-edge technologies.
            Passionate about clean code and eager to contribute to innovative projects.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Let's Connect</span>
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">Fresh</span>
              <span className="stat-label">Graduate</span>
            </div>
            <div className="stat">
              <span className="stat-number">Ready</span>
              <span className="stat-label">To Learn</span>
            </div>
            <div className="stat">
              <span className="stat-number">100%</span>
              <span className="stat-label">Dedication</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="photo-container">
            <div className="hexagon-frame">
              <img src="/my-portfolio/profile.jpg" alt="Bhavina Parmar" className="profile-photo" />
            </div>
            <div className="tech-stack">
              <div className="tech-item">Python</div>
              <div className="tech-item">Java</div>
              <div className="tech-item">React</div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="hero-scroll">
        <a href="#about" className="scroll-indicator">
          <span>Scroll Down</span>
          <div className="scroll-arrow"></div>
        </a>
      </div>
    </section>
  );
}
