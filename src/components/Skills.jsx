import React, { useState, useEffect, useRef } from "react";
import "../styles/Skills.css";

export default function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const skills = [
    { name: "Python", level: 85, icon: "🐍", color: "#3776ab" },
    { name: "Java", level: 80, icon: "☕", color: "#f89820" },
    { name: "JavaScript", level: 85, icon: "⚡", color: "#f7df1e" },
    { name: "React.js", level: 88, icon: "⚛️", color: "#61dafb" },
    { name: "MongoDB", level: 78, icon: "🍃", color: "#47A248" },
    { name: "HTML", level: 90, icon: "🌐", color: "#e34f26" },
    { name: "CSS", level: 85, icon: "🎨", color: "#1572b6" },
    { name: "Git & GitHub", level: 80, icon: "📂", color: "#f05032" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="skills" ref={sectionRef}>
      <div className="skills-container">
        <div className="skills-header">
          <h2>Technical Skills</h2>
          <p>Technologies and tools I work with</p>
        </div>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className={`skill-card ${isVisible ? 'animate' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="skill-header">
                <div className="skill-info">
                  <span className="skill-icon" style={{ color: skill.color }}>
                    {skill.icon}
                  </span>
                  <h3>{skill.name}</h3>
                </div>
                <span className="skill-percentage">{skill.level}%</span>
              </div>
              
              <div className="skill-bar">
                <div 
                  className="skill-progress"
                  style={{ 
                    width: isVisible ? `${skill.level}%` : '0%',
                    background: `linear-gradient(90deg, ${skill.color}, ${skill.color}aa)`
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}