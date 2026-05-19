import React, { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();
export const useToast = () => useContext(ToastContext);

const ICONS = { success:"✅", error:"❌", info:"ℹ️", warning:"⚠️" };
const COLORS = {
  success:{ bg:"#dcfce7", color:"#166534", border:"#86efac" },
  error:  { bg:"#fee2e2", color:"#991b1b", border:"#fca5a5" },
  info:   { bg:"#dbeafe", color:"#1e40af", border:"#93c5fd" },
  warning:{ bg:"#fff7ed", color:"#92400e", border:"#fcd34d" },
};

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback((message, type = "success", duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
  }, []);

  const removeToast = (id) => setToasts(prev => prev.filter(t => t.id !== id));

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{ position:"fixed",top:20,right:20,zIndex:9999,display:"flex",flexDirection:"column",gap:"0.5rem",maxWidth:360 }}>
        {toasts.map(toast => {
          const c = COLORS[toast.type] || COLORS.success;
          return (
            <div key={toast.id} style={{ background:c.bg,color:c.color,border:`2px solid ${c.border}`,borderRadius:12,padding:"0.9rem 1.25rem",
              display:"flex",alignItems:"center",gap:"0.75rem",boxShadow:"0 8px 24px rgba(0,0,0,0.12)",
              animation:"slideIn 0.3s ease",fontWeight:600,fontSize:"0.95rem" }}>
              <span style={{ fontSize:"1.2rem" }}>{ICONS[toast.type]}</span>
              <span style={{ flex:1 }}>{toast.message}</span>
              <button onClick={() => removeToast(toast.id)} style={{ background:"none",border:"none",color:c.color,cursor:"pointer",fontSize:"1.1rem",fontWeight:700 }}>×</button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
};
