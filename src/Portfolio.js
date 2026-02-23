import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "https://img.itch.zone/aW1hZ2UvMzkxODUwNC8yMzM2NTI5Ny5wbmc=/794x1000/%2Bkuqr1.png",
          title: "SpinOS",
          description: "A game prototype utilizing multiple window rendering and dynamic camera systems, created for IGDA Fall 2025 Jam",
          technologies: ["Godot 4", "GDScript", "Aseprite"],
          demoLink: "https://dolphinus.itch.io/spinos",
          codeLink: "https://github.com/Dolphcode/igda-fall-2025"
        },
        {
          project_image: "https://github.com/Dolphcode/cs455-gpu-cluster-proj/blob/main/output/cooked.jpg?raw=true",
          title: "YOLOv8 MPI+CUDA Implementation for GPU Cluster",
          description: "An implementation of YOLOv8 using MPI and CUDA for distributed GPU computing",
          technologies: ["Jupyter Notebook", "MPI", "CUDA", "Linux"],
          demoLink: "https://github.com/Dolphcode/cs455-gpu-cluster-proj/tree/main",
          codeLink: "https://github.com/Dolphcode/cs455-gpu-cluster-proj/tree/main"
        },
        {
          project_image: "https://img.itch.zone/aW1nLzIwNzQ5NDczLnBuZw==/315x250%23c/AVSpwg.png",
          title: "Ghostwriter",
          description: "A game prototype created over the span of a semester with a group of four students themed around paranormal investigation",
          technologies: ["Unity", "Blender", "HLSL", "C#", "GitHub"],
          demoLink: "https://dolphinus.itch.io/ghostwriter",
          codeLink: "https://github.com/Dolphcode/it-286-ghostwriter"
        },
      ]
    };
  }

  render() {
    var projects = this.state.projects;
    return (
      <div className="portfolio-page"> <div className="portfolio-container">
        <h2 className="portfolio-title">Portfolio</h2>
        <div className="portfolio-section">
        {
        projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image" style={{ backgroundImage: `url(${project.project_image})` }}>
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