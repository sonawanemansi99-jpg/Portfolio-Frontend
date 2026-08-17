import "./Resume.css";
import { motion } from "framer-motion";

function Resume() {
  return (
    <section className="resume">
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        My Resume
      </motion.h2>

      <motion.p
        className="resume-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Software Developer
      </motion.p>

      <motion.div
        className="resume-card"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <iframe
          src="/resume/Mansi_Sonawane_Resume.pdf#toolbar=0&navpanes=0&scrollbar=0"
          title="Resume"
          className="resume-pdf"
        />
      </motion.div>
    </section>
  );
}

export default Resume;