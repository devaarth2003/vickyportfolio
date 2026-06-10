import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Download } from "lucide-react";

const Hero = () => {
  return (
    <section className="section-padding relative-z" style={{ minHeight: "100vh", display: "flex", alignItems: "center" }}>
      <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            width: "180px",
            height: "180px",
            borderRadius: "50%",
            padding: "5px",
            background: "linear-gradient(135deg, #0ea5e9, #38bdf8)",
            marginBottom: "2rem"
          }}
        >
          <img
            src="/photo/profile.jpeg"
            alt="S. Viknesh"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://ui-avatars.com/api/?name=S+Viknesh&size=256&background=0ea5e9&color=fff";
            }}
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              objectFit: "cover",
              objectPosition: "top",
              border: "4px solid #020617"
            }}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ fontSize: "3.5rem", fontWeight: "700", marginBottom: "1rem" }}
        >
          Hi, I'm <span className="heading-gradient">S. Viknesh</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{ fontSize: "1.5rem", color: "var(--text-secondary)", marginBottom: "2rem", maxWidth: "800px" }}
        >
          IT Support Engineer | Hardware & Network Specialist | Desktop Support Professional
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center", marginBottom: "3rem" }}
        >
          <a href="#contact" className="btn-primary">
            <Mail size={20} /> Contact Me
          </a>
          <a href="#experience" className="btn-secondary">
            View Experience
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          style={{ display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "center", color: "var(--text-secondary)" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <MapPin size={18} className="heading-gradient" /> Villupuram, Tamil Nadu
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <Phone size={18} className="heading-gradient" /> +91 6383407993
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
