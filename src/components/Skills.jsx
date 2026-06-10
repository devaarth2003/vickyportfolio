import React from "react";
import { motion } from "framer-motion";
import { Cpu, Monitor, Network, PenTool } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Hardware Support",
      icon: <Cpu className="heading-gradient" size={24} />,
      skills: [
        "CPU Installation & Troubleshooting",
        "Printer Setup & Maintenance",
        "Scanner Configuration & Support",
        "Hardware Assembly & System Upgrades",
        "System Maintenance & Diagnostics",
        "Crimping Patch Cables"
      ]
    },
    {
      title: "Software & System Support",
      icon: <Monitor className="heading-gradient" size={24} />,
      skills: [
        "Windows Configuration & Management",
        "Operating System Installation",
        "Data Backup & Restoration",
        "Remote Desktop Support & BigFix",
        "Command Prompt & Linux Terminal",
        "Recover System Admin Password (No Data Loss)"
      ]
    },
    {
      title: "Networking",
      icon: <Network className="heading-gradient" size={24} />,
      skills: [
        "LAN Configuration",
        "Router & Switch Troubleshooting",
        "24-Port D-Link Cat6 Patch Panel (Cable termination & organization)",
        "Basic Network Setup",
        "CCNA Fundamentals",
        "Network Diagnostics & Connectivity Support"
      ]
    },
    {
      title: "IT Support & Services",
      icon: <PenTool className="heading-gradient" size={24} />,
      skills: [
        "Technical Support Assistance",
        "Remote User Support",
        "MS Outlook & Teams Support",
        "Business Email ID Creation & Management",
        "Issue Diagnosis & Resolution"
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding relative-z">
      <div className="container">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-gradient"
          style={{ fontSize: "2.5rem", marginBottom: "3rem", textAlign: "center" }}
        >
          Technical Skills
        </motion.h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "2rem" }}>
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(14, 165, 233, 0.2)" }}
              className="glass-card"
              style={{ padding: "2rem", cursor: "pointer" }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
                {category.icon}
                <h3 style={{ fontSize: "1.25rem", color: "var(--text-primary)" }}>{category.title}</h3>
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {category.skills.map((skill, idx) => (
                  <li key={idx} style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--text-secondary)" }}>
                    <div style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "var(--primary-color)" }} />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
