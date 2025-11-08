import { motion } from "framer-motion";
import React from "react";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}>
            <h3 className="footer-logo">
              <span>InnoEn</span>
              <span className="dynamics">DYNAMICS</span>
            </h3>
            <p className="footer-tagline">
              Where innovation meets engineering excellence
            </p>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}>
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}>
            <h4>Services</h4>
            <ul>
              <li>Power Systems</li>
              <li>Software Development</li>
              <li>Education & Training</li>
              <li>Design & Security</li>
            </ul>
          </motion.div>

          <motion.div
            className="footer-section"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}>
            <h4>Contact</h4>
            <ul>
              <li>📧 innoen.dynamics@gmail.com</li>
              <li>📞 01806587408</li>
              <li>📍 Uttara, Dhaka</li>
            </ul>
          </motion.div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} InnoEn Dynamics. All rights reserved.</p>
          <p className="footer-message">Let's build the future together.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
