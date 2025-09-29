import React from "react";
import "../styles/Resume.css";

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="resume-container">
        <h2>Resume</h2>
        <p>Download my latest resume to learn more about my experience and skills.</p>
        <a
          href="/resume (2).pdf"
          download
          className="resume-btn"
        >
          <span>📄</span> Download Resume
        </a>
      </div>
    </section>
  );
}
