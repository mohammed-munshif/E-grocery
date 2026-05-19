import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const SLIDES = [
  {
    bg:      "linear-gradient(135deg,#0f3d22 0%,#1a7a4a 60%,#2d9e64 100%)",
    emoji:   "🥦",
    tag:     "🌿 100% Fresh & Organic",
    title:   "Fresh Vegetables\nDelivered Daily",
    desc:    "Farm-fresh Sri Lankan vegetables at your doorstep. Order before 10 AM for same-day delivery.",
    btn:     "Shop Vegetables",
    link:    "/products?category=Vegetables",
    badge:   { text:"Up to 30% OFF", color:"#ff4757" },
  },
  {
    bg:      "linear-gradient(135deg,#7b2d8b 0%,#a855f7 60%,#c084fc 100%)",
    emoji:   "🍎",
    tag:     "🍎 Seasonal Picks",
    title:   "Tropical Fruits\nHandpicked Fresh",
    desc:    "Mangoes, rambutans, papayas and more. Sourced directly from local Sri Lankan farms.",
    btn:     "Shop Fruits",
    link:    "/products?category=Fruits",
    badge:   { text:"New Arrivals", color:"#f59e0b" },
  },
  {
    bg:      "linear-gradient(135deg,#c00000 0%,#e53e3e 60%,#fc8181 100%)",
    emoji:   "🔥",
    tag:     "🔥 Today's Hot Deals",
    title:   "Daily Deals\nSave Up to 40%",
    desc:    "Limited-time offers on your favourite grocery essentials. Deals refresh every day at midnight.",
    btn:     "View All Deals",
    link:    "/products",
    badge:   { text:"Limited Time", color:"#0f3d22" },
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  // Auto-advance every 4 seconds
  useEffect(() => {
    const t = setInterval(() => goTo((current + 1) % SLIDES.length), 4000);
    return () => clearInterval(t);
  }, [current]);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 500);
  };

  const slide = SLIDES[current];

  return (
    <section style={{ background: slide.bg, transition: "background 0.6s ease", padding: "4rem 0", minHeight: 420, position: "relative", overflow: "hidden" }}>

      {/* Background decoration */}
      <div style={{ position: "absolute", right: "-5%", top: "-10%", width: 400, height: 400, background: "rgba(255,255,255,0.05)", borderRadius: "50%" }} />
      <div style={{ position: "absolute", right: "10%", bottom: "-20%", width: 300, height: 300, background: "rgba(255,255,255,0.04)", borderRadius: "50%" }} />

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap" }}>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 280, opacity: animating ? 0 : 1, transform: animating ? "translateY(10px)" : "translateY(0)", transition: "all 0.5s ease" }}>
          <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", color: "white", borderRadius: 50, padding: "0.35rem 1rem", fontSize: "0.85rem", fontWeight: 600, marginBottom: "1rem" }}>
            {slide.tag}
          </div>

          <h1 style={{ fontSize: "2.8rem", fontWeight: 900, color: "white", lineHeight: 1.2, marginBottom: "1rem", whiteSpace: "pre-line" }}>
            {slide.title}
          </h1>

          <p style={{ color: "rgba(255,255,255,0.88)", fontSize: "1.05rem", marginBottom: "1.5rem", lineHeight: 1.7, maxWidth: 480 }}>
            {slide.desc}
          </p>

          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", alignItems: "center" }}>
            <Link to={slide.link} style={{ background: "white", color: "#0f3d22", borderRadius: 50, padding: "0.9rem 2rem", fontWeight: 800, textDecoration: "none", fontSize: "1rem", boxShadow: "0 8px 24px rgba(0,0,0,0.2)", display: "inline-block" }}>
              {slide.btn} →
            </Link>
            <div style={{ background: slide.badge.color, color: "white", borderRadius: 50, padding: "0.5rem 1.25rem", fontWeight: 700, fontSize: "0.9rem" }}>
              {slide.badge.text}
            </div>
          </div>
        </div>

        {/* Emoji */}
        <div style={{ fontSize: "10rem", opacity: animating ? 0 : 1, transform: animating ? "scale(0.8)" : "scale(1)", transition: "all 0.5s ease", filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.2))", userSelect: "none" }}>
          {slide.emoji}
        </div>
      </div>

      {/* Dots */}
      <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.5rem" }}>
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => goTo(i)}
            style={{ width: i === current ? 28 : 10, height: 10, borderRadius: 50, border: "none", cursor: "pointer", transition: "all 0.3s", background: i === current ? "white" : "rgba(255,255,255,0.4)" }} />
        ))}
      </div>

      {/* Arrows */}
      <button onClick={() => goTo((current - 1 + SLIDES.length) % SLIDES.length)}
        style={{ position: "absolute", left: 16, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.2)", border: "none", color: "white", borderRadius: "50%", width: 44, height: 44, cursor: "pointer", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
        ‹
      </button>
      <button onClick={() => goTo((current + 1) % SLIDES.length)}
        style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", background: "rgba(255,255,255,0.2)", border: "none", color: "white", borderRadius: "50%", width: 44, height: 44, cursor: "pointer", fontSize: "1.2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
        ›
      </button>

    </section>
  );
};

export default HeroBanner;
