import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative-z">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-gradient"
          style={{ fontSize: "2.5rem", marginBottom: "3rem", textAlign: "center" }}
        >
          Professional Experience
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(14, 165, 233, 0.2)" }}
          viewport={{ once: true }}
          className="glass-card"
          style={{ padding: "2.5rem", position: "relative", overflow: "hidden", cursor: "pointer" }}
        >
          <div style={{ position: "absolute", top: 0, left: 0, width: "4px", height: "100%", background: "linear-gradient(to bottom, #0ea5e9, #38bdf8)" }} />
          
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", alignItems: "center", marginBottom: "1rem" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: "600", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Briefcase className="heading-gradient" size={24} /> Desktop Support Engineer Intern
            </h3>
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)", fontSize: "0.9rem" }}>
              <Calendar size={16} /> Recent
            </span>
          </div>
          
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem", lineHeight: "1.6" }}>
            Hands-on experience providing desktop and technical support services for enterprise users. Skilled in troubleshooting system issues, supporting end users remotely and onsite, and ensuring smooth IT operations.
          </p>

          <h4 style={{ color: "var(--text-primary)", marginBottom: "1rem", fontSize: "1.1rem" }}>Key Responsibilities:</h4>
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem", paddingLeft: "1rem" }}>
            {[
              "Provided onsite and remote desktop support for enterprise users",
              "Installed and configured Windows operating systems",
              "Performed hardware installation, upgrades, and system assembly",
              "Handled system formatting, data backup, and restoration",
              "Resolved hardware, software, and networking issues",
              "Supported Outlook, Microsoft Teams, and remote desktop tools",
              "Used BigFix for remote system support and troubleshooting"
            ].map((item, idx) => (
              <li key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem", color: "var(--text-secondary)" }}>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--primary-color)", marginTop: "0.5rem", flexShrink: 0 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
