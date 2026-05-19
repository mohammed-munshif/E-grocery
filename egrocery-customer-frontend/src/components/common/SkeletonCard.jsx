import React from "react";

const shimmer = {
  background: "linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)",
  backgroundSize: "200% 100%",
  animation: "shimmer 1.5s infinite",
};

const SkeletonCard = () => (
  <div style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
    <div style={{ ...shimmer, height: 200, width: "100%" }} />
    <div style={{ padding: "1rem" }}>
      <div style={{ ...shimmer, height: 14, width: "40%", borderRadius: 8, marginBottom: "0.5rem" }} />
      <div style={{ ...shimmer, height: 18, width: "80%", borderRadius: 8, marginBottom: "0.5rem" }} />
      <div style={{ ...shimmer, height: 14, width: "95%", borderRadius: 8, marginBottom: "0.35rem" }} />
      <div style={{ ...shimmer, height: 14, width: "70%", borderRadius: 8, marginBottom: "1rem" }} />
      <div style={{ ...shimmer, height: 22, width: "45%", borderRadius: 8, marginBottom: "1rem" }} />
      <div style={{ ...shimmer, height: 40, width: "100%", borderRadius: 50 }} />
    </div>
  </div>
);

export const SkeletonGrid = ({ count = 8 }) => (
  <div className="product-grid">
    {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
  </div>
);

export default SkeletonCard;
