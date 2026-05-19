import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { productService } from "../services/productService";
import { useCartContext } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency } from "../utils/helpers";
import Loading from "../components/common/Loading";
import ProductCard from "../components/common/ProductCard";

const ProductDetail = () => {
  const { id }               = useParams();
  const navigate             = useNavigate();
  const { addToCart }        = useCartContext();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast }        = useToast();
  const [product,    setProduct]    = useState(null);
  const [related,    setRelated]    = useState([]);
  const [quantity,   setQuantity]   = useState(1);
  const [loading,    setLoading]    = useState(true);
  const [added,      setAdded]      = useState(false);

  useEffect(() => { fetchProduct(); }, [id]);

  const fetchProduct = async () => {
    setLoading(true);
    try {
      const data = await productService.getProductById(id);
      setProduct(data);
      // Fetch related products from same category
      const all = await productService.getAllProducts();
      const rel = all.filter(p => p.category === data.category && p.id !== data.id).slice(0, 4);
      setRelated(rel);
    } catch (error) {
      console.error("Error fetching product:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!product || product.stockQuantity === 0) return;
    addToCart(product, quantity);
    setAdded(true);
    showToast(`${product.name} × ${quantity} added to cart! 🛒`, "success");
    setTimeout(() => setAdded(false), 2000);
  };

  const handleWishlist = () => {
    if (!product) return;
    const was = isWishlisted(product.id);
    toggleWishlist(product);
    showToast(was ? "Removed from wishlist" : `${product.name} saved to wishlist! ❤️`, was ? "info" : "success");
  };

  if (loading) return <Loading message="Loading product..." />;

  if (!product) {
    return (
      <div className="container" style={{ padding:"4rem 1rem",textAlign:"center" }}>
        <div style={{ fontSize:"4rem",marginBottom:"1rem" }}>😕</div>
        <h2>Product not found</h2>
        <Link to="/products" style={{ color:"#1a7a4a",fontWeight:700 }}>← Back to Products</Link>
      </div>
    );
  }

  const outOfStock = product.stockQuantity === 0;
  const wishlisted = isWishlisted(product.id);
  const stockPct   = Math.min(100, (product.stockQuantity / 100) * 100);

  return (
    <div style={{ background:"#f9fafb",minHeight:"100vh",paddingBottom:"3rem" }}>
      <div className="container">

        {/* Breadcrumb */}
        <nav style={{ padding:"1rem 0",fontSize:"0.9rem",color:"#6b7280" }}>
          <Link to="/" style={{ color:"#1a7a4a",textDecoration:"none" }}>Home</Link>
          <span style={{ margin:"0 0.5rem" }}>/</span>
          <Link to="/products" style={{ color:"#1a7a4a",textDecoration:"none" }}>Products</Link>
          <span style={{ margin:"0 0.5rem" }}>/</span>
          <Link to={`/products?category=${encodeURIComponent(product.category)}`} style={{ color:"#1a7a4a",textDecoration:"none" }}>{product.category}</Link>
          <span style={{ margin:"0 0.5rem" }}>/</span>
          <span style={{ color:"#374151" }}>{product.name}</span>
        </nav>

        <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:"2.5rem",alignItems:"start",marginBottom:"3rem" }}>

          {/* Image */}
          <div>
            <div style={{ background:"white",borderRadius:20,overflow:"hidden",boxShadow:"0 8px 32px rgba(26,122,74,0.1)",padding:"1.5rem",textAlign:"center" }}>
              <img src={product.imageUrl || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=500&fit=crop"}
                alt={product.name}
                style={{ width:"100%",maxHeight:380,objectFit:"contain",filter:outOfStock ? "grayscale(50%)" : "none" }}
                onError={e => e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&h=500&fit=crop"}
              />
            </div>
            {outOfStock && (
              <div style={{ background:"#fee2e2",color:"#991b1b",borderRadius:12,padding:"0.75rem",textAlign:"center",fontWeight:700,marginTop:"1rem" }}>
                ❌ This product is currently out of stock
              </div>
            )}
          </div>

          {/* Info */}
          <div style={{ background:"white",borderRadius:20,padding:"2rem",boxShadow:"0 4px 20px rgba(26,122,74,0.07)" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"1rem" }}>
              <Link to={`/products?category=${encodeURIComponent(product.category)}`}
                style={{ background:"#f0faf4",color:"#1a7a4a",borderRadius:50,padding:"0.3rem 0.9rem",fontSize:"0.82rem",fontWeight:700,textDecoration:"none" }}>
                {product.category}
              </Link>
              <button onClick={handleWishlist}
                style={{ background:"none",border:"2px solid #e5e7eb",borderRadius:"50%",width:42,height:42,cursor:"pointer",fontSize:"1.3rem",display:"flex",alignItems:"center",justifyContent:"center",transition:"all 0.2s" }}>
                {wishlisted ? "❤️" : "🤍"}
              </button>
            </div>

            <h1 style={{ fontSize:"1.8rem",fontWeight:800,color:"#0f3d22",marginBottom:"0.5rem" }}>{product.name}</h1>
            {product.unit && (
              <div style={{ color:"#6b7280",fontSize:"0.9rem",marginBottom:"1rem" }}>📦 {product.unit}</div>
            )}

            <div style={{ fontSize:"2rem",fontWeight:800,color:"#1a7a4a",marginBottom:"1rem" }}>
              {formatCurrency(product.price)}
            </div>

            <p style={{ color:"#374151",lineHeight:1.7,marginBottom:"1.5rem",fontSize:"0.95rem" }}>
              {product.description}
            </p>

            {/* Stock level */}
            <div style={{ marginBottom:"1.5rem" }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:"0.4rem" }}>
                <span style={{ fontSize:"0.85rem",color:"#6b7280",fontWeight:600 }}>Stock Level</span>
                <span style={{ fontSize:"0.85rem",fontWeight:700,color: outOfStock ? "#ef4444" : product.stockQuantity <= 10 ? "#f97316" : "#1a7a4a" }}>
                  {outOfStock ? "Out of Stock" : `${product.stockQuantity} units available`}
                </span>
              </div>
              <div style={{ height:8,background:"#f3f4f6",borderRadius:50,overflow:"hidden" }}>
                <div style={{ height:"100%",width:`${Math.min(100, product.stockQuantity)}%`,
                  background: outOfStock ? "#ef4444" : product.stockQuantity <= 10 ? "#f97316" : "#1a7a4a",
                  borderRadius:50,transition:"width 0.5s" }} />
              </div>
            </div>

            {/* Quantity + Add to Cart */}
            {!outOfStock && (
              <div style={{ marginBottom:"1.5rem" }}>
                <div style={{ fontWeight:700,color:"#374151",marginBottom:"0.5rem" }}>Quantity</div>
                <div style={{ display:"flex",gap:"1rem",alignItems:"center" }}>
                  <div style={{ display:"flex",alignItems:"center",border:"2px solid #e5e7eb",borderRadius:50,overflow:"hidden" }}>
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      style={{ padding:"0.6rem 1rem",background:"none",border:"none",cursor:"pointer",fontSize:"1.2rem",fontWeight:700,color:"#374151" }}>−</button>
                    <span style={{ padding:"0 1rem",fontSize:"1.1rem",fontWeight:700,minWidth:40,textAlign:"center" }}>{quantity}</span>
                    <button onClick={() => setQuantity(q => Math.min(product.stockQuantity, q + 1))}
                      style={{ padding:"0.6rem 1rem",background:"none",border:"none",cursor:"pointer",fontSize:"1.2rem",fontWeight:700,color:"#374151" }}>+</button>
                  </div>
                  <div style={{ fontSize:"1rem",color:"#6b7280" }}>
                    Total: <strong style={{ color:"#0f3d22" }}>{formatCurrency(product.price * quantity)}</strong>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display:"flex",gap:"1rem",flexWrap:"wrap" }}>
              <button onClick={handleAddToCart} disabled={outOfStock}
                style={{ flex:2,padding:"0.9rem 1.5rem",background: outOfStock ? "#e5e7eb" : added ? "#0f5c35" : "linear-gradient(135deg,#1a7a4a,#0f5c35)",
                  color: outOfStock ? "#9ca3af" : "white",border:"none",borderRadius:50,fontWeight:700,fontSize:"1rem",cursor: outOfStock ? "not-allowed" : "pointer",
                  boxShadow: outOfStock ? "none" : "0 4px 16px rgba(26,122,74,0.3)" }}>
                {outOfStock ? "❌ Out of Stock" : added ? "✓ Added to Cart!" : `🛒 Add to Cart`}
              </button>
              <button onClick={() => { handleAddToCart(); setTimeout(() => navigate("/cart"), 500); }}
                disabled={outOfStock}
                style={{ flex:1,padding:"0.9rem",background:"white",color:"#1a7a4a",border:"2px solid #1a7a4a",borderRadius:50,fontWeight:700,fontSize:"0.9rem",cursor:outOfStock?"not-allowed":"pointer" }}>
                Buy Now
              </button>
            </div>

            {/* Delivery info */}
            <div style={{ marginTop:"1.5rem",padding:"1rem",background:"#f0faf4",borderRadius:12,display:"flex",flexDirection:"column",gap:"0.5rem" }}>
              <div style={{ display:"flex",gap:"0.5rem",fontSize:"0.85rem",color:"#374151" }}><span>🚚</span><span>Flat LKR 350 delivery fee island-wide</span></div>
              <div style={{ display:"flex",gap:"0.5rem",fontSize:"0.85rem",color:"#374151" }}><span>⏱️</span><span>Same-day delivery — order before 2 PM</span></div>
              <div style={{ display:"flex",gap:"0.5rem",fontSize:"0.85rem",color:"#374151" }}><span>🌿</span><span>Farm fresh — sourced from local Sri Lankan farms</span></div>
            </div>
          </div>
        </div>

        {/* Recommended Products */}
        {related.length > 0 && (
          <div>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem" }}>
              <h2 style={{ fontSize:"1.5rem",fontWeight:800,color:"#0f3d22" }}>You Might Also Like</h2>
              <Link to={`/products?category=${encodeURIComponent(product.category)}`}
                style={{ color:"#1a7a4a",fontWeight:700,textDecoration:"none",fontSize:"0.9rem" }}>
                View All {product.category} →
              </Link>
            </div>
            <div className="product-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ProductDetail;
