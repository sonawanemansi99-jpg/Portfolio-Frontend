import "./Hero.css";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="glow glow1"></div>
      <div className="glow glow2"></div>

      <motion.div
        className="hero-container"
        initial={{ opacity: 0, y: 70 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <div className="hero-content">
          <p className="hero-tag">WELCOME TO MY WORLD</p>

          <h3>Hello, I'm</h3>

          <h1>
            <TypeAnimation
              sequence={[
                "Software Developer",
                2000,
                "Java Developer",
                2000,
                "Spring Boot Developer",
                2000,
                "Problem Solver",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </h1>

          <p className="hero-description">
            Passionate about building modern web applications with clean UI,
            scalable backend systems, and continuously improving my problem
            solving skills.
          </p>

          <div className="hero-buttons">
            <a
              href="/resume/Mansi_Sonawane_Resume.pdf"
              download
              className="primary-btn"
            >
              Download Resume
            </a>

            <Link to="/contact" className="secondary-btn">
              Contact Me
            </Link>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/sonawanemansi99-jpg"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/mansi-sonawane-5a9602358/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;