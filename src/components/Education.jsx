import { motion } from "framer-motion";
import React from "react";
import "./Education.css";

const Education = () => {
  const courses = [
    {
      id: 1,
      title: "Electrical Installation & Maintenance",
      duration: "12 weeks course",
      schedule: "3 hours per week",
      icon: "⚡",
      topics: [
        "Hands-on House Wiring Practice",
        "Earthing & Lightning Protection",
        "Motor Installation & Control",
        "Safety and Professional Guidelines",
        "Service Connection",
        "Solar Power System Installation & Troubleshooting",
      ],
      image: "/src/assets/images/education/electrical-installation.jpg",
    },
    {
      id: 2,
      title: "Electrical Services Design with AutoCAD",
      duration: "Professional Training",
      schedule: "Evening Sessions",
      icon: "📐",
      topics: [
        "AutoCAD for Electrical Design",
        "Electrical System Planning",
        "Technical Drawing & Documentation",
        "Industry Standard Practices",
      ],
      image: "/src/assets/images/education/autocad-training.jpg",
    },
    {
      id: 3,
      title: "Industrial Robotics & Automation",
      duration: "Comprehensive Program",
      schedule: "Lab-Based Learning",
      icon: "🤖",
      topics: [
        "Industrial Robotics",
        "PLC Programming",
        "Motor Control Systems",
        "Industrial Automation",
        "Motor Rewinding",
      ],
      image: "/src/assets/images/education/robotics-training.jpg",
    },
    {
      id: 4,
      title: "House & Industrial Wiring",
      duration: "Hands-on Training",
      schedule: "Practical Sessions",
      icon: "🔌",
      topics: [
        "Residential Wiring Systems",
        "Industrial Wiring Techniques",
        "Electrical Panel Installation",
        "Circuit Design & Implementation",
      ],
      image: "/src/assets/images/education/wiring-training.jpg",
    },
  ];

  const facilities = [
    "State-of-the-art Laboratory",
    "Professional Equipment",
    "Hands-on Practical Training",
    "Expert Instructors",
    "Industry-Relevant Curriculum",
    "Small Class Sizes for Personalized Learning",
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <motion.div
          className="education-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <h2 className="section-title">Education & Training</h2>
          <p className="section-subtitle">
            Empowering the next generation with cutting-edge technology training
            and hands-on experience
          </p>
        </motion.div>

        <div className="courses-grid">
          {courses.map((course, index) => (
            <motion.div
              key={course.id}
              className="course-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}>
              <div className="course-header">
                <div className="course-icon">{course.icon}</div>
                <div className="course-meta">
                  <span className="course-duration">{course.duration}</span>
                  <span className="course-schedule">{course.schedule}</span>
                </div>
              </div>
              <h3 className="course-title">{course.title}</h3>
              <div className="course-topics">
                <h4 className="topics-title">What You'll Learn:</h4>
                <ul className="topics-list">
                  {course.topics.map((topic, idx) => (
                    <li key={idx}>
                      <span className="topic-check">✓</span>
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="facilities-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <h3 className="facilities-title">Our Training Facilities</h3>
          <div className="facilities-grid">
            {facilities.map((facility, idx) => (
              <motion.div
                key={idx}
                className="facility-item"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}>
                <span className="facility-icon">✨</span>
                <span>{facility}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="current-project-education"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          <div className="project-highlight">
            <span className="highlight-icon">🏆</span>
            <div>
              <strong>Currently Working With Asian University</strong>
              <p>Interior, Lighting, and Electrical Lab Design Project</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;


