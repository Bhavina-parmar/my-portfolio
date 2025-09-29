import React from 'react';
import '../styles/Internships.css';

export default function Internships() {
  const internships = [
    {
      id: 1,
      title: "Software Development Internship",
      company: "CodeSoft",
      duration: "2024",
      certificate: "/projects/intership/Bhavina Parmar.pdf",
      description: "Gained hands-on experience in software development and programming"
    }
  ];

  return (
    <section id="internships" className="internships">
      <div className="internships-container">
        <div className="section-header">
          <h2>Internships</h2>
          <p>My professional internship experiences</p>
        </div>
        
        <div className="internships-grid">
          {internships.map((internship) => (
            <div key={internship.id} className="internship-card">
              <div className="internship-info">
                <h3>{internship.title}</h3>
                <p className="internship-company">{internship.company}</p>
                <p className="internship-description">{internship.description}</p>
                <span className="internship-duration">{internship.duration}</span>
              </div>
              <div className="internship-actions">
                <a 
                  href={internship.certificate} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="view-certificate-btn"
                >
                  View Certificate
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}