import React from 'react';
import './Resume.css';

function Resume() {
  const education = [
    {
      degree: "Bachelor of Science in Data Science",
      school: "New Jersey Institute of Technology",
      year: "2024 - Present",
      gpa: "3.9/4.0"
    }
  ];

  const experience = [
    {
      title: "Undegraduate Researcher",
      company: "New Jersey Institute of Technology Center for Solar Terrestrial Research",
      period: "2024-Present",
      responsibilities: [
        "Interacted with MIT Haystack database and collected and visualized data aggregates produced by the Arecibo Ionospheric Observatory.",
        "Learned to use the Matplotlib and Numpy Python modules to develop plots and reports of ion and plasma to produce line data collected by the Arecibo Observatory and compiled by MIT Haystack.",
        "Utilized simple multiprocessing techniques in Python to reduce computation time and increase speed of plot production for further analysis.",
        "Learned the basics of plasma physics and atmospheric plasma dynamics, as well as the application of computing to this field."
      ]
    },
    {
      title: "Sustainability Specialist",
      company: "New Jersey Institute of Technology Office of Sustainability",
      period: "2024-2025",
      responsibilities: [
        "Analyzed university sustainability and consumption data to assist in organizing sustainability engagement events and develop promotional materials on living sustainably on campus.",
        "Compiled university sustainability highlights and developed an official NJIT publication on NJIT’s fulfillment of the United Nations’ 17 Sustainable Development Goals.",
        "Utilized Google Apps Script to develop front and back end software for tracking students visiting various organization tables for a Sustainability Fair event.",
        "Collaborated with colleagues and NJIT faculty members to organize an application to achieve a Bee Campus USA designation for NJIT."
      ]
    },
    {
      title: "Physics Tutor",
      company: "New Jersey Institute of Technology",
      period: "2024-2025",
      responsibilities: [
        "Tutored various students ranging from university first year students to third year students in concepts in Electricity and Magnetism, and Physics I, in compliance with provided curricula for four individual undergraduate Physics courses."
      ]
    },
    {
      title: "Math Instructor",
      company: "Mathnasium of Wayne",
      period: "2021-2023",
      responsibilities: [
        "Tutored hundreds of students ranging from kindergarten through high school on fundamental and advanced topics in mathematics",
        "Developed organizational skills by assisting with scheduling student sessions, grading student assessments, and communicating with parents",
        "Utilized interpersonal communication skills to assist with marketing events and develop interest in the program from dozens of families"
      ]
    }
  ];

  const skills = {
    "Programming Languages": ["Python", "C++", "C#", "Java", "SQL", "HTML", "CSS", "JavaScript"],
    "Frameworks & Libraries": ["OpenGL", "Unity", "Godot", "React", "Node.js"],
    "Tools & Technologies": ["Git", "GitHub", "Visual Studio", "Visual Studio Code", "Google Colab"]
  };

  return (
    <section id="resume" className="resume-section">
      <div className="resume-container">
        <h2 className="resume-title">Resume</h2>
        
        <div className="resume-content">
          {/* Education Section */}
          <div className="resume-block">
            <h3 className="section-title">Education</h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{edu.degree}</h4>
                    <p className="item-subtitle">{edu.school}</p>
                    <div className="item-details">
                      <span className="item-period">{edu.year}</span>
                      <span className="item-gpa">GPA: {edu.gpa}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Experience Section */}
          <div className="resume-block">
            <h3 className="section-title">Experience</h3>
            <div className="timeline">
              {experience.map((exp, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-marker"></div>
                  <div className="timeline-content">
                    <h4 className="item-title">{exp.title}</h4>
                    <p className="item-subtitle">{exp.company} ({exp.period})</p>
                    <ul className="responsibilities">
                      {exp.responsibilities.map((resp, respIndex) => (
                        <li key={respIndex}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Section */}
          <div className="resume-block">
            <h3 className="section-title">Skills</h3>
            <div className="skills-categories">
              {Object.entries(skills).map(([category, skillList], index) => (
                <div key={index} className="skill-category">
                  <h4 className="category-title">{category}</h4>
                  <div className="skill-list">
                    {skillList.map((skill, skillIndex) => (
                      <span key={skillIndex} className="skill-item">{skill}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Resume;