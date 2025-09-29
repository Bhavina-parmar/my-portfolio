import React from 'react';
import '../styles/Certificates.css';

export default function Certificates() {
  const certificates = [
    {
      id: 1,
      title: "Smart Interviews Certificate",
      issuer: "Smart Interviews",
      date: "2024",
      image: "/my-portfolio/certificates/smart-interviews.jpg",
      link: "https://smartinterviews.in/certificate/655efe1e",
      description: "Programming and Problem Solving"
    },
    {
      id: 2,
      title: "Outskill Certificate",
      issuer: "Outskill",
      date: "2024",
      image: "/my-portfolio/projects/certificate/Bhavina_Parmar_Certificate outskill.pdf",
      link: "/my-portfolio/projects/certificate/Bhavina_Parmar_Certificate outskill.pdf",
      description: "Professional Development Course"
    },
    {
      id: 3,
      title: "NPTEL Certificate",
      issuer: "NPTEL",
      date: "2024",
      image: "/my-portfolio/projects/certificate/nptel certificate.pdf",
      link: "/my-portfolio/projects/certificate/nptel certificate.pdf",
      description: "Online Course Certification"
    }
  ];

  return (
    <section id="certificates" className="certificates">
      <div className="certificates-container">
        <div className="section-header">
          <h2>Certificates</h2>
          <p>My professional certifications and achievements</p>
        </div>
        
        <div className="certificates-grid">
          {certificates.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <div className="certificate-image">
                <img src={cert.image} alt={cert.title} />
              </div>
              <div className="certificate-actions">
                <a 
                  href={cert.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="view-certificate-btn"
                >
                  View Certificate
                </a>
              </div>
              <div className="certificate-info">
                <h3>{cert.title}</h3>
                <p className="certificate-issuer">{cert.issuer}</p>
                <p className="certificate-description">{cert.description}</p>
                <span className="certificate-date">{cert.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}