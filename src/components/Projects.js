// import "../styles/projects.css";
// import { motion } from "framer-motion";

// export default function Projects() {
//   const projects = [
//     {
//       title: "Portfolio Website",
//       desc: "Modern React portfolio with animations",
//       link: "https://your-live-link.com",
//       github: "https://github.com/your-repo",
//     },
//   ];

//   return (
//     <section id="projects" className="projects">
//       <h2>Projects</h2>

//       <div className="project-grid">
//         {projects.map((p, i) => (
//           <motion.div 
//             className="project-card"
//             key={i}
//             whileHover={{ scale: 1.05 }}
//           >
//             <div className="project-content">
//               <h3>{p.title}</h3>
//               <p>{p.desc}</p>

//               <div className="buttons">
//                 <a href={p.link} target="_blank">Live</a>
//                 <a href={p.github} target="_blank">Code</a>
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// }

import { useState } from "react";
import "../styles/projects.css";
import image from "../assets/Resume Analyzer.png";

const projects = [
  {
    title: "Resume Analyzer",
    desc: "Full stack resume analysis tool.",
    tech: ["HTML", "CSS", "JavaScript", "React Js", "Node.js", "Express", "Gemini API", "Multer", "pdf-parse"],
    image: image,
    github: "https://github.com/",
    live: "https://yourlive.com"
  },
  {
    title: "E-commerce App",
    desc: "Full stack shopping app with cart & payment.",
    tech: ["React", "Node", "MongoDB"],
    image: "/project2.png",
    github: "https://github.com/",
    live: "https://yourlive.com"
  }
];

export default function Projects() {
  const [active, setActive] = useState(null);

  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>

      <div className="showcase">
        {projects.map((p, i) => (
          <div key={i} className="showcase-card" onClick={() => setActive(p)}>
            <img src={p.image} alt={p.title} />
            <div className="overlay">
              <h3>{p.title}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 🔥 MODAL SHOWCASE */}
      {active && (
        <div className="modal-bg" onClick={() => setActive(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            
            <img src={active.image} alt="" className="modal-img" />

            <div className="modal-content">
              <h2>{active.title}</h2>
              <p>{active.desc}</p>

              <div className="tech">
                {active.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>

              <div className="buttons">
                <button onClick={() => window.open(active.github)}>
                  GitHub
                </button>

                <button onClick={() => window.open(active.live)}>
                  Live Demo
                </button>
              </div>

              <button className="close" onClick={() => setActive(null)}>
                ✕
              </button>

            </div>
          </div>
        </div>
      )}
    </section>
  );
}