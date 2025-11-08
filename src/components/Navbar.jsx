import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logoImage from "../assets/images/logos/logo.jpg";
import "./Navbar.css";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? "scrolled" : ""}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}>
      <div className="nav-container">
        <motion.div
          className="logo"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={closeMobileMenu}>
          <Link to="/" className="logo-link">
            <img
              src={logoImage}
              alt="InnoEn Dynamics Logo"
              className="logo-image"
            />
          </Link>
        </motion.div>

        <div className={`nav-links ${mobileMenuOpen ? "mobile-open" : ""}`}>
          <Link to="/" onClick={closeMobileMenu}>
            Home
          </Link>
          <a href="#about" onClick={closeMobileMenu}>
            About
          </a>
          <a href="#services" onClick={closeMobileMenu}>
            Services
          </a>
          <a href="#education" onClick={closeMobileMenu}>
            Education
          </a>
          <a href="#contact" onClick={closeMobileMenu}>
            Contact
          </a>
        </div>

        <button
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu">
          <span className={mobileMenuOpen ? "open" : ""}></span>
          <span className={mobileMenuOpen ? "open" : ""}></span>
          <span className={mobileMenuOpen ? "open" : ""}></span>
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
