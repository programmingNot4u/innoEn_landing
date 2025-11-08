import { motion } from "framer-motion";
import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <h2 className="section-title">About InnoEn Dynamics</h2>
          <p className="about-description">
            At InnoEn, we provide integrated solutions across multiple domains —
            Power Systems, Software Development, Education & Training, and
            Design & Security. Our goal is to empower industries, institutions,
            and individuals with smart, reliable, and future-ready technologies.
          </p>
          <div className="about-features">
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ y: -5 }}>
              <div className="feature-icon">🚀</div>
              <h3>Innovation First</h3>
              <p>Cutting-edge solutions that drive progress</p>
            </motion.div>
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ y: -5 }}>
              <div className="feature-icon">⚡</div>
              <h3>Engineering Excellence</h3>
              <p>Precision and quality in every project</p>
            </motion.div>
            <motion.div
              className="feature-card"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ y: -5 }}>
              <div className="feature-icon">🤝</div>
              <h3>Client Focused</h3>
              <p>Tailored solutions for your unique needs</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
