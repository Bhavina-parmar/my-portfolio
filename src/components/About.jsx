import React from "react";
import "../styles/About.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2>About Me</h2>
            <p className="about-intro">
              I'm an aspiring Software Developer passionate about learning and building 
              modern, efficient software solutions.
            </p>
            
            <div className="about-details">
              <p>
                As a fresh graduate, I'm eager to apply my knowledge of 
                Python, Java, JavaScript, and modern technologies to create 
                innovative software solutions and grow as a developer.
              </p>
              
              <p>
                I'm committed to continuous learning, writing clean code, and 
                staying current with the latest web technologies. Ready to contribute 
                to meaningful projects and grow with a dynamic team.
              </p>
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <span className="highlight-icon"></span>
                <div>
                  <h4>Problem Solver</h4>
                  <p>I love tackling complex challenges and finding elegant solutions</p>
                </div>
              </div>
              
              <div className="highlight-item">
                <span className="highlight-icon"></span>
                <div>
                  <h4>Fast Learner</h4>
                  <p>Always eager to learn new technologies and improve my skills</p>
                </div>
              </div>
              
              <div className="highlight-item">
                <span className="highlight-icon"></span>
                <div>
                  <h4>Team Player</h4>
                  <p>Collaborative approach to development and great communication</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="about-image">
            <div className="image-container">
              <img src="/my-portfolio/profile.jpg" alt="Bhavina Parmar" />
              <div className="image-decoration"></div>
            </div>
            
            <div className="about-stats">
              <div className="stat-card">
                <span className="stat-number">Fresh</span>
                <span className="stat-label">Graduate</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">Eager</span>
                <span className="stat-label">To Learn</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">100%</span>
                <span className="stat-label">Motivated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}