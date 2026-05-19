import React from "react";
import { Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";
import { formatCurrency } from "../utils/helpers";

const DELIVERY_FEE = 350;

const Cart = () => {
  const { cartItems, clearCart, total } = useCartContext();

  const subtotal = total;
  const grandTotal = subtotal + DELIVERY_FEE;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart-page" style={{ textAlign:"center",padding:"4rem 2rem" }}>
            <div style={{ fontSize:"5rem",marginBottom:"1rem" }}>🛒</div>
            <h2 style={{ color:"#0f3d22",marginBottom:"0.5rem" }}>Your cart is empty</h2>
            <p style={{ color:"#6b7280",marginBottom:"1.5rem" }}>Add some fresh groceries to get started!</p>
            <Link to="/products" style={{ background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",color:"white",padding:"0.9rem 2rem",borderRadius:50,fontWeight:700,textDecoration:"none",fontSize:"1rem" }}>
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.5rem" }}>
          <h1 style={{ color:"#0f3d22",fontWeight:800 }}>🛒 Shopping Cart</h1>
          <button onClick={clearCart} style={{ background:"white",border:"2px solid #fee2e2",color:"#dc2626",borderRadius:50,padding:"0.5rem 1.25rem",fontWeight:600,cursor:"pointer" }}>
            🗑️ Clear Cart
          </button>
        </div>

        <div className="cart-content" style={{ display:"grid",gridTemplateColumns:"1fr 380px",gap:"2rem",alignItems:"start" }}>

          {/* ── Scrollable Items ── */}
          <div style={{ background:"white",borderRadius:16,padding:"1.5rem",boxShadow:"0 4px 16px rgba(26,122,74,0.07)" }}>
            <div style={{ marginBottom:"0.75rem",color:"#6b7280",fontSize:"0.9rem" }}>
              {cartItems.length} item{cartItems.length !== 1 ? "s" : ""} in your cart
            </div>
            <div style={{ maxHeight:"60vh",overflowY:"auto",paddingRight:"0.25rem" }}>
              {cartItems.map((item) => (
                <CartItem key={item.id} item={item} showRemove={true} />
              ))}
            </div>
          </div>

          {/* ── Order Summary ── */}
          <div style={{ background:"white",borderRadius:16,padding:"1.5rem",boxShadow:"0 4px 20px rgba(26,122,74,0.1)",border:"1px solid rgba(26,122,74,0.1)",position:"sticky",top:"1rem" }}>
            <h3 style={{ fontWeight:700,color:"#0f3d22",marginBottom:"1rem" }}>Order Summary</h3>

            <div style={{ display:"flex",justifyContent:"space-between",padding:"0.5rem 0",color:"#374151",borderBottom:"1px solid #f3f4f6" }}>
              <span>Subtotal ({cartItems.length} items)</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>

            <div style={{ display:"flex",justifyContent:"space-between",padding:"0.5rem 0",color:"#374151",borderBottom:"2px solid #e5e7eb" }}>
              <span>🚚 Delivery Fee</span>
              <span>{formatCurrency(DELIVERY_FEE)}</span>
            </div>

            <div style={{ display:"flex",justifyContent:"space-between",padding:"0.75rem 0",fontWeight:800,fontSize:"1.25rem",color:"#0f3d22" }}>
              <span>Total</span>
              <span>{formatCurrency(grandTotal)}</span>
            </div>

            <Link to="/checkout" style={{ display:"block",textAlign:"center",width:"100%",boxSizing:"border-box",padding:"1rem",background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",color:"white",borderRadius:50,fontWeight:700,textDecoration:"none",marginBottom:"0.75rem",fontSize:"1rem",boxShadow:"0 4px 16px rgba(26,122,74,0.3)" }}>
              Proceed to Checkout →
            </Link>
            <Link to="/products" style={{ display:"block",textAlign:"center",width:"100%",boxSizing:"border-box",padding:"0.75rem",background:"white",color:"#1a7a4a",border:"2px solid #1a7a4a",borderRadius:50,fontWeight:600,textDecoration:"none",fontSize:"0.95rem" }}>
              Continue Shopping
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
