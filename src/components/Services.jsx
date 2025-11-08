import { motion } from "framer-motion";
import React from "react";
import { Link } from "react-router-dom";
import designSecurityImage from "../assets/images/design_and_security.jpg";
import educationTrainingImage from "../assets/images/educations_and_training.jpg";
import powerSolutionsImage from "../assets/images/power_and_soutions.jpg";
import softwareSolutionsImage from "../assets/images/software_solutions.jpg";
import "./Services.css";

const Services = () => {
  const services = [
    {
      id: 1,
      icon: "⚡",
      title: "Power System Solutions",
      description:
        "We deliver complete electrical and power infrastructure services",
      items: [
        "Electrical Design & Consultation",
        "Substation Design and Implementation",
        "Lift and Generator Integration",
        "Complete Electrical System Installation",
      ],
      image: powerSolutionsImage,
      color: "#ff6b6b",
    },
    {
      id: 2,
      icon: "💻",
      title: "Software Solutions",
      description:
        "From enterprise systems to smart business tools, we develop scalable and user-friendly software",
      items: [
        "ERP Systems",
        "School Management Systems",
        "E-commerce Platforms",
        "Custom Software Development",
      ],
      image: softwareSolutionsImage,
      color: "#4ecdc4",
    },
    {
      id: 3,
      icon: "🎓",
      title: "Educational & Training Services",
      description:
        "Empowering the next generation with cutting-edge technology training",
      items: [
        "Artificial Intelligence (AI)",
        "PLC and Industrial Automation",
        "Internet of Things (IoT)",
        "Robotics and Control Systems",
        "Laboratory Module Design and Development",
      ],
      image: educationTrainingImage,
      color: "#ffe66d",
    },
    {
      id: 4,
      icon: "🛠️",
      title: "Design & Security Solutions",
      description:
        "Combining creativity with technology, we offer complete design and safety solutions",
      items: [
        "Interior Design & Planning",
        "CCTV and Smart Surveillance Systems",
        "Computer Vision & AI-based Security Solutions",
      ],
      image: designSecurityImage,
      color: "#95e1d3",
    },
  ];

  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <h2 className="section-title">Our Services</h2>
          <p className="section-subtitle">
            Comprehensive solutions across multiple domains to power your
            success
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="service-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}>
              <Link to={`/service/${service.id}`} className="service-link">
                <div className="service-image-container">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="service-image"
                  />
                  <div className="service-icon-badge">
                    <span className="service-icon">{service.icon}</span>
                  </div>
                </div>
                <div className="service-content">
                  <h3 className="service-title">{service.title}</h3>
                  <p className="service-description">{service.description}</p>
                  <ul className="service-items">
                    {service.items.map((item, idx) => (
                      <li key={idx}>
                        <span className="check-icon">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="service-cta">
                    <span>Learn More →</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
