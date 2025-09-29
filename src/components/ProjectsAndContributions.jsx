import React, { useState } from "react";
import "../styles/ProjectsAndContributions.css";

export default function ProjectsAndContributions() {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "SmartShop - ML Recommendation System",
      description: "An intelligent e-commerce platform with machine learning-powered product recommendations. Features personalized shopping experience and smart product suggestions.",
      image: "/my-portfolio/smartshop_ss.jpg",
      technologies: ["Python", "Machine Learning", "Flask"],
      liveLink: "#",
      githubLink: "https://github.com/Bhavina-parmar/Smartshop",
      category: "Machine Learning"
    },
    {
      id: 2,
      title: "Personal Portfolio Website",
      description: "A modern, responsive portfolio website showcasing my projects, skills, and experience. Built with React and featuring smooth animations.",
      image: "/my-portfolio/portfolio_ss.png",
      technologies: ["React", "CSS3", "JavaScript", "Vite"],
      liveLink: "#",
      githubLink: "#",
      category: "Frontend"
    }
  ];

  const contributions = [
    {
      id: 1,
      title: "GSSOC 2025 Contributor",
      organization: "GirlScript Summer of Code",
      duration: "2025",
      image: "/my-portfolio/GSSOC.jpg",
      description: "Contributing to open source projects and making meaningful contributions to the developer community"
    }
  ];

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="projects-contributions">
      <div className="projects-contributions-container">
        <div className="section-header">
          <h2>Projects & Contributions</h2>
          <p>My recent work and open source contributions</p>
        </div>

        <div className="items-grid">
          {/* Projects */}
          {projects.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openModal(project)}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
                      <span>📂</span> GitHub
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-category">{project.category}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                
                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}

          {/* Contributions */}
          {contributions.map((contribution) => (
            <div key={contribution.id} className="contribution-card">
              <div className="contribution-image">
                <img src={contribution.image} alt={contribution.title} />
              </div>
              <div className="contribution-info">
                <div className="contribution-category">Open Source</div>
                <h3>{contribution.title}</h3>
                <p className="contribution-organization">{contribution.organization}</p>
                <p className="contribution-description">{contribution.description}</p>
                <span className="contribution-duration">{contribution.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={closeModal}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>×</button>
            
            <div className="modal-image">
              <img src={selectedProject.image} alt={selectedProject.title} />
            </div>
            
            <div className="modal-content">
              <div className="modal-category">{selectedProject.category}</div>
              <h3>{selectedProject.title}</h3>
              <p>{selectedProject.description}</p>
              
              <div className="modal-tech">
                {selectedProject.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
              
              <div className="modal-links">
                <a href={selectedProject.githubLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  📂 GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}