import { motion } from "framer-motion";
import React from "react";
import { Link, useParams } from "react-router-dom";
import designSecurityImage from "../assets/images/design_and_security.jpg";
import educationTrainingImage from "../assets/images/educations_and_training.jpg";
import powerSolutionsImage from "../assets/images/power_and_soutions.jpg";
import softwareSolutionsImage from "../assets/images/software_solutions.jpg";
import "./ServiceDetail.css";

const ServiceDetail = () => {
  const { id } = useParams();

  const services = {
    1: {
      title: "Power System Solutions",
      icon: "⚡",
      description:
        "We deliver complete electrical and power infrastructure services, ensuring efficient, safe, and sustainable energy solutions tailored to your project's needs.",
      fullDescription:
        "At InnoEn Dynamics, we specialize in comprehensive electrical and power infrastructure solutions. Our team of experienced engineers ensures that every project meets the highest standards of safety, efficiency, and reliability. From initial design consultation to final installation, we provide end-to-end solutions for residential, commercial, and industrial projects.",
      items: [
        "Electrical Design & Consultation",
        "Substation Design and Implementation",
        "Lift and Generator Integration",
        "Complete Electrical System Installation",
        "Interior Design & Planning",
        "Room Lighting Design",
        "Electrical Design (House & Factory Wiring)",
        "Substation Design",
        "Lift and Generator Solutions",
        "Electrical Laboratory Design",
        "Smart Room AI Automation",
        "Effective Solutions for Any Electrical Problem",
      ],
      image: powerSolutionsImage,
      features: [
        "Customized electrical system design",
        "Energy-efficient solutions",
        "Compliance with safety standards",
        "24/7 maintenance support",
      ],
    },
    2: {
      title: "Software Solutions",
      icon: "💻",
      description:
        "From enterprise systems to smart business tools, we develop scalable and user-friendly software for diverse industries.",
      fullDescription:
        "Our software development team creates innovative digital solutions that streamline operations and enhance productivity. We specialize in building custom software applications, enterprise systems, and web platforms that are tailored to your specific business needs.",
      items: [
        "ERP Systems",
        "School Management Systems",
        "E-commerce Platforms",
        "Custom Software Development",
        "Web Application Development",
        "Mobile App Development",
        "Database Design & Management",
        "System Integration",
      ],
      image: softwareSolutionsImage,
      features: [
        "Scalable architecture",
        "User-friendly interfaces",
        "Secure and reliable systems",
        "Ongoing support and maintenance",
      ],
    },
    3: {
      title: "Educational & Training Services",
      icon: "🎓",
      description:
        "Empowering the next generation with cutting-edge technology training that bridges the gap between academic knowledge and industrial application.",
      fullDescription:
        "Our training programs provide hands-on experience with the latest technologies and industry practices. We offer comprehensive courses in various fields, ensuring students and professionals gain practical skills that are directly applicable in the workplace.",
      items: [
        "Artificial Intelligence (AI)",
        "PLC and Industrial Automation",
        "Internet of Things (IoT)",
        "Robotics and Control Systems",
        "Laboratory Module Design and Development",
        "Electrical Installation & Maintenance",
        "AutoCAD for Electrical Design",
        "Industrial Robotics Training",
      ],
      image: educationTrainingImage,
      features: [
        "Hands-on practical training",
        "Industry-expert instructors",
        "State-of-the-art laboratory",
        "Certificate upon completion",
      ],
    },
    4: {
      title: "Design & Security Solutions",
      icon: "🛠️",
      description:
        "Combining creativity with technology, we offer complete design and safety solutions for modern spaces.",
      fullDescription:
        "We integrate cutting-edge design principles with advanced security technologies to create intelligent, safe, and aesthetically pleasing environments. Our solutions range from interior design to comprehensive security systems powered by AI and computer vision.",
      items: [
        "Interior Design & Planning",
        "CCTV and Smart Surveillance Systems",
        "Computer Vision & AI-based Security Solutions",
        "Access Control Systems",
        "Fire Safety Systems",
        "Smart Home Automation",
      ],
      image: designSecurityImage,
      features: [
        "AI-powered security systems",
        "Modern interior design",
        "24/7 monitoring capabilities",
        "Integrated smart solutions",
      ],
    },
  };

  const service = services[id];

  if (!service) {
    return (
      <div className="service-not-found">
        <h2>Service Not Found</h2>
        <Link to="/">Go Back Home</Link>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <div className="service-detail-hero">
        <div className="service-detail-overlay"></div>
        <div className="service-detail-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}>
            <div className="service-detail-icon">{service.icon}</div>
            <h1 className="service-detail-title">{service.title}</h1>
            <p className="service-detail-subtitle">{service.description}</p>
          </motion.div>
        </div>
      </div>

      <div className="service-detail-main">
        <div className="container">
          <motion.div
            className="service-detail-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <h2>Overview</h2>
            <p className="service-full-description">
              {service.fullDescription}
            </p>
          </motion.div>

          <motion.div
            className="service-detail-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}>
            <h2>Our Services Include</h2>
            <div className="service-items-grid">
              {service.items.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="service-item-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ scale: 1.05 }}>
                  <span className="item-check">✓</span>
                  <span>{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="service-detail-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}>
            <h2>Key Features</h2>
            <div className="features-grid">
              {service.features.map((feature, idx) => (
                <motion.div
                  key={idx}
                  className="feature-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  whileHover={{ y: -5 }}>
                  <span className="feature-icon">✨</span>
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="service-detail-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}>
            <Link to="/contact" className="cta-button">
              Get in Touch
            </Link>
            <Link to="/services" className="cta-button-secondary">
              View All Services
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ServiceDetail;
