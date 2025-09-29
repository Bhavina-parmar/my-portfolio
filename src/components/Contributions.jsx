import React from 'react';
import '../styles/Contributions.css';

export default function Contributions() {
  const contributions = [
    {
      id: 1,
      title: "GSSOC 2025 Contributor",
      organization: "GirlScript Summer of Code",
      duration: "2025",
      image: "/GSSOC.jpg",
      description: "Contributing to open source projects and making meaningful contributions to the developer community"
    }
  ];

  return (
    <section id="contributions" className="contributions">
      <div className="contributions-container">
        <div className="section-header">
          <h2>Contributions</h2>
          <p>My open source contributions and community involvement</p>
        </div>
        
        <div className="contributions-grid">
          {contributions.map((contribution) => (
            <div key={contribution.id} className="contribution-card">
              <div className="contribution-image">
                <img src={contribution.image} alt={contribution.title} />
              </div>
              <div className="contribution-info">
                <h3>{contribution.title}</h3>
                <p className="contribution-organization">{contribution.organization}</p>
                <p className="contribution-description">{contribution.description}</p>
                <span className="contribution-duration">{contribution.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}