import "./About.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import {
  FaGraduationCap,
  FaLaptopCode,
  FaCode,
  FaFolderOpen,
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">

      <div className="container">

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >

          <h2 className="section-title">
            About Me
          </h2>

          <p className="about-text">
            I enjoy building responsive, scalable and user-friendly
            applications while continuously improving my problem-solving
            skills and exploring modern technologies.
          </p>

          <div className="about-grid">

            {/* Education */}

            <Link
              to="/education"
              className="about-card"
            >

              <FaGraduationCap />

              <h3>
                Education
              </h3>

              <p>
                Click to View Academic Journey
              </p>

            </Link>


            {/* Experience */}

            <Link
              to="/experience"
              className="about-card"
            >

              <FaLaptopCode />

              <h3>
                Experience
              </h3>

              <p>
                Click to View Professional Journey
              </p>

            </Link>


            {/* Problem Solving */}

            <Link
              to="/problemsolving"
              className="about-card"
            >

              <FaCode />

              <h3>
                Problem Solving
              </h3>

              <p>
                LeetCode Progress & Coding Journey
              </p>

            </Link>


            {/* Projects */}

            <Link
              to="/projects/banking-pipeline"
              className="about-card"
            >

              <FaFolderOpen />

              <h3>
                Projects
              </h3>

              <p>
                Full Stack Web & Mobile Projects
              </p>

            </Link>

          </div>

        </motion.div>

      </div>

    </section>
  );
}

export default About;