import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="section-padding relative-z">
      <div className="container">
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
          
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: "2rem", marginBottom: "2rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <GraduationCap className="heading-gradient" size={32} />
              <span className="heading-gradient">Education</span>
            </h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div className="glass-card" style={{ padding: "2rem", borderLeft: "4px solid #0ea5e9" }}>
                <h3 style={{ fontSize: "1.25rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>M.Sc. Information Technology</h3>
                <p style={{ color: "var(--text-secondary)" }}>Vels University</p>
              </div>
              
              <div className="glass-card" style={{ padding: "2rem", borderLeft: "4px solid #38bdf8" }}>
                <h3 style={{ fontSize: "1.25rem", color: "var(--text-primary)", marginBottom: "0.5rem" }}>Bachelor of Computer Applications (BCA)</h3>
                <p style={{ color: "var(--text-secondary)" }}>SSBS College, Mailam</p>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 style={{ fontSize: "2rem", marginBottom: "2rem", display: "flex", alignItems: "center", gap: "1rem" }}>
              <Award className="heading-gradient" size={32} />
              <span className="heading-gradient">Certifications</span>
            </h2>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div className="glass-card" style={{ padding: "2rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "rgba(14, 165, 233, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0ea5e9" }}>
                  <Award size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: "1.1rem", color: "var(--text-primary)" }}>AWS Cloud Computing</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Amazon Web Services</p>
                </div>
              </div>

              <div className="glass-card" style={{ padding: "2rem", display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "8px", background: "rgba(56, 189, 248, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#38bdf8" }}>
                  <Award size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: "1.1rem", color: "var(--text-primary)" }}>CCNA</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Cisco Certified Network Associate</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Education;
