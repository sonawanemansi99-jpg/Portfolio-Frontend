import "./ProblemSolving.css";
import { motion } from "framer-motion";
import { FaCode, FaFire, FaMedal, FaJava } from "react-icons/fa";

function ProblemSolving() {
  return (
    <section className="problem-solving">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Problem Solving
      </motion.h2>

      <motion.p
        className="problem-subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Building logical thinking through consistent coding practice.
      </motion.p>

      <motion.div
        className="leetcode-card"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        <h3>LeetCode Progress</h3>

        <div className="stats">

          <div className="stat-box">
            <FaCode className="icon" />
            <h4>100+</h4>
            <p>Problems Solved</p>
          </div>

          <div className="stat-box">
            <FaFire className="icon" />
            <h4>35</h4>
            <p>Day Streak</p>
          </div>

          <div className="stat-box">
            <FaMedal className="icon" />
            <h4>2</h4>
            <p>Badges Earned</p>
          </div>

          <div className="stat-box">
            <FaJava className="icon" />
            <h4>Java</h4>
            <p>Primary Language</p>
          </div>

        </div>

        <div className="quote">
          <p>
            "I believe consistent problem solving strengthens logical thinking,
            improves analytical skills, and helps me write efficient,
            optimized code."
          </p>
        </div>

        <a
          href="https://leetcode.com/u/7249227657/"
          target="_blank"
          rel="noopener noreferrer"
          className="leetcode-btn"
        >
          Visit LeetCode Profile
        </a>

      </motion.div>

    </section>
  );
}

export default ProblemSolving;