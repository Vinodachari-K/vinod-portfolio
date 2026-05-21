import { motion } from "framer-motion";
import "../styles/hero.css";
import profile from "../assets/profile.png";

export default function Hero() {
  return (
    <section id="hero" className="hero">

      <motion.div 
        className="hero-left"
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1>Hi, I'm Vinod 👋</h1>
        <h2 className="gradient-text">Frontend Developer</h2>
        <p>I build modern, fast and beautiful web experiences.</p>
        <a href="/resume.pdf" download className="resume-btn">
          ⬇ Download Resume
        </a>
      </motion.div>

      <motion.img
        src={profile}
        className="profile-img"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      />

    </section>
  );
}