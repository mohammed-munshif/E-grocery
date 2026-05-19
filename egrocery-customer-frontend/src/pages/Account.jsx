import React, { useState, useEffect } from "react";
import { useAuthContext } from "../context/AuthContext";
import { orderService } from "../services/orderService";
import { useNavigate } from "react-router-dom";
import OrderHistory from "../components/account/OrderHistory";
import UserProfile from "../components/account/UserProfile";

const Account = () => {
  const { user, logout } = useAuthContext();
  const navigate         = useNavigate();
  const [activeTab, setActiveTab] = useState("orders");
  const [orders,   setOrders]     = useState([]);
  const [loading,  setLoading]    = useState(true);

  useEffect(() => {
    if (!user) { navigate("/login"); return; }
    // user.id is the real database ID returned by LoginResponse
    fetchOrders(user.id);
  }, [user]);

  const fetchOrders = async (customerId) => {
    setLoading(true);
    try {
      // Fetch ALL previous orders this customer has ever placed
      const data = await orderService.getOrderHistory(customerId);
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load orders:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  const delivered  = orders.filter(o => o.status === "DELIVERED").length;
  const inProgress = orders.filter(o => ["PENDING","PROCESSING","SHIPPED"].includes(o.status)).length;
  const totalSpent = orders.reduce((s, o) => s + (o.totalAmount || 0), 0);

  return (
    <div style={{ minHeight:"100vh",background:"#f0faf4",paddingBottom:"3rem" }}>
      <div style={{ maxWidth:900,margin:"0 auto",padding:"2rem 1.5rem" }}>

        {/* ── Profile Banner ── */}
        <div style={{ background:"linear-gradient(135deg,#0f3d22,#1a7a4a)",borderRadius:20,padding:"2rem",display:"flex",alignItems:"center",gap:"1.5rem",marginBottom:"1.5rem",flexWrap:"wrap" }}>
          <div style={{ width:80,height:80,background:"rgba(255,255,255,0.25)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"2rem",fontWeight:800,color:"white",border:"3px solid rgba(255,255,255,0.4)",flexShrink:0 }}>
            {(user.firstName||"?").charAt(0)}{(user.lastName||"").charAt(0)}
          </div>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:"1.5rem",fontWeight:800,color:"white" }}>{user.firstName} {user.lastName}</div>
            <div style={{ color:"rgba(255,255,255,0.8)",fontSize:"0.9rem",margin:"0.25rem 0" }}>{user.email}</div>
            <div style={{ display:"inline-block",background:"rgba(255,255,255,0.2)",color:"white",borderRadius:50,padding:"0.2rem 0.75rem",fontSize:"0.8rem",fontWeight:600 }}>
              ✅ Registered Customer — ID #{user.id}
            </div>
          </div>
          <button onClick={() => { logout(); navigate("/"); }}
            style={{ background:"rgba(255,255,255,0.15)",color:"white",border:"2px solid rgba(255,255,255,0.4)",borderRadius:50,padding:"0.6rem 1.5rem",fontWeight:700,cursor:"pointer",fontSize:"0.9rem" }}>
            🚪 Logout
          </button>
        </div>

        {/* ── Stats ── */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:"1rem",marginBottom:"1.5rem" }}>
          {[
            { num:orders.length, label:"Total Orders",  icon:"📦" },
            { num:delivered,     label:"Delivered",      icon:"✅" },
            { num:inProgress,    label:"In Progress",    icon:"🚚" },
            { num:`LKR ${totalSpent.toFixed(2)}`, label:"Total Spent", icon:"💰" },
          ].map((s,i) => (
            <div key={i} style={{ background:"white",borderRadius:16,padding:"1.25rem 1rem",textAlign:"center",boxShadow:"0 4px 16px rgba(26,122,74,0.08)",border:"1px solid rgba(26,122,74,0.08)" }}>
              <div style={{ fontSize:"1.5rem",marginBottom:"0.25rem" }}>{s.icon}</div>
              <div style={{ fontWeight:800,fontSize:"1.1rem",color:"#0f3d22" }}>{s.num}</div>
              <div style={{ color:"#6b7280",fontSize:"0.78rem",marginTop:"0.2rem" }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* ── Tabs ── */}
        <div style={{ display:"flex",gap:"0.5rem",marginBottom:"1.5rem",background:"white",borderRadius:50,padding:"0.4rem",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",width:"fit-content" }}>
          {[["orders","📦 Order History"],["profile","👤 My Profile"]].map(([key,label]) => (
            <button key={key} onClick={() => setActiveTab(key)}
              style={{ padding:"0.6rem 1.5rem",borderRadius:50,border:"none",fontWeight:600,cursor:"pointer",fontSize:"0.9rem",transition:"all 0.2s",
                background:activeTab === key ? "linear-gradient(135deg,#1a7a4a,#0f5c35)" : "transparent",
                color:activeTab === key ? "white" : "#6b7280" }}>
              {label}
            </button>
          ))}
        </div>

        {/* ── Content ── */}
        <div style={{ background:"white",borderRadius:20,padding:"1.5rem",boxShadow:"0 4px 16px rgba(26,122,74,0.07)",border:"1px solid rgba(26,122,74,0.08)" }}>
          {activeTab === "orders"  && <OrderHistory orders={orders} loading={loading} onStatusChange={() => fetchOrders(user.id)} />}
          {activeTab === "profile" && <UserProfile  user={user} />}
        </div>

      </div>
    </div>
  );
};

export default Account;
