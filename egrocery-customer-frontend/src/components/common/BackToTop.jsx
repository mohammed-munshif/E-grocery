import React, { useState, useEffect } from "react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      title="Back to top"
      style={{
        position: "fixed",
        bottom: 28,
        right: 28,
        width: 48,
        height: 48,
        background: "linear-gradient(135deg,#1a7a4a,#0f5c35)",
        color: "white",
        border: "none",
        borderRadius: "50%",
        fontSize: "1.3rem",
        cursor: "pointer",
        zIndex: 9000,
        boxShadow: "0 6px 20px rgba(26,122,74,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "transform 0.2s",
      }}
      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1) translateY(-2px)"}
      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
    >
      ↑
    </button>
  );
};

export default BackToTop;
