import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { productService } from "../services/productService";
import { SkeletonGrid } from "../components/common/SkeletonCard";
import ProductCard from "../components/common/ProductCard";

const CATEGORY_ICONS = {
  "Vegetables":          "🥦",
  "Fruits":              "🍎",
  "Dairy & Eggs":        "🥛",
  "Rice & Grains":       "🌾",
  "Beverages":           "🧃",
  "Snacks & Bakery":     "🍞",
  "Spices & Condiments": "🌶️",
  "Cleaning & Household":"🧹",
  "Personal Care":       "🧴",
  "Medicines & Health":  "💊",
};

const SLIDES = [
  {
    bg: "linear-gradient(135deg,#0f3d22 0%,#1a7a4a 60%,#2d9e64 100%)",
    tag: "🌿 Fresh Every Day",
    title: "Farm Fresh\nGroceries\nDelivered",
    desc: "Order fresh vegetables, fruits & more at the best prices in Sri Lanka 🇱🇰",
    btn: { label: "Shop Now →", to: "/products" },
    img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&h=480&fit=crop&auto=format",
  },
  {
    bg: "linear-gradient(135deg,#7c2d12 0%,#c2410c 60%,#ea580c 100%)",
    tag: "🔥 Daily Deals",
    title: "Unbeatable\nPrices on\nFresh Produce",
    desc: "Save up to 35% on selected items every day — only at e Grocery!",
    btn: { label: "View Deals →", to: "/products" },
    img: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=600&h=480&fit=crop&auto=format",
  },
  {
    bg: "linear-gradient(135deg,#1e3a5f 0%,#1d4ed8 60%,#3b82f6 100%)",
    tag: "🚚 Fast Delivery",
    title: "Same-Day\nDelivery\nIsland-Wide",
    desc: "Order before 2 PM and receive your groceries the same day — flat LKR 350 delivery fee.",
    btn: { label: "Order Now →", to: "/products" },
    img: "https://images.unsplash.com/photo-1553546895-531931aa1aa8?w=600&h=480&fit=crop&auto=format",
  },
];

const DAILY_DEALS = [
  { name:"Fresh Tomatoes",  original:200, deal:140, save:30, emoji:"🍅", unit:"1 kg",   category:"Vegetables"   },
  { name:"Bananas",         original:150, deal:99,  save:34, emoji:"🍌", unit:"1 kg",   category:"Fruits"        },
  { name:"Farm Fresh Eggs", original:550, deal:390, save:29, emoji:"🥚", unit:"10 pcs", category:"Dairy & Eggs"  },
  { name:"King Coconut",    original:160, deal:99,  save:38, emoji:"🥥", unit:"1 pc",   category:"Beverages"     },
];

// ── Countdown Hook ─────────────────────────────────────────────────────────
const useCountdown = () => {
  const getLeft = () => {
    const now = new Date(), end = new Date();
    end.setHours(23, 59, 59, 999);
    const d = end - now;
    return { h: Math.floor(d / 3600000), m: Math.floor((d % 3600000) / 60000), s: Math.floor((d % 60000) / 1000) };
  };
  const [t, setT] = useState(getLeft());
  useEffect(() => { const id = setInterval(() => setT(getLeft()), 1000); return () => clearInterval(id); }, []);
  return t;
};
const pad = (n) => String(n).padStart(2, "0");

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading]                   = useState(true);
  const [slide, setSlide]                       = useState(0);
  const timerRef                                = useRef(null);
  const navigate                                = useNavigate();
  const countdown                               = useCountdown();

  // Auto-advance slider
  useEffect(() => {
    timerRef.current = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const goSlide = (i) => { setSlide(i); clearInterval(timerRef.current); timerRef.current = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 5000); };

  useEffect(() => { fetchFeatured(); }, []);

  const fetchFeatured = async () => {
    try {
      const products = await productService.getAllProducts();
      setFeaturedProducts(products.slice(0, 8));
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  const goCategory = (cat) => navigate(`/products?category=${encodeURIComponent(cat)}`);

  const cur = SLIDES[slide];

  return (
    <div className="home-page">

      {/* ══ HERO SLIDER ══════════════════════════════════════════════════════ */}
      <section style={{ background: cur.bg, transition: "background 0.7s ease", position: "relative", overflow: "hidden", minHeight: 520 }}>
        <div className="container" style={{ display: "flex", alignItems: "center", gap: "2rem", padding: "3rem 1.5rem", minHeight: 520 }}>

          {/* Text */}
          <div style={{ flex: 1, color: "white", zIndex: 1 }}>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,0.2)", borderRadius: 50, padding: "0.3rem 1rem", fontSize: "0.9rem", fontWeight: 700, marginBottom: "1rem", backdropFilter: "blur(8px)" }}>
              {cur.tag}
            </div>
            <h1 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 900, lineHeight: 1.15, marginBottom: "1rem", color: "white", whiteSpace: "pre-line" }}>
              {cur.title}
            </h1>
            <p style={{ fontSize: "1.05rem", opacity: 0.88, marginBottom: "2rem", lineHeight: 1.6, maxWidth: 480 }}>{cur.desc}</p>
            <Link to={cur.btn.to}
              style={{ display: "inline-block", background: "white", color: "#0f3d22", borderRadius: 50, padding: "0.9rem 2.25rem", fontWeight: 800, textDecoration: "none", fontSize: "1rem", boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}>
              {cur.btn.label}
            </Link>
          </div>

          {/* Image */}
          <div style={{ flex: 1, display: "flex", justifyContent: "center", zIndex: 1 }}>
            <img src={cur.img} alt="hero"
              style={{ width: "100%", maxWidth: 480, borderRadius: 24, boxShadow: "0 24px 64px rgba(0,0,0,0.3)", objectFit: "cover", height: 360, transition: "opacity 0.5s" }}
              onError={e => e.target.style.display = "none"} />
          </div>
        </div>

        {/* Dots */}
        <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: "0.5rem", zIndex: 2 }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => goSlide(i)}
              style={{ width: i === slide ? 28 : 10, height: 10, borderRadius: 50, border: "none", cursor: "pointer", transition: "all 0.3s",
                background: i === slide ? "white" : "rgba(255,255,255,0.45)" }} />
          ))}
        </div>

        {/* Prev / Next */}
        {[["←", (slide - 1 + SLIDES.length) % SLIDES.length, "left"], ["→", (slide + 1) % SLIDES.length, "right"]].map(([icon, idx, side]) => (
          <button key={side} onClick={() => goSlide(idx)}
            style={{ position: "absolute", top: "50%", [side]: 20, transform: "translateY(-50%)", background: "rgba(255,255,255,0.2)", color: "white", border: "2px solid rgba(255,255,255,0.4)", borderRadius: "50%", width: 44, height: 44, fontSize: "1.2rem", cursor: "pointer", zIndex: 2, backdropFilter: "blur(8px)" }}>
            {icon}
          </button>
        ))}
      </section>

      {/* ══ TRUST BAR ════════════════════════════════════════════════════════ */}
      <section className="trust-bar">
        <div className="container">
          <div className="trust-items">
            <span>🚚 LKR 350 flat delivery fee</span>
            <span>🌿 100% Fresh produce</span>
            <span>⏱️ Same-day delivery</span>
            <span>🔒 Secure checkout</span>
          </div>
        </div>
      </section>

      {/* ══ DAILY DEALS ══════════════════════════════════════════════════════ */}
      <section style={{ background: "linear-gradient(135deg,#0f3d22,#1a7a4a,#2d9e64)", padding: "3rem 0" }}>
        <div className="container">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem", marginBottom: "2rem" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.4rem" }}>
                <span style={{ fontSize: "2rem" }}>🔥</span>
                <h2 style={{ color: "white", fontSize: "2rem", fontWeight: 800, margin: 0 }}>Daily Deals</h2>
                <span style={{ background: "#ff4757", color: "white", borderRadius: 50, padding: "0.2rem 0.75rem", fontSize: "0.8rem", fontWeight: 700 }}>HOT</span>
              </div>
              <p style={{ color: "rgba(255,255,255,0.8)", margin: 0 }}>Exclusive offers — today only!</p>
            </div>
            {/* Countdown */}
            <div style={{ background: "rgba(0,0,0,0.3)", borderRadius: 16, padding: "1rem 1.5rem", textAlign: "center", border: "1px solid rgba(255,255,255,0.2)" }}>
              <div style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.78rem", fontWeight: 600, marginBottom: "0.5rem", letterSpacing: 1 }}>⏳ DEALS END IN</div>
              <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
                {[{v:countdown.h,l:"HRS"},{v:countdown.m,l:"MIN"},{v:countdown.s,l:"SEC"}].map((t, i) => (
                  <React.Fragment key={i}>
                    <div style={{ textAlign: "center" }}>
                      <div style={{ background: "rgba(255,255,255,0.15)", borderRadius: 10, padding: "0.4rem 0.6rem", minWidth: 52 }}>
                        <span style={{ color: "white", fontSize: "1.8rem", fontWeight: 800, fontFamily: "monospace" }}>{pad(t.v)}</span>
                      </div>
                      <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.65rem", marginTop: "0.2rem", fontWeight: 600, letterSpacing: 1 }}>{t.l}</div>
                    </div>
                    {i < 2 && <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "1.5rem", fontWeight: 800, marginBottom: "1rem" }}>:</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "1.25rem" }}>
            {DAILY_DEALS.map((deal, i) => (
              <div key={i} onClick={() => goCategory(deal.category)}
                style={{ background: "white", borderRadius: 16, padding: "1.5rem", cursor: "pointer", position: "relative", boxShadow: "0 8px 32px rgba(0,0,0,0.2)", transition: "transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                <div style={{ position: "absolute", top: 12, right: 12, background: "#ff4757", color: "white", borderRadius: 50, padding: "0.2rem 0.6rem", fontSize: "0.75rem", fontWeight: 800 }}>
                  SAVE {deal.save}%
                </div>
                <div style={{ fontSize: "3.5rem", marginBottom: "0.75rem", textAlign: "center" }}>{deal.emoji}</div>
                <div style={{ fontWeight: 700, fontSize: "1rem", color: "#0f3d22", marginBottom: "0.25rem" }}>{deal.name}</div>
                <div style={{ fontSize: "0.8rem", color: "#6b7280", marginBottom: "0.75rem" }}>{deal.unit}</div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                  <span style={{ fontSize: "1.4rem", fontWeight: 800, color: "#1a7a4a" }}>LKR {deal.deal}</span>
                  <span style={{ fontSize: "0.95rem", color: "#9ca3af", textDecoration: "line-through" }}>LKR {deal.original}</span>
                </div>
                <div style={{ marginTop: "0.75rem", background: "#f0faf4", color: "#1a7a4a", borderRadius: 8, padding: "0.4rem 0.75rem", fontSize: "0.8rem", fontWeight: 600, textAlign: "center" }}>
                  🛒 Shop {deal.category}
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2rem" }}>
            <Link to="/products" style={{ display: "inline-block", background: "white", color: "#0f3d22", borderRadius: 50, padding: "0.9rem 2.5rem", fontWeight: 800, textDecoration: "none", fontSize: "1rem", boxShadow: "0 4px 16px rgba(0,0,0,0.15)" }}>
              🛍️ View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ══ CATEGORIES ═══════════════════════════════════════════════════════ */}
      <section className="categories-section">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="category-list">
            {Object.entries(CATEGORY_ICONS).map(([cat, icon]) => (
              <button key={cat} className="category-item" onClick={() => goCategory(cat)}>
                <span style={{ fontSize: "2rem" }}>{icon}</span>
                <span>{cat}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FEATURED PRODUCTS ════════════════════════════════════════════════ */}
      <section className="featured-products-section">
        <div className="container">
          <div className="section-header">
            <h2>Featured Products</h2>
            <Link to="/products" className="view-all-link">View All →</Link>
          </div>
          {loading
            ? <SkeletonGrid count={8} />
            : <div className="product-grid">{featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}</div>
          }
        </div>
      </section>

      {/* ══ PROMO BANNER ═════════════════════════════════════════════════════ */}
      <section style={{ background: "linear-gradient(135deg,#fff7ed,#fef3c7)", padding: "3rem 0" }}>
        <div className="container">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "2rem" }}>
            <div>
              <div style={{ fontSize: "0.9rem", fontWeight: 700, color: "#d97706", letterSpacing: 2, marginBottom: "0.5rem" }}>LIMITED TIME OFFER</div>
              <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#92400e", marginBottom: "0.5rem" }}>🎁 First Order Special!</h2>
              <p style={{ color: "#78350f", fontSize: "1.05rem", marginBottom: "1.5rem" }}>
                Register today and get <strong>priority delivery</strong> on your first order.<br />
                Fresh groceries at your doorstep in just <strong>2–4 hours!</strong>
              </p>
              <Link to="/register" style={{ background: "#d97706", color: "white", borderRadius: 50, padding: "0.9rem 2rem", fontWeight: 700, textDecoration: "none", fontSize: "1rem" }}>
                Register Now — It's Free!
              </Link>
            </div>
            <div style={{ fontSize: "8rem", filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.1))" }}>🎉</div>
          </div>
        </div>
      </section>

      {/* ══ FEATURES ═════════════════════════════════════════════════════════ */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {[
              { wrap:"linear-gradient(135deg,#e8f5ee,#c6ecd6)", icon:"🚚", title:"Fast Delivery",  desc:"Flat LKR 350 delivery fee. Same-day delivery island-wide." },
              { wrap:"linear-gradient(135deg,#fef3c7,#fde68a)", icon:"🌿", title:"Farm Fresh",     desc:"Sourced directly from local Sri Lankan farms every day." },
              { wrap:"linear-gradient(135deg,#ede9fe,#c4b5fd)", icon:"🔒", title:"Secure Payment", desc:"100% safe checkout. Cash on delivery also available." },
              { wrap:"linear-gradient(135deg,#fce7f3,#f9a8d4)", icon:"📞", title:"24/7 Support",   desc:"Get help whenever you need it. We are always here for you." },
            ].map((f, i) => (
              <div key={i} className="feature-item">
                <div className="feature-icon-wrap" style={{ background: f.wrap }}>
                  <span style={{ fontSize: "2.5rem" }}>{f.icon}</span>
                </div>
                <div className="feature-body">
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
