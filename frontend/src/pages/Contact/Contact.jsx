import "./Contact.css";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const validateField = (name, value) => {
    let error = "";

    if (name === "name") {
      if (!value.trim()) {
        error = "Name is required";
      } else if (value.trim().length < 2) {
        error = "Name must be at least 2 characters";
      } else if (value.trim().length > 100) {
        error = "Name must be less than 100 characters";
      }
    }

    if (name === "email") {
      if (!value.trim()) {
        error = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Please enter a valid email address";
      }
    }

    if (name === "subject") {
      if (!value.trim()) {
        error = "Subject is required";
      } else if (value.trim().length < 3) {
        error = "Subject must be at least 3 characters";
      } else if (value.trim().length > 150) {
        error = "Subject must be less than 150 characters";
      }
    }

    if (name === "message") {
      if (!value.trim()) {
        error = "Message is required";
      } else if (value.trim().length < 10) {
        error = "Message must be at least 10 characters";
      } else if (value.trim().length > 1000) {
        error = "Message must be less than 1000 characters";
      }
    }

    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    const error = validateField(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    setSuccessMessage("");
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;

    const error = validateField(name, value);

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSuccessMessage("");

    const newErrors = {};

    Object.keys(formData).forEach((field) => {
      const error = validateField(field, formData[field]);

      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5050/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          const backendErrors = {};

          data.errors.forEach((error) => {
            if (!backendErrors[error.path]) {
              backendErrors[error.path] = error.msg;
            }
          });

          setErrors(backendErrors);
        } else {
          setErrors({
            message: data.message || "Failed to send message",
          });
        }

        return;
      }

      setSuccessMessage(data.message);

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });

      setErrors({});
    } catch (error) {
      console.error(error);

      setErrors({
        message: "Unable to connect to the server",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact">

      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Contact Me
      </motion.h2>

      <motion.p
        className="contact-subtitle"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Let's Build Something Together
      </motion.p>

      <div className="contact-container">

        {/* Left Side */}

        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h3>Get in Touch</h3>

          <p>
            I'm always open to discussing opportunities,
            collaborations, or exciting projects.
          </p>

          <div className="info">

            <div className="info-item">
              <FaEnvelope />
              <span>sonawanemansi99@gmail.com</span>
            </div>

            <div className="info-item">
              <FaPhoneAlt />
              <span>+91 7249227657</span>
            </div>

            <div className="info-item">
              <FaMapMarkerAlt />
              <span>Nashik, Maharashtra, India</span>
            </div>

          </div>

          <div className="social-icons">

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

            <a
              href="https://leetcode.com/u/7249227657/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiLeetcode />
            </a>

          </div>

        </motion.div>

        {/* Right Side */}

        <motion.div
          className="contact-form"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <form onSubmit={handleSubmit} noValidate>

            {/* Name */}

            <div className="form-group">

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                className={
                  formData.name && !errors.name ? "input-valid" : ""
                }
              />

              {errors.name && (
                <span className="field-error">
                  {errors.name}
                </span>
              )}

            </div>

            {/* Email */}

            <div className="form-group">

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className={
                  formData.email && !errors.email ? "input-valid" : ""
                }
              />

              {errors.email && (
                <span className="field-error">
                  {errors.email}
                </span>
              )}

            </div>

            {/* Subject */}

            <div className="form-group">

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                className={
                  formData.subject && !errors.subject ? "input-valid" : ""
                }
              />

              {errors.subject && (
                <span className="field-error">
                  {errors.subject}
                </span>
              )}

            </div>

            {/* Message */}

            <div className="form-group">

              <textarea
                name="message"
                rows="6"
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                onBlur={handleBlur}
                className={
                  formData.message && !errors.message ? "input-valid" : ""
                }
              ></textarea>

              {errors.message && (
                <span className="field-error">
                  {errors.message}
                </span>
              )}

            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>

          </form>

          {successMessage && (
            <p className="success-message">
              {successMessage}
            </p>
          )}

          {errors.message === "Unable to connect to the server" && (
            <p className="server-error">
              {errors.message}
            </p>
          )}

        </motion.div>

      </div>

    </section>
  );
}

export default Contact;