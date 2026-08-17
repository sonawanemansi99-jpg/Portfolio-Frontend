import "./ProjectDetails.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function ProjectDetails() {
  const projects = [
    {
      year: "2025",
      title: "Real-Time Master Data Streaming Pipeline for Banking Systems",
      description:
        "Implemented a Spark-based big data project with Git branching, Jenkins CI/CD automation, and Kafka streaming integration using Python and PySpark.",
      technologies: [
        "Apache Spark",
        "Apache Kafka",
        "Python",
        "PySpark",
        "Jenkins",
        "MySQL",
        "GitHub",
      ],
    },
    {
      year: "2026",
      title: "School Management Backend",
      description:
        "Contributed to the backend of a School Management System using Spring Boot, building RESTful APIs for modules such as Student, Teacher, Parent, Finance, and Fees. Implemented CRUD operations with Spring Data JPA, integrated a MySQL database, and tested APIs using Postman.",
      technologies: [
        "Java",
        "Spring Boot",
        "Spring Data JPA",
        "REST API",
        "MySQL",
        "Postman",
        "JWT",
      ],
    },
    {
      year: "2026",
      title: "Placement App – Flutter UI Design",
      description:
        "Designed responsive UI screens for a Placement App using Flutter, including screens for Student and Coordinator. Built reusable widgets and implemented intuitive navigation following modern Material Design principles to deliver a clean and user-friendly interface.",
      technologies: [
        "Flutter",
        "Dart",
        "Material Design",
        "Responsive UI",
        "Reusable Widgets",
      ],
    },
    {
      year: "2026",
      title: "Developer Portfolio Website",
      description:
        "Designed and developed a responsive personal portfolio website using React.js, JavaScript, HTML5, and CSS3 to showcase projects, technical skills, education, internship experience, and coding achievements. Implemented smooth navigation, reusable components, responsive layouts, and modern UI animations.",
      technologies: [
        "React.js",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Framer Motion",
        "React Router",
      ],
    },
    {
      year: "2026",
      title: "Krushi Logic – Flutter Mobile Application",
      description:
        "Contributed to the development of the Krushi Logic mobile application by designing responsive Flutter screens, implementing MediaQuery for multiple device sizes, and integrating RESTful APIs to enable dynamic data communication with the backend.",
      technologies: [
        "Flutter",
        "Dart",
        "MediaQuery",
        "REST API",
        "Dio",
        "Responsive UI",
      ],
    },
  ];

  return (
    <section className="project-details">
      <div className="project-container">

        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link to="/" className="project-back">
            ← Back to Portfolio
          </Link>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1>Projects I've Built</h1>

          <p>
            A collection of projects that reflect my development journey,
            technical skills, and problem-solving experience.
          </p>
        </motion.div>

        {/* Project Timeline */}
        <div className="projects-timeline">

          {projects.map((project, index) => (
            <motion.div
              className="project-item"
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              viewport={{ once: true, amount: 0.2 }}
            >

              {/* Timeline Dot */}
              <div className="timeline-dot"></div>

              {/* Project Card */}
              <div className="project-card">

                <div className="project-card-header">

                  <span className="project-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="project-year">
                    {project.year}
                  </span>

                </div>

                <h2>{project.title}</h2>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-tech">

                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex}>
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ProjectDetails;