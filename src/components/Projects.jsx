import React from "react";
import { motion } from "framer-motion";
import { Server, Shield, BookOpen } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Smart Care & Care",
      icon: <Server className="heading-gradient" size={32} />,
      description: "A healthcare management platform designed to streamline patient records, appointment scheduling, billing, and hospital operations through an integrated web-based system."
    },
    {
      title: "Smart Banking Solution",
      icon: <Shield className="heading-gradient" size={32} />,
      description: "A secure and efficient banking platform providing account management, fund transfers, and real-time financial service accessibility."
    },
    {
      title: "Digital Library Management",
      icon: <BookOpen className="heading-gradient" size={32} />,
      description: "A web-based library platform that enables users to search, access, manage, and borrow digital learning resources efficiently."
    }
  ];

  return (
    <section id="projects" className="section-padding relative-z">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-gradient"
          style={{ fontSize: "2.5rem", marginBottom: "3rem", textAlign: "center" }}
        >
          Featured Projects
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem" }}>
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -10, boxShadow: "0 10px 30px rgba(14, 165, 233, 0.2)" }}
              className="glass-card"
              style={{ padding: "2.5rem", display: "flex", flexDirection: "column", gap: "1rem", cursor: "pointer" }}
            >
              <div style={{ marginBottom: "1rem" }}>{project.icon}</div>
              <h3 style={{ fontSize: "1.5rem", color: "var(--text-primary)", fontWeight: "600" }}>{project.title}</h3>
              <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>{project.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
