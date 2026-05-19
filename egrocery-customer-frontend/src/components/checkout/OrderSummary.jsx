import React from "react";
import { formatCurrency } from "../../utils/helpers";

const OrderSummary = ({ cartItems, deliveryFee = 350 }) => {
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + deliveryFee;

  return (
    <div style={{ background:"white",borderRadius:16,padding:"1.5rem",boxShadow:"0 4px 20px rgba(0,0,0,0.08)",border:"1px solid #e5e7eb",position:"sticky",top:"1rem" }}>
      <h3 style={{ fontWeight:700,color:"#0f3d22",marginBottom:"1rem",fontSize:"1.1rem" }}>Order Summary</h3>

      {/* Scrollable items list */}
      <div style={{ maxHeight:220,overflowY:"auto",marginBottom:"1rem",paddingRight:"0.25rem" }}>
        {cartItems.map((item) => (
          <div key={item.id} style={{ display:"flex",justifyContent:"space-between",alignItems:"center",padding:"0.5rem 0",borderBottom:"1px solid #f3f4f6" }}>
            <div>
              <div style={{ fontSize:"0.9rem",color:"#374151",fontWeight:500 }}>{item.name}</div>
              <div style={{ fontSize:"0.8rem",color:"#9ca3af" }}>{item.unit} × {item.quantity}</div>
            </div>
            <span style={{ fontWeight:600,color:"#1a7a4a",fontSize:"0.9rem" }}>
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      {/* Pricing breakdown */}
      <div style={{ display:"flex",justifyContent:"space-between",padding:"0.5rem 0",color:"#374151",fontSize:"0.95rem" }}>
        <span>Subtotal ({cartItems.length} items)</span>
        <span>{formatCurrency(subtotal)}</span>
      </div>

      <div style={{ display:"flex",justifyContent:"space-between",padding:"0.5rem 0",color:"#374151",fontSize:"0.95rem",borderBottom:"2px solid #e5e7eb" }}>
        <span>🚚 Delivery Fee</span>
        <span>{formatCurrency(deliveryFee)}</span>
      </div>

      <div style={{ display:"flex",justifyContent:"space-between",padding:"0.75rem 0",fontWeight:800,fontSize:"1.2rem",color:"#0f3d22" }}>
        <span>Total</span>
        <span>{formatCurrency(total)}</span>
      </div>

      <div style={{ background:"#f0faf4",borderRadius:10,padding:"0.75rem",fontSize:"0.82rem",color:"#1a7a4a",textAlign:"center" }}>
        🌿 All prices include delivery fee of LKR 350
      </div>
    </div>
  );
};

export default OrderSummary;
