import React from 'react';
import '../styles.css';

const skills = [
  { name: 'React JS', icon: '/images/react.png' },
  { name: 'CSS', icon: '/images/css.png' },
  { name: 'Python', icon: '/images/python.png' },
  { name: 'MongoDB', icon: '/images/mongodb.png' },
  { name: 'Javascript', icon: '/images/javascript.png' },
  { name: 'HTML', icon: '/images/html.png' },
  { name: 'Redux', icon: '/images/redux.png' },
  { name: 'Node.js', icon: '/images/node.js.png' },
  { name: 'SQL', icon: '/images/sql.png' },
  { name: 'Git', icon: '/images/git.png' },
];



export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2 className="skills-title">Skills & Experience</h2>
      <div className="skills-container">
        <div className="skills-icons">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <img src={skill.icon} alt={skill.name} className="skill-icon" />
              <p>{skill.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}