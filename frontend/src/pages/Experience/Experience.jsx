import "./Experience.css";
import certificate from "../../assets/images/axelyne-certificate.png";
import { motion } from "framer-motion";

function Experience() {
  return (
    <section className="experience">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Experience
      </motion.h2>

      <motion.p
        className="experience-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        My Professional Journey
      </motion.p>

      <motion.div
        className="experience-card"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <div className="company-badge">
          Feb 2026 – May 2026
        </div>

        <h3>Software Developer Trainee</h3>

        <h4>@ Axelyne LLP</h4>

        <ul>

          <li>Developed REST APIs using Spring Boot.</li>

          <li>Built School Management System modules.</li>

          <li>Developed Flutter mobile applications.</li>

          <li>Integrated Flutter with backend APIs.</li>

          <li>Managed MySQL database using Spring Data JPA.</li>

          <li>Implemented CRUD operations & Authentication.</li>

          <li>Tested and optimized application performance.</li>

          <li>Collaborated with the development team.</li>

        </ul>

      <a
  href={certificate}
  target="_blank"
  rel="noopener noreferrer"
  className="certificate-btn"
>
  View Certificate
</a>
      </motion.div>

    </section>
  );
}

export default Experience;