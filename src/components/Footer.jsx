import React from "react";
import "../styles/Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="logo">
              <span className="logo-bracket">&lt;</span>
              Bhavina
              <span className="logo-bracket">/&gt;</span>
            </div>
            <p>Software Developer & Tech Enthusiast</p>
          </div>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Navigation</h4>
              <ul>
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Connect</h4>
              <ul>
                <li><a href="https://linkedin.com/in/bhavina-parmar" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
                <li><a href="https://github.com/Bhavina-parmar" target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a href="https://x.com/Bhavii_parmar" target="_blank" rel="noopener noreferrer">Twitter</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {currentYear} Bhavina Parmar. All rights reserved.</p>
          <p>Built with ❤️ using React & Vite</p>
        </div>
      </div>
    </footer>
  );
}