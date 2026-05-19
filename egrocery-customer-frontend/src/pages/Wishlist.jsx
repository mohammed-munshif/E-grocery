import React from "react";
import { Link } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { useCartContext } from "../context/CartContext";
import { useToast } from "../context/ToastContext";
import { formatCurrency } from "../utils/helpers";

const Wishlist = () => {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart }               = useCartContext();
  const { showToast }               = useToast();

  const handleAddToCart = (product) => {
    if (product.stockQuantity === 0) {
      showToast("This item is out of stock", "warning");
      return;
    }
    addToCart(product, 1);
    showToast(`${product.name} added to cart! 🛒`, "success");
  };

  const handleRemove = (product) => {
    toggleWishlist(product);
    showToast(`${product.name} removed from wishlist`, "info");
  };

  return (
    <div style={{ minHeight: "80vh", background: "#f0faf4", paddingBottom: "3rem" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2rem 1.5rem" }}>

        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <div>
            <h1 style={{ color: "#0f3d22", fontWeight: 800, fontSize: "2rem", marginBottom: "0.25rem" }}>
              ❤️ My Wishlist
            </h1>
            <p style={{ color: "#6b7280" }}>{wishlist.length} saved item{wishlist.length !== 1 ? "s" : ""}</p>
          </div>
          <Link to="/products" style={{ background: "linear-gradient(135deg,#1a7a4a,#0f5c35)", color: "white", borderRadius: 50, padding: "0.75rem 1.5rem", fontWeight: 700, textDecoration: "none", fontSize: "0.9rem" }}>
            Continue Shopping →
          </Link>
        </div>

        {wishlist.length === 0 ? (
          <div style={{ background: "white", borderRadius: 20, padding: "4rem 2rem", textAlign: "center", boxShadow: "0 4px 16px rgba(26,122,74,0.07)" }}>
            <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>🤍</div>
            <h2 style={{ color: "#0f3d22", marginBottom: "0.5rem" }}>Your wishlist is empty</h2>
            <p style={{ color: "#6b7280", marginBottom: "1.5rem" }}>Click the heart icon on any product to save it here.</p>
            <Link to="/products" style={{ background: "linear-gradient(135deg,#1a7a4a,#0f5c35)", color: "white", borderRadius: 50, padding: "0.9rem 2rem", fontWeight: 700, textDecoration: "none" }}>
              Explore Products
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))", gap: "1.25rem" }}>
            {wishlist.map(product => {
              const outOfStock = product.stockQuantity === 0;
              return (
                <div key={product.id} style={{ background: "white", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 16px rgba(26,122,74,0.08)", border: "1px solid rgba(26,122,74,0.1)", position: "relative" }}>

                  {/* Remove button */}
                  <button onClick={() => handleRemove(product)}
                    style={{ position: "absolute", top: 10, right: 10, background: "white", border: "none", borderRadius: "50%", width: 34, height: 34, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.15)", fontSize: "1.1rem", zIndex: 10 }}>
                    ❤️
                  </button>

                  {/* Image */}
                  <Link to={`/product/${product.id}`}>
                    <div style={{ height: 180, overflow: "hidden", position: "relative" }}>
                      <img
                        src={product.imageUrl || "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop"}
                        alt={product.name}
                        style={{ width: "100%", height: "100%", objectFit: "cover", filter: outOfStock ? "grayscale(60%)" : "none" }}
                        onError={e => e.target.src = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop"}
                      />
                      {outOfStock && (
                        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <span style={{ background: "#ef4444", color: "white", borderRadius: 50, padding: "0.4rem 1rem", fontWeight: 800 }}>Out of Stock</span>
                        </div>
                      )}
                    </div>
                  </Link>

                  {/* Info */}
                  <div style={{ padding: "1rem" }}>
                    <div style={{ fontSize: "0.78rem", color: "#1a7a4a", fontWeight: 600, marginBottom: "0.25rem" }}>{product.category}</div>
                    <Link to={`/product/${product.id}`} style={{ textDecoration: "none" }}>
                      <h3 style={{ fontWeight: 700, color: "#0f3d22", fontSize: "1rem", marginBottom: "0.25rem" }}>{product.name}</h3>
                    </Link>
                    {product.unit && <div style={{ fontSize: "0.8rem", color: "#9ca3af", marginBottom: "0.5rem" }}>{product.unit}</div>}
                    <div style={{ fontWeight: 800, fontSize: "1.2rem", color: "#1a7a4a", marginBottom: "0.75rem" }}>
                      {formatCurrency(product.price)}
                    </div>

                    <button onClick={() => handleAddToCart(product)}
                      disabled={outOfStock}
                      style={{ width: "100%", padding: "0.7rem", borderRadius: 50, border: "none", fontWeight: 700, cursor: outOfStock ? "not-allowed" : "pointer", fontSize: "0.9rem",
                        background: outOfStock ? "#f3f4f6" : "linear-gradient(135deg,#1a7a4a,#0f5c35)",
                        color: outOfStock ? "#9ca3af" : "white",
                        opacity: outOfStock ? 0.7 : 1 }}>
                      {outOfStock ? "❌ Out of Stock" : "🛒 Add to Cart"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
