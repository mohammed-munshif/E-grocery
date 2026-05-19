import React, { useState } from "react";
import { formatCurrency, formatDate } from "../../utils/helpers";
import { orderService } from "../../services/orderService";

const DELIVERY_FEE = 350;

const STATUS = {
  PENDING:    { bg:"#f3f4f6", color:"#374151", icon:"⏳" },
  PROCESSING: { bg:"#dbeafe", color:"#1e40af", icon:"⚙️"  },
  SHIPPED:    { bg:"#ffedd5", color:"#9a3412", icon:"🚚" },
  DELIVERED:  { bg:"#dcfce7", color:"#166534", icon:"✅" },
  CANCELLED:  { bg:"#fee2e2", color:"#991b1b", icon:"❌" },
  REFUNDED:   { bg:"#ede9fe", color:"#5b21b6", icon:"↩️" },
};

const TRACK_STEPS = ["PENDING","PROCESSING","SHIPPED","DELIVERED"];

const OrderCard = ({ order, onStatusChange }) => {
  const [cancelling, setCancelling] = React.useState(false);

  const handleCancelOrder = async () => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;
    setCancelling(true);
    try {
      await orderService.cancelOrder(order.id);
      if (onStatusChange) onStatusChange();
    } catch (err) {
      console.error("Failed to cancel order:", err);
      alert("Could not cancel this order. Please try again.");
    } finally {
      setCancelling(false);
    }
  };
  const [expanded, setExpanded] = useState(false);
  const st   = STATUS[order.status] || STATUS.PENDING;
  // Backend sends "orderItems" — not "items"
  const items = order.orderItems || [];
  const step  = TRACK_STEPS.indexOf(order.status);
  const itemsSubtotal = items.reduce((s, i) => s + (i.price || 0) * (i.quantity || 1), 0);

  return (
    <div style={{ background:"#fafafa",borderRadius:16,padding:"1.5rem",border:"1px solid #e5e7eb",marginBottom:"1rem",boxShadow:"0 2px 12px rgba(26,122,74,0.06)" }}>

      {/* Header Row */}
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"0.75rem",marginBottom:"1rem" }}>
        <div>
          <div style={{ fontWeight:800,fontSize:"1.05rem",color:"#0f3d22" }}>Order #{order.id}</div>
          <div style={{ fontSize:"0.82rem",color:"#6b7280",marginTop:"0.2rem" }}>📅 {formatDate(order.createdAt)}</div>
          {order.shippingAddress && (
            <div style={{ fontSize:"0.8rem",color:"#6b7280",marginTop:"0.2rem" }}>📍 {order.shippingAddress}</div>
          )}
        </div>
        <div style={{ textAlign:"right" }}>
          <div style={{ display:"inline-block",background:st.bg,color:st.color,borderRadius:50,padding:"0.3rem 0.9rem",fontSize:"0.8rem",fontWeight:700,marginBottom:"0.35rem" }}>
            {st.icon} {order.status}
          </div>
          <div style={{ fontWeight:800,fontSize:"1.15rem",color:"#0f3d22" }}>
            {formatCurrency(order.totalAmount)}
          </div>
          <div style={{ fontSize:"0.78rem",color:"#6b7280",marginTop:"0.15rem" }}>
            {order.paymentMethod === "cash-on-delivery" ? "💵 Cash on Delivery"
             : order.paymentMethod === "card" ? "💳 Card Payment"
             : order.paymentMethod || ""}
          </div>
        </div>
      </div>

      {/* Tracking Bar */}
      {!["CANCELLED","REFUNDED"].includes(order.status) && (
        <div style={{ display:"flex",alignItems:"center",background:"white",borderRadius:12,padding:"0.75rem 1rem",marginBottom:"1rem",border:"1px solid #f0f0f0" }}>
          {TRACK_STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div style={{ display:"flex",flexDirection:"column",alignItems:"center",gap:"0.3rem" }}>
                <div style={{ width:36,height:36,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1rem",
                  background:step >= i ? "#1a7a4a" : "#e5e7eb",
                  color:step >= i ? "white" : "#9ca3af",
                  transform:step === i ? "scale(1.2)" : "scale(1)",
                  boxShadow:step === i ? "0 0 0 4px rgba(26,122,74,0.2)" : "none",
                  transition:"all 0.3s" }}>
                  {STATUS[s]?.icon}
                </div>
                <div style={{ fontSize:"0.62rem",color:step >= i ? "#0f3d22" : "#9ca3af",fontWeight:step === i ? 700 : 400,textAlign:"center" }}>
                  {s.charAt(0)+s.slice(1).toLowerCase()}
                </div>
              </div>
              {i < TRACK_STEPS.length - 1 && (
                <div style={{ flex:1,height:3,borderRadius:2,margin:"0 4px",marginBottom:"1.3rem",
                  background:step > i ? "#1a7a4a" : "#e5e7eb",transition:"background 0.4s" }} />
              )}
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Items Preview */}
      <div style={{ borderTop:"1px solid #f3f4f6",paddingTop:"0.75rem" }}>
        {(expanded ? items : items.slice(0, 2)).map((item, i) => (
          <div key={i} style={{ display:"flex",justifyContent:"space-between",padding:"0.3rem 0" }}>
            <span style={{ color:"#374151",fontSize:"0.88rem" }}>
              {item.productName || item.name} × {item.quantity}
            </span>
            <span style={{ fontWeight:600,color:"#1a7a4a",fontSize:"0.88rem" }}>
              {formatCurrency(item.price * item.quantity)}
            </span>
          </div>
        ))}
        {!expanded && items.length > 2 && (
          <div style={{ color:"#9ca3af",fontSize:"0.82rem",fontStyle:"italic",marginTop:"0.2rem" }}>
            +{items.length - 2} more item{items.length - 2 !== 1 ? "s" : ""}
          </div>
        )}
      </div>

      {/* Full Receipt */}
      {expanded && items.length > 0 && (
        <div style={{ background:"white",border:"2px dashed #1a7a4a",borderRadius:12,padding:"1.25rem",marginTop:"0.75rem",fontFamily:"monospace" }}>
          <div style={{ textAlign:"center",fontWeight:700,color:"#0f3d22",fontSize:"1rem",marginBottom:"0.5rem" }}>🌿 e Grocery</div>
          <div style={{ textAlign:"center",fontSize:"0.78rem",color:"#6b7280",marginBottom:"0.5rem" }}>Order #{order.id} | {formatDate(order.createdAt)}</div>
          <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.78rem",margin:"0.5rem 0" }}>- - - - - - - - - - - - - - - - - -</div>
          {items.map((item, i) => (
            <div key={i} style={{ display:"flex",justifyContent:"space-between",fontSize:"0.85rem",padding:"0.2rem 0",color:"#374151" }}>
              <span>{item.productName || item.name} × {item.quantity}</span>
              <span>{formatCurrency(item.price * item.quantity)}</span>
            </div>
          ))}
          <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.78rem",margin:"0.5rem 0" }}>- - - - - - - - - - - - - - - - - -</div>
          <div style={{ display:"flex",justifyContent:"space-between",fontSize:"0.85rem",padding:"0.2rem 0",color:"#374151" }}>
            <span>Subtotal</span><span>{formatCurrency(itemsSubtotal)}</span>
          </div>
          <div style={{ display:"flex",justifyContent:"space-between",fontSize:"0.85rem",padding:"0.2rem 0",color:"#374151" }}>
            <span>🚚 Delivery Fee</span><span>{formatCurrency(DELIVERY_FEE)}</span>
          </div>
          <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.78rem",margin:"0.5rem 0" }}>════════════════════════</div>
          <div style={{ display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:"0.95rem",color:"#0f3d22" }}>
            <span>TOTAL</span><span>{formatCurrency(order.totalAmount)}</span>
          </div>
          <div style={{ display:"flex",justifyContent:"space-between",fontSize:"0.8rem",marginTop:"0.3rem",color:"#6b7280" }}>
            <span>Payment</span>
            <span>{order.paymentMethod === "cash-on-delivery" ? "Cash on Delivery" : "Card Payment"}</span>
          </div>
          {order.shippingAddress && (
            <>
              <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.78rem",margin:"0.5rem 0" }}>- - - - - - - - - - - - - - - - - -</div>
              <div style={{ textAlign:"center",fontSize:"0.8rem",color:"#374151" }}>
                <div style={{ fontWeight:700 }}>Deliver to:</div>
                <div>{order.customerName}</div>
                <div>{order.shippingAddress}</div>
              </div>
            </>
          )}
          <div style={{ textAlign:"center",color:"#1a7a4a",fontWeight:700,fontSize:"0.85rem",marginTop:"0.75rem" }}>
            🌿 Thank you for shopping with e Grocery!
          </div>
        </div>
      )}

      {/* Cancel button — only for PENDING orders */}
      {order.status === "PENDING" && (
        <button onClick={handleCancelOrder} disabled={cancelling}
          style={{ width:"100%",marginTop:"0.5rem",padding:"0.55rem",background:"#fee2e2",border:"2px solid #fca5a5",borderRadius:50,color:"#dc2626",fontWeight:600,cursor:cancelling ? "not-allowed" : "pointer",fontSize:"0.85rem" }}>
          {cancelling ? "Cancelling..." : "❌ Cancel Order"}
        </button>
      )}

      {items.length > 0 && (
        <button onClick={() => setExpanded(!expanded)}
          style={{ width:"100%",marginTop:"0.75rem",padding:"0.55rem",background:"white",border:"2px solid #e5e7eb",borderRadius:50,color:"#1a7a4a",fontWeight:600,cursor:"pointer",fontSize:"0.85rem" }}>
          {expanded ? "▲ Hide Receipt" : "▼ View Receipt & Full Details"}
        </button>
      )}
    </div>
  );
};

const OrderHistory = ({ orders, loading, onStatusChange }) => {
  if (loading) {
    return (
      <div style={{ textAlign:"center",padding:"3rem",color:"#6b7280" }}>
        <div style={{ fontSize:"2.5rem",marginBottom:"0.5rem" }}>⏳</div>
        <p style={{ fontWeight:600 }}>Loading your order history...</p>
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div style={{ textAlign:"center",padding:"3rem",color:"#6b7280" }}>
        <div style={{ fontSize:"4rem",marginBottom:"1rem" }}>📦</div>
        <h3 style={{ color:"#0f3d22",marginBottom:"0.5rem" }}>No orders yet</h3>
        <p>You have not placed any orders yet. Start shopping to see your history here.</p>
      </div>
    );
  }

  // Sort newest first
  const sorted = [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div>
      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.25rem" }}>
        <h2 style={{ color:"#0f3d22",fontWeight:700,fontSize:"1.3rem" }}>Order History</h2>
        <span style={{ background:"#f0faf4",color:"#1a7a4a",borderRadius:50,padding:"0.35rem 1rem",fontWeight:700,fontSize:"0.85rem" }}>
          {orders.length} order{orders.length !== 1 ? "s" : ""}
        </span>
      </div>
      {sorted.map(order => <OrderCard key={order.id} order={order} onStatusChange={onStatusChange} />)}
    </div>
  );
};

export default OrderHistory;
