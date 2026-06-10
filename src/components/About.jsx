import React from "react";
import { motion } from "framer-motion";
import { User } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="section-padding relative-z">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card"
          style={{ padding: "3rem" }}
        >
          <h2 style={{ fontSize: "2.5rem", marginBottom: "1.5rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <User className="heading-gradient" size={32} />
            <span className="heading-gradient">About Me</span>
          </h2>
          <div style={{ fontSize: "1.125rem", color: "var(--text-secondary)", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <p>
              I am an enthusiastic Information Technology professional with a strong technical foundation in IT support, desktop troubleshooting, networking, and hardware maintenance. With practical experience as a Desktop Support Engineer, I specialize in diagnosing and resolving hardware, software, and system-related issues efficiently.
            </p>
            <p>
              I have hands-on experience in configuring operating systems, remote desktop support, system formatting, data backup and restoration, hardware installation, and enterprise IT support tools. I am passionate about solving technical challenges and continuously expanding my expertise in networking and system administration.
            </p>
            <p>
              My goal is to provide reliable, efficient, and professional technical support that improves productivity and ensures smooth IT operations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
