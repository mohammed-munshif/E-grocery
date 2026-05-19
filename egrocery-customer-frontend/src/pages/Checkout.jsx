import React, { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCartContext } from "../context/CartContext";
import { useAuthContext } from "../context/AuthContext";
import { orderService } from "../services/orderService";
import CheckoutForm from "../components/checkout/CheckoutForm";
import OrderSummary from "../components/checkout/OrderSummary";

const DELIVERY_FEE = 350;

const ProcessingOverlay = ({ step }) => {
  const steps = [
    { icon: "🛒", label: "Saving your order..." },
    { icon: "✅", label: "Order confirmed!" },
    { icon: "📦", label: "Preparing your groceries..." },
  ];
  return (
    <div style={{ position:"fixed",inset:0,background:"rgba(0,0,0,0.65)",display:"flex",alignItems:"center",justifyContent:"center",zIndex:9999 }}>
      <div style={{ background:"white",borderRadius:24,padding:"3rem 2.5rem",maxWidth:400,width:"90%",textAlign:"center",boxShadow:"0 24px 64px rgba(0,0,0,0.3)" }}>
        <div style={{ fontSize:"4rem",marginBottom:"1rem" }}>🌿</div>
        <h2 style={{ color:"#0f3d22",fontWeight:800,marginBottom:"1.5rem",fontSize:"1.4rem" }}>Processing Your Order</h2>
        <div style={{ display:"flex",flexDirection:"column",gap:"0.75rem",marginBottom:"1.5rem" }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display:"flex",alignItems:"center",gap:"0.75rem",opacity:step >= i ? 1 : 0.3,transition:"opacity 0.4s" }}>
              <div style={{ width:36,height:36,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.1rem",background:step >= i ? "#1a7a4a" : "#e5e7eb",transition:"background 0.4s" }}>
                {step >= i ? s.icon : "○"}
              </div>
              <span style={{ fontWeight:step === i ? 700 : 400,color:"#374151" }}>{s.label}</span>
            </div>
          ))}
        </div>
        {step >= 1 && (
          <div style={{ background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",color:"white",borderRadius:50,padding:"0.75rem 1.5rem",fontWeight:700,fontSize:"1.1rem" }}>
            🎉 Order Successful!
          </div>
        )}
      </div>
    </div>
  );
};

const Checkout = () => {
  const { cartItems, total, clearCart } = useCartContext();
  const { user } = useAuthContext();
  const navigate = useNavigate();
  const [processingStep, setProcessingStep] = useState(-1);
  const [error, setError] = useState("");
  const isSubmitting = useRef(false);

  // Must be logged in to checkout — so orders are linked to the customer
  if (!user) {
    return (
      <div style={{ minHeight:"80vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#f0faf4" }}>
        <div style={{ background:"white",borderRadius:20,padding:"3rem 2.5rem",maxWidth:420,textAlign:"center",boxShadow:"0 8px 32px rgba(26,122,74,0.12)" }}>
          <div style={{ fontSize:"4rem",marginBottom:"1rem" }}>🔒</div>
          <h2 style={{ color:"#0f3d22",fontWeight:800,marginBottom:"0.75rem" }}>Login Required</h2>
          <p style={{ color:"#6b7280",marginBottom:"1.5rem",lineHeight:1.6 }}>
            Please login or register to complete your order.<br/>
            This lets us save your order history so you can track all your previous orders after you log back in.
          </p>
          <div style={{ display:"flex",flexDirection:"column",gap:"0.75rem" }}>
            <Link to="/login" state={{ from: { pathname: "/checkout" } }}
              style={{ display:"block",padding:"0.9rem",background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",color:"white",borderRadius:50,fontWeight:700,textDecoration:"none",fontSize:"1rem" }}>
              Login to Continue
            </Link>
            <Link to="/register"
              style={{ display:"block",padding:"0.9rem",background:"white",color:"#1a7a4a",border:"2px solid #1a7a4a",borderRadius:50,fontWeight:700,textDecoration:"none",fontSize:"1rem" }}>
              Register New Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Redirect to cart if empty and not mid-submit
  if (cartItems.length === 0 && !isSubmitting.current) {
    navigate("/cart");
    return null;
  }

  const handleOrderSubmit = async (orderData) => {
    if (isSubmitting.current) return;
    isSubmitting.current = true;
    setError("");
    setProcessingStep(0);

    try {
      const savedItems = cartItems.map((item) => ({ ...item }));
      const subtotal   = total;
      const orderTotal = subtotal + DELIVERY_FEE;

      const orderPayload = {
        customerId:      user.id,          // Always the real logged-in user ID
        customerName:    `${orderData.firstName} ${orderData.lastName}`,
        customerEmail:   orderData.email,
        shippingAddress: `${orderData.address}, ${orderData.city}, ${orderData.state} ${orderData.zipCode}`,
        paymentMethod:   orderData.paymentMethod,
        totalAmount:     orderTotal,
        orderItems: savedItems.map((item) => ({
          productId:   item.id,
          productName: item.name,
          quantity:    item.quantity,
          price:       item.price,
          subtotal:    item.price * item.quantity,
          imageUrl:    item.imageUrl || item.image || "",
        })),
      };

      // Save to database — must succeed, no silent catch
      const order   = await orderService.createOrder(orderPayload);
      const orderId = order.id;

      setProcessingStep(1);
      await delay(900);
      setProcessingStep(2);
      await delay(1000);

      clearCart();
      navigate(`/order-confirmation/${orderId}`, {
        state: {
          orderedItems: savedItems,
          orderData,
          total:       orderTotal,
          subtotal,
          deliveryFee: DELIVERY_FEE,
        },
      });
    } catch (err) {
      isSubmitting.current = false;
      setProcessingStep(-1);
      setError("Failed to place order. Please check your connection and try again.");
      console.error("Order creation failed:", err);
    }
  };

  return (
    <>
      {processingStep >= 0 && <ProcessingOverlay step={processingStep} />}
      <div className="checkout-page">
        <div className="container">
          <h1>Checkout</h1>
          {error && (
            <div style={{ background:"#fee2e2",color:"#991b1b",borderRadius:10,padding:"0.75rem 1rem",marginBottom:"1rem",fontWeight:600 }}>
              ❌ {error}
            </div>
          )}
          <div className="checkout-content">
            <div className="checkout-form-section">
              <CheckoutForm onSubmit={handleOrderSubmit} user={user} />
            </div>
            <div className="checkout-summary-section">
              <OrderSummary cartItems={cartItems} deliveryFee={DELIVERY_FEE} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export default Checkout;
