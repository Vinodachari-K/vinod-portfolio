import "../styles/navbar.css";

export default function Navbar() {

  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    });
  };

  const toggleTheme = () => {
  const current = document.body.getAttribute("data-theme");
  document.body.setAttribute(
    "data-theme",
    current === "light" ? "dark" : "light"
  );
};

  return (
    <nav className="navbar">
      <h2>Vinod</h2>

      <ul>
        <li onClick={() => scrollTo("hero")}>Home</li>
        <li onClick={() => scrollTo("skills")}>Skills</li>
        <li onClick={() => scrollTo("projects")}>Projects</li>
        <li onClick={() => scrollTo("contact")}>Contact</li>
      </ul>

        <button onClick={toggleTheme}>🌙</button>

    </nav>
  );
}