import "./Navbar.css";
import { Link } from "react-router-dom";


function Navbar() {
  return (
    <nav className="navbar">
      <div className="container navbar-container">

        <div className="logo">
          Mansi's <span>Portfolio</span>
        </div>

        <div className="nav-right">

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>

            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>

        <Link to="/resume" className="resume-btn">
    Resume
</Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;