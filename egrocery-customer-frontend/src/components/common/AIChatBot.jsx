import React, { useState, useRef, useEffect } from "react";

// ── Comprehensive Knowledge Base ──────────────────────────────────────────────
const KB = [
  // Delivery
  { p:["delivery fee","delivery cost","how much delivery","shipping cost","postage","delivery charge","how much is delivery","cost of delivery","shipping fee"],
    r:"🚚 We charge a **flat delivery fee of LKR 350** on all orders. No minimum order required! Same-day delivery is available for orders placed before **10 AM**." },
  { p:["free delivery","free shipping","no delivery fee"],
    r:"We currently have a **flat LKR 350 delivery fee** on all orders. Keep an eye on our **Daily Deals** section on the home page for special promotions! 🎉" },
  { p:["how long","delivery time","when arrive","when will","how fast","same day","same-day","delivery days","when delivered","eta"],
    r:"⏱️ We offer **same-day delivery** for orders placed before **10 AM**. All other orders are delivered within **2–4 hours** after placing your order!" },
  { p:["delivery area","deliver to","island wide","colombo","galle","kandy","jaffna","sri lanka delivery","where deliver"],
    r:"🇱🇰 We deliver **island-wide across Sri Lanka**! Whether you are in Colombo, Kandy, Galle, or anywhere else — we will get your groceries to you." },

  // Payment
  { p:["payment method","how to pay","payment","pay","accept","card payment","cash","cod","cash on delivery","visa","mastercard","debit","credit","online payment"],
    r:"💳 We accept **two payment methods**:\n\n• **Cash on Delivery** — pay when your order arrives at your door\n• **Card Payment** — Visa, Mastercard, any debit or credit card\n\nBoth are 100% safe and secure!" },

  // Orders — Tracking
  { p:["track","tracking","order status","where is my order","check order","where order","order progress","my order","find order"],
    r:"📍 To track your order:\n\n1. Click **📦 My Orders** in the top header\n2. Find your order and click **View Receipt & Details**\n3. You will see a live tracking bar!\n\nOrder stages: **Pending → Processing → Shipped → Delivered** 🏠" },
  { p:["order history","previous order","past order","my orders","old orders","order list","purchase history"],
    r:"📦 To view your order history:\n\n1. **Login** to your account\n2. Click **📦 My Orders** in the header\n3. All previous orders are listed with full details and receipts!\n\nYour history is saved permanently — even after you log out. 😊" },

  // Orders — Cancel
  { p:["cancel","cancellation","cancel order","undo order","stop order"],
    r:"❌ You can cancel a **PENDING** order easily:\n\n1. Go to **📦 My Orders**\n2. Find your order\n3. Click the **Cancel Order** button\n\nNote: Once the order moves to **Processing**, it cannot be cancelled." },

  // Orders — Return / Refund
  { p:["return","refund","exchange","money back","wrong item","damaged","broken","incorrect item"],
    r:"↩️ We offer a **full refund** for damaged or incorrect items! Please contact us within **24 hours** of delivery:\n\n📞 **+94 37 222 1234**\n📧 **egrocery@nibm.lk**\n\nWe will resolve it immediately! 💚" },

  // Products — General
  { p:["what do you sell","what you have","product","items","groceries","what products","sell","stock","range","available products"],
    r:"🛒 We sell **35+ fresh Sri Lankan grocery products** across 10 categories:\n\n🥦 Vegetables • 🍎 Fruits • 🥛 Dairy & Eggs\n🌾 Rice & Grains • 🧃 Beverages • 🍞 Snacks\n🌶️ Spices • 🧹 Household • 🧴 Personal Care • 💊 Health\n\nBrowse everything on the **Products page**!" },
  { p:["vegetable","veggie","carrot","tomato","broccoli","beans","onion","garlic","pumpkin","leek","eggplant","spinach","capsicum","bitter gourd"],
    r:"🥦 We stock fresh **Sri Lankan vegetables** including:\n\nTomatoes, Carrots, Broccoli, Green Beans, Eggplant (Wambatu), Leeks, Pumpkin, Red Onion, Garlic, Capsicum, Bitter Gourd, and Spinach!\n\nAll sourced daily from local farms. 🌿" },
  { p:["fruit","mango","banana","papaya","pineapple","apple","strawberry","avocado","rambutan","watermelon","pomegranate","grape","kesel","amba"],
    r:"🍎 We stock amazing **tropical Sri Lankan fruits**:\n\nBananas (Ambul Kesel), Mangoes (Rata Amba), Papaya, Pineapple, Avocado, Strawberries, Rambutan, Watermelon, Pomegranate, and Grapes!\n\nAll fresh and seasonal! 🌴" },
  { p:["dairy","egg","milk","curd","butter","cheese","cream","anchor","yogurt","buffalo"],
    r:"🥛 Our **Dairy & Eggs** selection includes:\n\nFresh Milk (Anchor), Farm Fresh Eggs, Buffalo Curd, and more!\n\nAll products are fresh and sourced from trusted local suppliers. 😊" },
  { p:["rice","grain","samba","raw rice","basmati","flour","bread","roti"],
    r:"🌾 We carry **Rice & Grains** including:\n\nSamba Rice, Red Raw Rice, and other Sri Lankan rice varieties!\n\nCheck the **Products page** for current stock and prices." },
  { p:["spice","cinnamon","turmeric","pepper","curry","chilli","condiment","sauce"],
    r:"🌶️ Our **Spices & Condiments** include Ceylon Cinnamon, Turmeric Powder, and more authentic Sri Lankan spices!\n\nSri Lanka is famous for the world's finest cinnamon — and we stock it! 😊" },
  { p:["beverages","drink","juice","water","coconut","king coconut","thambili","soft drink"],
    r:"🧃 Our **Beverages** include King Coconut (Thambili), Fresh Orange Juice, and more!\n\nKing Coconut is a natural electrolyte drink — perfect for Sri Lankan weather! 🥥" },

  // Price
  { p:["price","cost","how much","lkr","rupee","expensive","cheap","affordable","value"],
    r:"💰 Our prices are very competitive! Some examples:\n\n🍅 Tomatoes — LKR 180 / kg\n🍌 Bananas — LKR 120 / kg\n🥚 Eggs — LKR 480 for 10 pcs\n🥥 King Coconut — LKR 120\n🌿 Ceylon Cinnamon — LKR 290\n\nVisit the **Products page** for all current prices!" },

  // Stock
  { p:["out of stock","in stock","available","stock level","not available","quantity"],
    r:"📦 Stock availability is shown **live** on each product card!\n\nIf a product shows **Out of Stock**, it is temporarily unavailable. We restock daily — check back soon! 🌿" },

  // Category
  { p:["categor","category","type","section","department","browse","filter"],
    r:"🛍️ We have **10 product categories** you can browse:\n\n🥦 Vegetables  🍎 Fruits  🥛 Dairy & Eggs\n🌾 Rice & Grains  🧃 Beverages  🍞 Snacks & Bakery\n🌶️ Spices & Condiments  🧹 Household\n🧴 Personal Care  💊 Medicines & Health\n\nClick any category on the **Home page** to filter instantly!" },

  // Deals
  { p:["deal","offer","discount","promo","sale","promotion","daily deal","special offer","coupon","voucher"],
    r:"🔥 Check our **Daily Deals** section on the **Home page**!\n\nWe offer special discounts on selected products every day — with a live **countdown timer** showing when deals expire. Savings up to **40% OFF**! 🎉" },

  // Account — Register
  { p:["register","sign up","create account","new account","join","membership"],
    r:"👤 Registering is **free and takes less than a minute**!\n\n1. Click **Register** in the top menu\n2. Enter your name, email, and password\n3. Done! ✅\n\nRegistered customers can view their full order history even after logging out." },

  // Account — Login
  { p:["login","sign in","log in","cant login","cannot login","forgot password","reset password","password"],
    r:"🔐 Click **Login** in the top menu and enter your email and password.\n\nIf you forgot your password please contact us:\n📧 **egrocery@nibm.lk**\n📞 **+94 37 222 1234**\n\nWe will help you reset it quickly! 😊" },

  // Wishlist
  { p:["wishlist","favourite","favorite","save product","heart","saved","save for later","like"],
    r:"❤️ You can save favourite products by clicking the **heart icon** on any product card!\n\nTo view your wishlist:\n• Click the **❤️ heart icon** in the top header (shows count badge)\n• Or go to **My Account → Wishlist**\n\nAvailable after login! 😊" },

  // How to Order
  { p:["how to order","place order","checkout","buy","purchase","how buy","ordering process","how do i order","steps to order"],
    r:"🛒 Ordering is super simple!\n\n1. Browse products and click **Add to Cart**\n2. Click the 🛒 cart icon to review\n3. Click **Proceed to Checkout**\n4. **Login** if not already logged in\n5. Enter your shipping address\n6. Choose your payment method\n7. Confirm — you will get an order confirmation! ✅" },

  // Cart
  { p:["cart","shopping cart","add to cart","basket","remove from cart","clear cart","empty cart"],
    r:"🛒 To manage your cart:\n\n• Click the **🛒 cart icon** in the top header\n• **Add products** from the Products page\n• **Increase or decrease quantity** directly in the cart\n• **Remove items** with the delete button\n• **Clear all** with the Clear Cart button\n\nYour cart saves automatically!" },

  // Location
  { p:["address","location","where","find you","where are you","kuliyapitiya","store location","physical store","office"],
    r:"📍 We are based at:\n\n**No. 45, Kurunegala Road**\n**Kuliyapitiya, Sri Lanka**\n\nWe are an **online grocery store** — just order from our website and we deliver to you! 🚚🇱🇰" },

  // Contact
  { p:["contact","phone","call","email","reach","support","help","customer service","customer care","assistance","helpline"],
    r:"📞 You can reach our team at:\n\n• **Phone:** +94 37 222 1234\n• **Email:** egrocery@nibm.lk\n• **Hours:** Every day, 8 AM – 8 PM\n\nWe are always happy to help! 😊" },

  // Hours
  { p:["hours","open","close","time","working hours","when open","business hours","when close","operating"],
    r:"🕐 e Grocery is open **7 days a week**, from **8 AM to 8 PM**!\n\nYou can browse and place orders **anytime**, but delivery operates between 8 AM and 8 PM." },

  // About
  { p:["about","who are you","what is egrocery","about egrocery","tell me about","company","business","who","what are you"],
    r:"🌿 **e Grocery** is an online grocery store based in **Kuliyapitiya, Sri Lanka**!\n\nWe bring **fresh, farm-sourced Sri Lankan groceries** directly to your doorstep — with a flat LKR 350 delivery fee and same-day delivery available.\n\nOpen 7 days a week, 8 AM to 8 PM. 🇱🇰" },

  // Organic / Quality
  { p:["organic","fresh","local","farm","quality","natural","pure","clean"],
    r:"🌿 All our products are sourced from **local Sri Lankan farms**!\n\nWe guarantee freshness and quality. If you are not satisfied with any product, we offer a **full refund within 24 hours** of delivery. 💚" },

  // Greetings
  { p:["hello","hi","hey","good morning","good afternoon","good evening","howdy","greetings","hola","what's up","sup"],
    r:"Hi there! 👋 Welcome to **e Grocery**! I'm GreenBot, your friendly assistant.\n\nHow can I help you today? Ask me about **products, delivery, orders, payment**, or anything else! 🌿" },

  // Thanks
  { p:["thank","thanks","thank you","appreciated","helpful","great","awesome","perfect","nice"],
    r:"You're very welcome! 😊 Happy to help anytime!\n\nIs there anything else I can assist you with? 🌿" },

  // Bye
  { p:["bye","goodbye","see you","later","ciao","ok thanks","okay thanks","have a good","take care"],
    r:"Goodbye! 👋 Thank you for shopping with **e Grocery**!\n\nHave a wonderful day and enjoy your fresh groceries! 🌿🛒" },

  // Bot identity
  { p:["who are you","what are you","are you ai","are you a bot","are you robot","are you human","greenbot","bot"],
    r:"🤖 I'm **GreenBot** — the AI assistant for **e Grocery**!\n\nI'm here to help you with any questions about products, orders, delivery, payment, and more. Ask me anything! 🌿" },

  // Newsletter
  { p:["newsletter","subscribe","email updates","notifications","updates","notify me"],
    r:"📧 You can subscribe to our newsletter at the **bottom of the Home page**!\n\nEnter your email in the **'Get Weekly Deals'** section to receive exclusive offers and fresh deals every week. 🎉" },
];

const FALLBACK = [
  "I am not sure about that specific question 🤔 but I am great at answering questions about:\n\n• **Delivery** — fees, timing, areas\n• **Orders** — tracking, cancellation, history\n• **Products** — categories, prices, availability\n• **Payment** — methods accepted\n• **Contact** — phone, email, hours\n\nWhat would you like to know?",
  "That is a great question! For the most accurate answer, please contact our team:\n\n📞 **+94 37 222 1234**\n📧 **egrocery@nibm.lk**\n🕐 **8 AM – 8 PM daily**\n\nOr try asking me about delivery, products, orders, or payment! 😊",
  "I want to make sure I give you the right answer! 😊 Could you ask about:\n\n• Delivery fees or timing\n• How to track your order\n• Products we sell\n• Payment methods\n• Our location or contact details",
];

const getReply = (input) => {
  const q = input.toLowerCase().trim();
  for (const item of KB) {
    if (item.p.some(p => q.includes(p))) return item.r;
  }
  return FALLBACK[Math.floor(Math.random() * FALLBACK.length)];
};

const QUICK = [
  "How much is delivery? 🚚",
  "How to track my order? 📍",
  "What payment methods? 💳",
  "Can I cancel my order? ❌",
  "Where are you located? 📍",
];

const Dots = () => (
  <div style={{ display:"flex",gap:5,padding:"10px 14px",alignItems:"center" }}>
    {[0,1,2].map(i => (
      <div key={i} style={{ width:8,height:8,borderRadius:"50%",background:"#1a7a4a",
        animation:"gbBounce 1.2s infinite",animationDelay:`${i*0.2}s` }} />
    ))}
  </div>
);

const AIChatBot = () => {
  const [open,     setOpen]     = useState(false);
  const [messages, setMessages] = useState([
    { role:"bot", text:"Hi! 👋 I'm **GreenBot**, your e Grocery assistant!\n\nAsk me anything about products, delivery, orders, or payment! 🌿" }
  ]);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [unread,   setUnread]   = useState(true);
  const endRef   = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, loading]);
  useEffect(() => {
    if (open) { setUnread(false); setTimeout(() => inputRef.current?.focus(), 300); }
  }, [open]);

  const send = (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput("");
    setMessages(p => [...p, { role:"user", text:q }]);
    setLoading(true);
    setTimeout(() => {
      setMessages(p => [...p, { role:"bot", text:getReply(q) }]);
      setLoading(false);
    }, 700 + Math.random() * 500);
  };

  const fmt = (text) =>
    text.split(/\*\*(.*?)\*\*/g).map((part, i) =>
      i % 2 === 1
        ? <strong key={i}>{part}</strong>
        : part.split("\n").map((line, j, arr) => (
            <React.Fragment key={`${i}-${j}`}>{line}{j < arr.length-1 && <br />}</React.Fragment>
          ))
    );

  return (
    <>
      <style>{`
        @keyframes gbBounce  { 0%,60%,100%{transform:translateY(0);opacity:.5} 30%{transform:translateY(-6px);opacity:1} }
        @keyframes gbSlide   { from{opacity:0;transform:translateY(20px) scale(.95)} to{opacity:1;transform:translateY(0) scale(1)} }
        @keyframes gbPulse   { 0%,100%{box-shadow:0 8px 32px rgba(26,122,74,.45)} 50%{box-shadow:0 8px 40px rgba(26,122,74,.7)} }
        .gb-quick:hover { background:#1a7a4a !important; color:white !important; border-color:#1a7a4a !important; }
        .gb-send:hover:not(:disabled) { background:#0f5c35 !important; transform:scale(1.05); }
        .gb-fab:hover { transform:scale(1.08) !important; }
      `}</style>

      {/* Floating Button */}
      <button className="gb-fab" onClick={() => setOpen(!open)}
        title="Chat with GreenBot"
        style={{ position:"fixed",bottom:28,right:28,zIndex:10000,
          width:62,height:62,borderRadius:"50%",border:"none",
          background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",
          color:"white",fontSize:"1.6rem",cursor:"pointer",
          display:"flex",alignItems:"center",justifyContent:"center",
          animation:"gbPulse 2.5s ease infinite",
          transition:"transform 0.2s ease",
          boxShadow:"0 8px 32px rgba(26,122,74,0.45)" }}>
        {open ? "✕" : "🤖"}
        {unread && !open && (
          <span style={{ position:"absolute",top:-4,right:-4,width:18,height:18,
            borderRadius:"50%",background:"#ff4757",border:"2px solid white",
            fontSize:"0.65rem",fontWeight:800,color:"white",
            display:"flex",alignItems:"center",justifyContent:"center" }}>1</span>
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div style={{ position:"fixed",bottom:102,right:28,zIndex:9999,
          width:370,maxWidth:"calc(100vw - 40px)",background:"white",
          borderRadius:20,overflow:"hidden",
          boxShadow:"0 24px 64px rgba(0,0,0,0.18),0 4px 16px rgba(26,122,74,0.15)",
          border:"1px solid rgba(26,122,74,0.15)",
          animation:"gbSlide 0.3s ease",
          display:"flex",flexDirection:"column",maxHeight:"72vh" }}>

          {/* Header */}
          <div style={{ background:"linear-gradient(135deg,#0f3d22,#1a7a4a)",padding:"1rem 1.25rem",display:"flex",alignItems:"center",gap:"0.75rem" }}>
            <div style={{ width:44,height:44,borderRadius:"50%",background:"rgba(255,255,255,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"1.4rem",border:"2px solid rgba(255,255,255,0.3)",flexShrink:0 }}>🤖</div>
            <div style={{ flex:1 }}>
              <div style={{ color:"white",fontWeight:800,fontSize:"1rem" }}>GreenBot</div>
              <div style={{ color:"rgba(255,255,255,0.75)",fontSize:"0.78rem",display:"flex",alignItems:"center",gap:"0.4rem" }}>
                <span style={{ width:7,height:7,borderRadius:"50%",background:"#4ade80",display:"inline-block" }} />
                e Grocery AI Assistant · Always Online
              </div>
            </div>
            <button onClick={() => setOpen(false)}
              style={{ background:"rgba(255,255,255,0.15)",border:"none",color:"white",borderRadius:"50%",width:30,height:30,cursor:"pointer",fontSize:"1rem",display:"flex",alignItems:"center",justifyContent:"center" }}>✕</button>
          </div>

          {/* Messages */}
          <div style={{ flex:1,overflowY:"auto",padding:"1rem",display:"flex",flexDirection:"column",gap:"0.75rem",background:"#f9fafb" }}>
            {messages.map((msg, i) => (
              <div key={i} style={{ display:"flex",justifyContent:msg.role==="user"?"flex-end":"flex-start",gap:"0.5rem",alignItems:"flex-end" }}>
                {msg.role==="bot" && (
                  <div style={{ width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.85rem",flexShrink:0 }}>🤖</div>
                )}
                <div style={{ maxWidth:"78%",padding:"0.65rem 1rem",fontSize:"0.88rem",lineHeight:1.6,
                  ...(msg.role==="user"
                    ? { background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",color:"white",borderRadius:"18px 18px 4px 18px" }
                    : { background:"white",color:"#1a1a2e",borderRadius:"18px 18px 18px 4px",border:"1px solid #e5e7eb",boxShadow:"0 1px 4px rgba(0,0,0,0.05)" })
                }}>
                  {fmt(msg.text)}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display:"flex",alignItems:"flex-end",gap:"0.5rem" }}>
                <div style={{ width:28,height:28,borderRadius:"50%",background:"linear-gradient(135deg,#1a7a4a,#0f5c35)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"0.85rem" }}>🤖</div>
                <div style={{ background:"white",border:"1px solid #e5e7eb",borderRadius:"18px 18px 18px 4px",boxShadow:"0 1px 4px rgba(0,0,0,0.05)" }}>
                  <Dots />
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Quick Questions */}
          {messages.length <= 1 && !loading && (
            <div style={{ padding:"0.75rem 1rem",background:"#f9fafb",borderTop:"1px solid #f0f0f0" }}>
              <div style={{ fontSize:"0.72rem",color:"#9ca3af",fontWeight:700,letterSpacing:1,marginBottom:"0.5rem" }}>QUICK QUESTIONS</div>
              <div style={{ display:"flex",flexWrap:"wrap",gap:"0.4rem" }}>
                {QUICK.map((q, i) => (
                  <button key={i} className="gb-quick" onClick={() => send(q)}
                    style={{ background:"#f0faf4",color:"#1a7a4a",border:"1.5px solid #bbf7d0",borderRadius:50,
                      padding:"0.35rem 0.8rem",fontSize:"0.78rem",fontWeight:600,cursor:"pointer",transition:"all 0.2s" }}>
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div style={{ padding:"0.75rem 1rem",borderTop:"1px solid #e5e7eb",display:"flex",gap:"0.5rem",alignItems:"flex-end",background:"white" }}>
            <textarea ref={inputRef} value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key==="Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              placeholder="Ask me anything about e Grocery..."
              rows={1}
              style={{ flex:1,border:"2px solid #e5e7eb",borderRadius:12,padding:"0.6rem 0.9rem",
                fontSize:"0.88rem",outline:"none",resize:"none",fontFamily:"inherit",
                lineHeight:1.5,maxHeight:80,overflowY:"auto",transition:"border 0.2s" }}
              onFocus={e => e.target.style.borderColor="#1a7a4a"}
              onBlur={e => e.target.style.borderColor="#e5e7eb"} />
            <button className="gb-send" onClick={() => send()} disabled={!input.trim() || loading}
              style={{ width:40,height:40,borderRadius:"50%",border:"none",
                background:input.trim()&&!loading ? "linear-gradient(135deg,#1a7a4a,#0f5c35)" : "#e5e7eb",
                color:input.trim()&&!loading ? "white" : "#9ca3af",
                cursor:input.trim()&&!loading ? "pointer" : "not-allowed",
                display:"flex",alignItems:"center",justifyContent:"center",
                fontSize:"1.1rem",flexShrink:0,transition:"all 0.2s" }}>
              ➤
            </button>
          </div>

          <div style={{ textAlign:"center",padding:"0.4rem",background:"white",borderTop:"1px solid #f3f4f6",fontSize:"0.7rem",color:"#9ca3af" }}>
            🤖 GreenBot · e Grocery Smart Assistant
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatBot;
