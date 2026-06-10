import React, { useEffect, useState, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

const Background = () => {
  const [nodes, setNodes] = useState([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Generate random nodes
    const generatedNodes = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5
    }));
    setNodes(generatedNodes);

    const handleMouseMove = (e) => {
      setMousePos({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      zIndex: 0,
      background: "radial-gradient(circle at center, #06122a 0%, #020617 100%)",
      overflow: "hidden"
    }}>
      {nodes.map(node => {
        // Calculate a slight parallax offset based on mouse position
        const offsetX = (mousePos.x - window.innerWidth / 2) * (node.size / 100);
        const offsetY = (mousePos.y - window.innerHeight / 2) * (node.size / 100);

        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0 }}
            animate={{ 
              x: [`calc(${node.x}vw + ${offsetX}px)`, `calc(${(node.x + 10) % 100}vw + ${offsetX}px)`, `calc(${(node.x - 10 + 100) % 100}vw + ${offsetX}px)`, `calc(${node.x}vw + ${offsetX}px)`],
              y: [`calc(${node.y}vh + ${offsetY}px)`, `calc(${(node.y - 10 + 100) % 100}vh + ${offsetY}px)`, `calc(${(node.y + 10) % 100}vh + ${offsetY}px)`, `calc(${node.y}vh + ${offsetY}px)`],
              opacity: [0.2, 0.6, 0.2]
            }}
            transition={{ duration: node.duration, repeat: Infinity, ease: "linear", delay: node.delay }}
            style={{
              position: "absolute",
              width: `${node.size}px`,
              height: `${node.size}px`,
              borderRadius: "50%",
              backgroundColor: "#0ea5e9",
              boxShadow: "0 0 10px #0ea5e9, 0 0 20px #38bdf8",
              left: 0,
              top: 0
            }}
          />
        );
      })}
      
      {/* Globe effect overlay with interactive rotation */}
      <motion.div 
        animate={{ 
          rotateX: (mousePos.y - window.innerHeight / 2) / 20,
          rotateY: (mousePos.x - window.innerWidth / 2) / 20,
        }}
        transition={{ type: "spring", stiffness: 50, damping: 20 }}
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
          pointerEvents: "none",
          marginLeft: "-50%",
          marginTop: "-50vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <div style={{
          position: "absolute",
          width: "60vw",
          height: "60vw",
          borderRadius: "50%",
          border: "1px solid rgba(14, 165, 233, 0.1)",
          boxShadow: "inset 0 0 50px rgba(14, 165, 233, 0.05)"
        }} />
        <div style={{
          position: "absolute",
          width: "40vw",
          height: "40vw",
          borderRadius: "50%",
          border: "1px solid rgba(14, 165, 233, 0.15)",
          boxShadow: "inset 0 0 50px rgba(14, 165, 233, 0.05)"
        }} />
        <div style={{
          position: "absolute",
          width: "20vw",
          height: "20vw",
          borderRadius: "50%",
          border: "1px solid rgba(14, 165, 233, 0.2)",
          boxShadow: "inset 0 0 50px rgba(14, 165, 233, 0.1)"
        }} />
      </motion.div>
    </div>
  );
};

export default Background;
