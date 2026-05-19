import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCartContext } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { useToast } from "../../context/ToastContext";
import { formatCurrency, truncateText } from "../../utils/helpers";

const FALLBACK = "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=400&fit=crop&auto=format";

const ProductCard = ({ product }) => {
  const { addToCart }             = useCartContext();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const { showToast }             = useToast();
  const [imgError, setImgError]   = useState(false);
  const [added,    setAdded]      = useState(false);

  const outOfStock = product.stockQuantity === 0;
  const lowStock   = product.stockQuantity > 0 && product.stockQuantity <= 5;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (outOfStock) return;
    addToCart(product, 1);
    setAdded(true);
    showToast(`${product.name} added to cart! 🛒`, "success");
    setTimeout(() => setAdded(false), 1500);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
    showToast(
      wishlisted ? `${product.name} removed from wishlist` : `${product.name} added to wishlist! ❤️`,
      wishlisted ? "info" : "success"
    );
  };

  return (
    <div className="product-card" style={{ position:"relative" }}>
      {/* Wishlist heart */}
      <button onClick={handleWishlist}
        style={{ position:"absolute",top:10,right:10,zIndex:10,background:"white",border:"none",borderRadius:"50%",
          width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",
          boxShadow:"0 2px 8px rgba(0,0,0,0.15)",fontSize:"1.1rem",transition:"transform 0.2s" }}
        title={wishlisted ? "Remove from wishlist" : "Add to wishlist"}>
        {wishlisted ? "❤️" : "🤍"}
      </button>

      <Link to={`/product/${product.id}`} className="product-link">
        <div className="product-image">
          <img
            src={imgError || !product.imageUrl ? FALLBACK : product.imageUrl}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            style={{ filter: outOfStock ? "grayscale(60%)" : "none" }}
          />
          {product.unit && <span className="unit-badge">{product.unit}</span>}
          {lowStock && (
            <span className="stock-badge low-stock" style={{ background:"#ff9f43",color:"white",position:"absolute",bottom:8,left:8,borderRadius:50,padding:"0.2rem 0.6rem",fontSize:"0.72rem",fontWeight:700 }}>
              Only {product.stockQuantity} left!
            </span>
          )}
          {outOfStock && (
            <span style={{ position:"absolute",inset:0,background:"rgba(0,0,0,0.45)",display:"flex",alignItems:"center",justifyContent:"center",borderRadius:"12px 12px 0 0" }}>
              <span style={{ background:"#ef4444",color:"white",borderRadius:50,padding:"0.4rem 1rem",fontWeight:800,fontSize:"0.9rem" }}>Out of Stock</span>
            </span>
          )}
        </div>

        <div className="product-info">
          <p className="product-category">{product.category}</p>
          <h3 className="product-name">{truncateText(product.name, 50)}</h3>
          <p className="product-description">{truncateText(product.description, 65)}</p>
          <div className="product-price">{formatCurrency(product.price)}</div>
        </div>
      </Link>

      <div className="product-actions">
        <button
          className={`add-to-cart-btn ${added ? "added" : ""} ${outOfStock ? "out-of-stock-btn" : ""}`}
          onClick={handleAddToCart}
          disabled={outOfStock}
          style={{ opacity: outOfStock ? 0.6 : 1, cursor: outOfStock ? "not-allowed" : "pointer" }}
        >
          {outOfStock ? "❌ Out of Stock" : added ? "✓ Added!" : "🛒 Add to Cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
