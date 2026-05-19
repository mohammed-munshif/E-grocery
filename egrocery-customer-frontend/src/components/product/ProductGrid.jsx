import React from "react";
import ProductCard from "../common/ProductCard";

const Skeleton = () => (
  <div style={{ borderRadius:16,overflow:"hidden",background:"white",boxShadow:"0 2px 8px rgba(0,0,0,0.06)" }}>
    <div style={{ height:220,background:"linear-gradient(90deg,#f0f0f0 25%,#e0e0e0 50%,#f0f0f0 75%)",backgroundSize:"200% 100%",animation:"shimmer 1.5s infinite" }} />
    <div style={{ padding:"1rem" }}>
      <div style={{ height:12,background:"#f0f0f0",borderRadius:6,marginBottom:8,width:"40%" }} />
      <div style={{ height:16,background:"#f0f0f0",borderRadius:6,marginBottom:8,width:"80%" }} />
      <div style={{ height:12,background:"#f0f0f0",borderRadius:6,marginBottom:12,width:"60%" }} />
      <div style={{ height:20,background:"#f0f0f0",borderRadius:6,width:"35%" }} />
    </div>
    <div style={{ padding:"0 1rem 1rem" }}>
      <div style={{ height:40,background:"#f0f0f0",borderRadius:50 }} />
    </div>
  </div>
);

const ProductGrid = ({ products, loading }) => {
  if (loading) {
    return (
      <div className="product-grid">
        {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} />)}
      </div>
    );
  }

  if (!products || products.length === 0) {
    return (
      <div style={{ textAlign:"center",padding:"4rem 2rem",color:"#6b7280" }}>
        <div style={{ fontSize:"4rem",marginBottom:"1rem" }}>🔍</div>
        <h3 style={{ color:"#0f3d22",marginBottom:"0.5rem" }}>No products found</h3>
        <p>Try adjusting your search or browse all categories.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
