import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "",
          title: "E-commerce Website",
          description: "A full-stack e-commerce platform built with React and Node.js",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
          demoLink: "",
          codeLink: ""
        },
        {
          project_image: "",
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
          demoLink: "",
          codeLink: ""
        },
        {
          project_image: "",
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
          demoLink: "",
          codeLink: ""
        },
      ]
    };
  }

  render() {
    var projects = this.state.projects;
    return (
      <div className="portfolio-page"> <div className="portfolio-container">
        <h2 className="portfolio-title">About Me</h2>
        <div className="portfolio-section">
        {
        projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <p>Placeholder</p>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="technology-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.demoLink} className="project-link">Live Demo</a>
                <a href={project.codeLink} className="project-link">Source Code</a>
              </div>
            </div>
          </div>
        ))
        }
        </div>
        </div>
        </div>
    );
  }
}

export default Portfolio;