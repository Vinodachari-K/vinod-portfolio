import React from "react";
import { motion } from "framer-motion";
import profile from "../assets/profile-img.png";
import "../styles/hero.css";

function Hero() {
  return (
    <section id="hero" className="hero">

  <div className="hero-container">

    <div className="hero-text">
      <h1>Hi, I'm Vinod 👋</h1>
      <p>Web Developer | React Enthusiast</p>

      <a href="/resume.pdf" download>
        <button className="btn">Download Resume</button>
      </a>
    </div>

    <div className="hero-image">
      <img src={profile} alt="Vinod" />
    </div>

  </div>

</section>
  );
}

export default Hero;