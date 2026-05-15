import React from "react";
import "../styles/projects.css";

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="project glass">
        <h3>Portfolio Website</h3>
        <iframe src="https://your-live-site.com"></iframe>
        <a href="https://github.com/yourrepo">GitHub</a>
      </div>
    </section>
  );
}

export default Projects;