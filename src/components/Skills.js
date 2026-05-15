import React from "react";
import "../styles/skills.css";

const skills = [
  { name: "HTML", level: "90%" },
  { name: "CSS", level: "85%" },
  { name: "JavaScript", level: "80%" },
  { name: "React", level: "75%" }
];

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      {skills.map((skill, i) => (
        <div key={i}>
          <p>{skill.name}</p>
          <div className="bar">
            <div style={{width: skill.level}}></div>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Skills;