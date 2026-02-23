import { Component } from 'react';
import './About.css';

class About extends Component {
  render() {
    const aboutText = "I'm a sophomore and an Albert Dorman Honors Scholar at NJIT majoring in Data Science (Computing Option). I have a background in software development, a passion for programming, and overall a strong thirst for knowledge. My goal is to find novel applications of Data Science and Machine Learning in fields beyond Computer Science. I have experience in a variety of programming languages and frameworks, and I'm always eager to learn new technologies and tools. In my free time, I enjoy working on personal projects, contributing to open source, and exploring the latest advancements in AI and data science.";
    const skills = ["JavaScript", "Python", "Java", "C++", "HTML5", "CSS3", "React", "Node.js", "Express", "Bootstrap", "jQuery", "Git", "VS Code", "MongoDB", "PostgreSQL", "Figma", "Adobe XD"];
    return (
      <div className="about-section">
        <div className="about-container">
          <h2 className="about-title">About Me</h2>

          <div className="about-content">
            <div className="img-container">
              <p>Placeholder</p>
            </div>
            <div className="about-text-container">
              <div className="about-text">
                <p className="about-text">{aboutText}</p>
                <h3>Skills & Technologies</h3>
                <div className="about-skills"> 
                  {
                  skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill}
                      </span>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default About;