import React, { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { formatCurrency, formatDate } from "../utils/helpers";

const DELIVERY_FEE = 350;
const TRACKING = [
  { icon:"✅", label:"Order Placed",       desc:"We received your order",          time:"Just now",   done:true  },
  { icon:"👨‍🍳", label:"Preparing",          desc:"Packing your fresh groceries",    time:"10–20 min",  done:true  },
  { icon:"🚚", label:"Out for Delivery",   desc:"Driver is on the way",            time:"30–60 min",  done:false },
  { icon:"🏠", label:"Delivered",          desc:"Enjoy your fresh groceries!",     time:"2–4 hours",  done:false },
];

const OrderConfirmation = () => {
  const { orderId }   = useParams();
  const location      = useLocation();
  const orderedItems  = location.state?.orderedItems || [];
  const orderData     = location.state?.orderData    || {};
  const total         = location.state?.total        || 0;
  const subtotal      = location.state?.subtotal     || orderedItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const deliveryFee   = location.state?.deliveryFee  || DELIVERY_FEE;

  const [showItems,  setShowItems]  = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setShowItems(true), 300);
    const t2 = setTimeout(() => setActiveStep(1), 700);
    const t3 = setTimeout(() => setActiveStep(2), 1200);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  const paymentLabel =
    orderData.paymentMethod === "cash-on-delivery" ? "💵 Cash on Delivery"
    : orderData.paymentMethod === "card"           ? "💳 Card Payment"
    : orderData.paymentMethod || "Paid";

  return (
    <div style={{ minHeight:"100vh",background:"#f0faf4" }}>

      {/* Banner */}
      <div style={{ background:"linear-gradient(135deg,#0f3d22,#1a7a4a,#2d9e64)",color:"white",padding:"3rem 1rem",textAlign:"center" }}>
        <div style={{ maxWidth:600,margin:"0 auto" }}>
          <div style={{ width:80,height:80,background:"rgba(255,255,255,0.2)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2.5rem",margin:"0 auto 1.5rem",border:"3px solid rgba(255,255,255,0.5)" }}>✓</div>
          <h1 style={{ fontSize:"2.5rem",fontWeight:800,color:"white",marginBottom:"0.75rem" }}>Order Successful! 🎉</h1>
          <p style={{ fontSize:"1.05rem",opacity:0.92,marginBottom:"1.5rem",lineHeight:1.6 }}>
            Thank you for shopping with <strong>e Grocery</strong>!<br />
            Your fresh groceries are being prepared and will be delivered soon.
          </p>
          <div style={{ display:"inline-block",background:"rgba(255,255,255,0.2)",border:"1px solid rgba(255,255,255,0.4)",borderRadius:50,padding:"0.5rem 1.5rem",fontSize:"0.9rem" }}>
            Order #{orderId}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:900,margin:"0 auto",padding:"2rem 1.5rem" }}>

        {/* Info Cards */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:"1rem",marginBottom:"1.5rem" }}>
          {[
            { icon:"📦", label:"Status",   value:"Confirmed ✅" },
            { icon:"🚚", label:"Delivery", value:"2–4 Hours" },
            { icon:"💳", label:"Payment",  value:paymentLabel },
            { icon:"📅", label:"Date",     value:new Date().toLocaleDateString("en-LK") },
          ].map(c => (
            <div key={c.label} style={{ background:"white",borderRadius:16,padding:"1.25rem 1rem",textAlign:"center",boxShadow:"0 4px 16px rgba(26,122,74,0.08)",border:"1px solid rgba(26,122,74,0.1)" }}>
              <div style={{ fontSize:"1.8rem",marginBottom:"0.4rem" }}>{c.icon}</div>
              <div style={{ color:"#6b7280",fontSize:"0.75rem",fontWeight:500,textTransform:"uppercase",letterSpacing:"0.5px" }}>{c.label}</div>
              <div style={{ color:"#0f3d22",fontWeight:700,fontSize:"0.9rem",marginTop:"0.2rem" }}>{c.value}</div>
            </div>
          ))}
        </div>

        {/* Tracking */}
        <div style={{ background:"white",borderRadius:16,padding:"1.5rem",marginBottom:"1.5rem",boxShadow:"0 4px 16px rgba(26,122,74,0.07)" }}>
          <h2 style={{ fontSize:"1.2rem",fontWeight:700,color:"#0f3d22",marginBottom:"1.25rem" }}>📍 Order Tracking</h2>
          <div style={{ display:"flex",flexDirection:"column",gap:0 }}>
            {TRACKING.map((step, i) => {
              const isActive  = activeStep >= i;
              const isCurrent = activeStep === i;
              return (
                <div key={i} style={{ display:"flex",alignItems:"flex-start",gap:"1rem",paddingBottom:"1.25rem",position:"relative" }}>
                  {i < TRACKING.length - 1 && (
                    <div style={{ position:"absolute",left:21,top:44,width:3,bottom:0,background:activeStep > i ? "#1a7a4a" : "#e5e7eb",transition:"background 0.5s" }} />
                  )}
                  <div style={{ width:44,height:44,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.2rem",flexShrink:0,
                    background:isActive ? "#1a7a4a" : "#f3f4f6",
                    color:isActive ? "white" : "#9ca3af",
                    transform:isCurrent ? "scale(1.2)" : "scale(1)",
                    boxShadow:isCurrent ? "0 0 0 6px rgba(26,122,74,0.2)" : "none",
                    transition:"all 0.5s ease" }}>
                    {step.icon}
                  </div>
                  <div style={{ paddingTop:"0.2rem" }}>
                    <div style={{ fontWeight:isCurrent ? 700 : 600,fontSize:"1rem",color:isActive ? "#0f3d22" : "#9ca3af" }}>{step.label}</div>
                    <div style={{ fontSize:"0.82rem",color:isActive ? "#6b7280" : "#d1d5db",marginTop:"0.15rem" }}>{step.desc}</div>
                    <div style={{ fontSize:"0.78rem",fontWeight:600,color:isActive ? "#1a7a4a" : "#d1d5db",marginTop:"0.15rem" }}>{step.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ordered Items */}
        {orderedItems.length > 0 && (
          <div style={{ background:"white",borderRadius:16,padding:"1.5rem",marginBottom:"1.5rem",boxShadow:"0 4px 16px rgba(26,122,74,0.07)" }}>
            <h2 style={{ fontSize:"1.2rem",fontWeight:700,color:"#0f3d22",marginBottom:"1.25rem" }}>🛒 Your Ordered Items</h2>
            <div style={{ display:"flex",flexDirection:"column",gap:"0.75rem" }}>
              {orderedItems.map((item, i) => (
                <div key={i} style={{ background:"#f9fafb",borderRadius:12,padding:"1rem",display:"flex",alignItems:"center",gap:"1rem",border:"1px solid #e5e7eb",
                  opacity:showItems ? 1 : 0,transform:showItems ? "translateY(0)" : "translateY(16px)",transition:`all 0.4s ease ${i * 0.07}s` }}>
                  <div style={{ width:70,height:70,borderRadius:10,overflow:"hidden",flexShrink:0,background:"#e8f5ee",display:"flex",alignItems:"center",justifyContent:"center" }}>
                    {(item.imageUrl || item.image)
                      ? <img src={item.imageUrl || item.image} alt={item.name} style={{ width:"100%",height:"100%",objectFit:"cover" }} onError={e => e.target.style.display="none"} />
                      : <span style={{ fontSize:"2rem" }}>🛒</span>}
                  </div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontWeight:600,color:"#1a1a2e",fontSize:"1rem" }}>{item.name}</div>
                    {item.unit && <div style={{ fontSize:"0.75rem",color:"#6b7280",marginTop:"0.15rem" }}>{item.unit}</div>}
                    <div style={{ display:"flex",gap:"1rem",marginTop:"0.4rem" }}>
                      <span style={{ color:"#6b7280",fontSize:"0.85rem" }}>Qty: {item.quantity}</span>
                      <span style={{ fontWeight:700,color:"#1a7a4a" }}>{formatCurrency(item.price * item.quantity)}</span>
                    </div>
                  </div>
                  <div style={{ width:30,height:30,background:"#1a7a4a",color:"white",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,flexShrink:0,fontSize:"0.85rem" }}>✓</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Receipt */}
        <div style={{ background:"white",borderRadius:16,padding:"1.5rem",marginBottom:"1.5rem",boxShadow:"0 4px 16px rgba(26,122,74,0.07)" }}>
          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"1.25rem" }}>
            <h2 style={{ fontSize:"1.2rem",fontWeight:700,color:"#0f3d22" }}>🧾 Receipt</h2>
            <button onClick={() => window.print()} style={{ background:"white",border:"2px solid #1a7a4a",color:"#1a7a4a",borderRadius:50,padding:"0.5rem 1.25rem",fontWeight:700,cursor:"pointer",fontSize:"0.9rem" }}>
              🖨️ Print
            </button>
          </div>
          <div style={{ background:"#f9fafb",border:"2px dashed #1a7a4a",borderRadius:12,padding:"1.5rem",fontFamily:"monospace" }}>
            <div style={{ textAlign:"center",marginBottom:"1rem" }}>
              <div style={{ fontWeight:800,fontSize:"1.3rem",color:"#0f3d22" }}>🌿 e Grocery</div>
              <div style={{ fontSize:"0.8rem",color:"#6b7280",marginTop:"0.25rem" }}>Order #{orderId}</div>
              <div style={{ fontSize:"0.8rem",color:"#6b7280" }}>{new Date().toLocaleString("en-LK")}</div>
            </div>
            <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.8rem",margin:"0.75rem 0" }}>- - - - - - - - - - - - - - - - - -</div>
            {orderedItems.map((item, i) => (
              <div key={i} style={{ display:"flex",justifyContent:"space-between",padding:"0.3rem 0",fontSize:"0.88rem",color:"#374151" }}>
                <span>{item.name} × {item.quantity}</span>
                <span>{formatCurrency(item.price * item.quantity)}</span>
              </div>
            ))}
            <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.8rem",margin:"0.75rem 0" }}>- - - - - - - - - - - - - - - - - -</div>
            <div style={{ display:"flex",justifyContent:"space-between",padding:"0.3rem 0",fontSize:"0.88rem",color:"#374151" }}>
              <span>Subtotal</span><span>{formatCurrency(subtotal)}</span>
            </div>
            <div style={{ display:"flex",justifyContent:"space-between",padding:"0.3rem 0",fontSize:"0.88rem",color:"#374151" }}>
              <span>🚚 Delivery Fee</span><span>{formatCurrency(deliveryFee)}</span>
            </div>
            <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.8rem",margin:"0.75rem 0" }}>════════════════════════</div>
            <div style={{ display:"flex",justifyContent:"space-between",fontWeight:800,fontSize:"1.05rem",color:"#0f3d22" }}>
              <span>TOTAL</span><span>{formatCurrency(total)}</span>
            </div>
            <div style={{ display:"flex",justifyContent:"space-between",fontSize:"0.82rem",marginTop:"0.25rem",color:"#6b7280" }}>
              <span>Payment</span><span>{paymentLabel}</span>
            </div>
            {orderData.address && (
              <>
                <div style={{ textAlign:"center",color:"#9ca3af",fontSize:"0.8rem",margin:"0.75rem 0" }}>- - - - - - - - - - - - - - - - - -</div>
                <div style={{ textAlign:"center",fontSize:"0.82rem",color:"#374151",lineHeight:1.6 }}>
                  <div style={{ fontWeight:700 }}>Delivering to:</div>
                  <div>{orderData.firstName} {orderData.lastName}</div>
                  <div>{orderData.address}, {orderData.city}</div>
                  {orderData.state && <div>{orderData.state} {orderData.zipCode}</div>}
                </div>
              </>
            )}
            <div style={{ textAlign:"center",color:"#1a7a4a",fontWeight:700,fontSize:"0.88rem",marginTop:"0.75rem" }}>
              🌿 Thank you for shopping with e Grocery!
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap" }}>
          <Link to="/products" style={{ background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",color:"white",padding:"1rem 2rem",borderRadius:50,fontWeight:700,textDecoration:"none",fontSize:"1rem",boxShadow:"0 6px 20px rgba(26,122,74,0.3)" }}>
            🛒 Continue Shopping
          </Link>
          <Link to="/account" style={{ background:"white",color:"#1a7a4a",padding:"1rem 2rem",borderRadius:50,fontWeight:700,textDecoration:"none",fontSize:"1rem",border:"2px solid #1a7a4a" }}>
            📋 My Orders
          </Link>
        </div>

      </div>
    </div>
  );
};

export default OrderConfirmation;
