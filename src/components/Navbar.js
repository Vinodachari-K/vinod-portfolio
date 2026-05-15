import React, { useState } from "react";
import "../styles/navbar.css";

function Navbar() {
  const [dark, setDark] = useState(true);

  const toggleTheme = () => {
    document.body.style.background = dark ? "#ffffff" : "#0f172a";
    document.body.style.color = dark ? "#000" : "#fff";
    setDark(!dark);
  };

  return (
    <nav className="navbar glass">
      <h2>Vinod</h2>
      <ul>
        <li><a href="#hero">Home</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button onClick={toggleTheme}>🌙</button>
    </nav>
  );
}

export default Navbar;