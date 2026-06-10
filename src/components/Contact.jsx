import React from "react";
import { motion } from "framer-motion";
import { ThumbsUp, Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="section-padding relative-z">
      <div className="container">
        
        {/* Why Work With Me */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: "5rem", textAlign: "center" }}
        >
          <h2 className="heading-gradient" style={{ fontSize: "2.5rem", marginBottom: "2rem" }}>Why Work With Me</h2>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.5rem" }}>
            {[
              "Strong problem-solving mindset",
              "Expertise in hardware and software troubleshooting",
              "Experience in remote and onsite IT support",
              "Networking and system configuration knowledge",
              "Reliable, fast, and professional technical assistance"
            ].map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: "1rem 1.5rem", display: "flex", alignItems: "center", gap: "0.75rem", borderRadius: "50px" }}>
                <ThumbsUp size={18} className="heading-gradient" />
                <span style={{ color: "var(--text-primary)", fontSize: "0.95rem" }}>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form & Details */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "3rem" }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-gradient" style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>Get In Touch</h2>
            <p style={{ color: "var(--text-secondary)", marginBottom: "2rem", lineHeight: "1.6" }}>
              Looking for professional IT support, system troubleshooting, hardware assistance, or networking solutions? Feel free to get in touch.
            </p>
            
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(14, 165, 233, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0ea5e9" }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Phone</h4>
                  <p style={{ color: "var(--text-primary)", fontSize: "1.1rem", fontWeight: "500" }}>+91 6383407993</p>
                </div>
              </div>
              
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(14, 165, 233, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0ea5e9" }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Email</h4>
                  <p style={{ color: "var(--text-primary)", fontSize: "1.1rem", fontWeight: "500" }}>vikneshsakthivel1042002@gmail.com</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "50%", background: "rgba(14, 165, 233, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#0ea5e9" }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Location</h4>
                  <p style={{ color: "var(--text-primary)", fontSize: "1.1rem", fontWeight: "500" }}>Villupuram, Tamil Nadu</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card"
            style={{ padding: "2.5rem" }}
          >
            <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <div>
                <input type="text" placeholder="Your Name" style={{ width: "100%", padding: "1rem", borderRadius: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid var(--card-border)", color: "var(--text-primary)", outline: "none" }} />
              </div>
              <div>
                <input type="email" placeholder="Your Email" style={{ width: "100%", padding: "1rem", borderRadius: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid var(--card-border)", color: "var(--text-primary)", outline: "none" }} />
              </div>
              <div>
                <textarea placeholder="Your Message" rows="4" style={{ width: "100%", padding: "1rem", borderRadius: "8px", background: "rgba(255,255,255,0.05)", border: "1px solid var(--card-border)", color: "var(--text-primary)", outline: "none", resize: "none" }}></textarea>
              </div>
              <button type="button" className="btn-primary" style={{ justifyContent: "center", padding: "1rem" }}>
                <Send size={18} /> Send Message
              </button>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
