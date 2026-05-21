import "../styles/skills.css";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";

const skills = [
  { icon: <FaHtml5 />, name: "HTML", level: "90%" },
  { icon: <FaCss3Alt />, name: "CSS", level: "85%" },
  { icon: <FaJs />, name: "JavaScript", level: "80%" },
  { icon: <FaReact />, name: "React", level: "75%" },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

      <div className="skills-grid">
        {skills.map((s, i) => (
          <motion.div 
            className="skill-card"
            key={i}
            whileHover={{ scale: 1.1 }}
          >
            <div className="icon">{s.icon}</div>
            <h3>{s.name}</h3>
            <div className="bar">
              <div className="fill" style={{ width: s.level }}></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}