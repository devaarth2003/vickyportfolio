import React from 'react';
import './index.css';
import Background from './components/Background';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  return (
    <div style={{ position: "relative", width: "100%", minHeight: "100vh" }}>
      <Background />
      
      {/* Navigation placeholder if needed */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        padding: "1rem 2rem",
        zIndex: 50,
        background: "rgba(2, 6, 23, 0.5)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div style={{ fontWeight: "700", fontSize: "1.2rem", color: "var(--text-primary)" }}>
          SV<span style={{ color: "var(--primary-color)" }}>.</span>
        </div>
        <div style={{ display: "flex", gap: "1.5rem" }}>
          <a href="#about" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>About</a>
          <a href="#skills" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>Skills</a>
          <a href="#experience" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>Experience</a>
          <a href="#projects" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>Projects</a>
          <a href="#contact" style={{ color: "var(--text-secondary)", textDecoration: "none", fontSize: "0.9rem" }}>Contact</a>
        </div>
      </nav>

      <main style={{ paddingTop: "60px" }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <footer style={{
        textAlign: "center",
        padding: "2rem",
        borderTop: "1px solid rgba(255, 255, 255, 0.05)",
        color: "var(--text-secondary)",
        position: "relative",
        zIndex: 10
      }}>
        <p>© 2026 S. Viknesh. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
