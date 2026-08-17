import "./Education.css";
import { motion } from "framer-motion";

function Education() {
  return (
    <section className="education">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Education
      </motion.h2>

      <motion.p
        className="education-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        viewport={{ once: true }}
      >
        My Academic Journey
      </motion.p>

      <div className="timeline">

        <motion.div
          className="education-card right"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="dot"></span>

          <div className="year">2023 - 2026</div>

          <h3>Diploma in Information Technology</h3>

          <p>Government Polytechnic Nashik</p>

          <h4>Grade : 95.78%</h4>
        </motion.div>

        <motion.div
          className="education-card left"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="dot"></span>

          <div className="year">2023</div>

          <h3>SSC</h3>

          <p>Pragati Secondary School Satana</p>

          <h4>Grade : 93.20%</h4>
        </motion.div>

      </div>

    </section>
  );
}

export default Education;