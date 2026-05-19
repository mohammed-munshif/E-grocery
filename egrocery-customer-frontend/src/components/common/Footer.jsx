import React, { useState } from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const [email, setEmail]     = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer style={{ background: "#0f3d22", color: "white", marginTop: "3rem" }}>

      {/* ── Newsletter Banner ── */}
      <div style={{ background: "linear-gradient(135deg,#1a7a4a,#2d9e64)", padding: "2.5rem 1rem" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
          <div>
            <h3 style={{ fontSize: "1.4rem", fontWeight: 800, marginBottom: "0.35rem" }}>🌿 Get Weekly Deals in Your Inbox</h3>
            <p style={{ opacity: 0.85, fontSize: "0.95rem" }}>Subscribe and never miss our best offers, seasonal deals and fresh arrivals.</p>
          </div>
          <form onSubmit={handleSubscribe} style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            {subscribed ? (
              <div style={{ background: "rgba(255,255,255,0.2)", borderRadius: 50, padding: "0.75rem 1.5rem", fontWeight: 700 }}>
                ✅ Subscribed! Thank you 🎉
              </div>
            ) : (
              <>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={{ padding: "0.75rem 1.25rem", borderRadius: 50, border: "none", fontSize: "0.95rem", minWidth: 240, outline: "none" }}
                />
                <button type="submit"
                  style={{ padding: "0.75rem 1.5rem", background: "#0f3d22", color: "white", borderRadius: 50, border: "none", fontWeight: 700, cursor: "pointer", fontSize: "0.95rem", whiteSpace: "nowrap" }}>
                  Subscribe →
                </button>
              </>
            )}
          </form>
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "3rem 1.5rem 2rem", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "2rem" }}>

        {/* Brand */}
        <div>
          <h2 style={{ fontSize: "1.6rem", fontWeight: 800, marginBottom: "0.75rem" }}>🌿 e Grocery</h2>
          <p style={{ opacity: 0.75, lineHeight: 1.7, fontSize: "0.9rem", marginBottom: "1rem" }}>
            Sri Lanka's freshest online grocery store. Farm fresh produce delivered to your doorstep every day.
          </p>
          <div style={{ display: "flex", gap: "0.75rem" }}>
            {[
              { icon: "📘", label: "Facebook",  href: "#facebook"  },
              { icon: "📸", label: "Instagram", href: "#instagram" },
              { icon: "🐦", label: "Twitter",   href: "#twitter"   },
              { icon: "▶️",  label: "YouTube",   href: "#youtube"   },
            ].map(s => (
              <a key={s.label} href={s.href} title={s.label}
                style={{ width: 38, height: 38, background: "rgba(255,255,255,0.1)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", textDecoration: "none", transition: "background 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.25)"}
                onMouseLeave={e => e.currentTarget.style.background = "rgba(255,255,255,0.1)"}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Shop */}
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: "1rem", fontSize: "1rem", letterSpacing: "0.5px" }}>Shop</h4>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {[
              { label: "All Products",    to: "/products"                             },
              { label: "Vegetables",      to: "/products?category=Vegetables"         },
              { label: "Fruits",          to: "/products?category=Fruits"             },
              { label: "Dairy & Eggs",    to: "/products?category=Dairy%20%26%20Eggs"},
              { label: "Daily Deals 🔥",  to: "/products"                             },
            ].map(l => (
              <li key={l.label}>
                <Link to={l.to} style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "white"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Account */}
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: "1rem", fontSize: "1rem", letterSpacing: "0.5px" }}>My Account</h4>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {[
              { label: "Login",         to: "/login"    },
              { label: "Register",      to: "/register" },
              { label: "My Orders",     to: "/account"  },
              { label: "My Profile",    to: "/account"  },
              { label: "Shopping Cart", to: "/cart"     },
            ].map(l => (
              <li key={l.label}>
                <Link to={l.to} style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "white"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Help */}
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: "1rem", fontSize: "1rem", letterSpacing: "0.5px" }}>Help & Info</h4>
          <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            {[
              "About Us", "Contact Us", "FAQ", "Delivery Info", "Returns Policy", "Privacy Policy", "Terms of Service",
            ].map(l => (
              <li key={l}>
                <a href="#help" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none", fontSize: "0.9rem", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "white"}
                  onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}>
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontWeight: 700, marginBottom: "1rem", fontSize: "1rem", letterSpacing: "0.5px" }}>Contact Us</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {[
              { icon: "📍", text: "No. 45, Kurunegala Road,\nKuliyapitiya, Sri Lanka" },
              { icon: "📞", text: "+94 11 234 5678" },
              { icon: "✉️", text: "support@egrocery.lk" },
              { icon: "⏰", text: "Mon–Sun: 7 AM – 10 PM" },
            ].map((c, i) => (
              <div key={i} style={{ display: "flex", gap: "0.6rem", fontSize: "0.88rem", color: "rgba(255,255,255,0.75)" }}>
                <span style={{ flexShrink: 0 }}>{c.icon}</span>
                <span style={{ whiteSpace: "pre-line" }}>{c.text}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── Bottom Bar ── */}
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", padding: "1.25rem 1.5rem" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <p style={{ opacity: 0.65, fontSize: "0.85rem", margin: 0 }}>
            © {new Date().getFullYear()} e Grocery Sri Lanka. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1rem", fontSize: "0.85rem" }}>
            {["Privacy Policy", "Terms", "Cookie Policy"].map(t => (
              <a key={t} href="#policy" style={{ color: "rgba(255,255,255,0.55)", textDecoration: "none" }}
                onMouseEnter={e => e.currentTarget.style.color = "white"}
                onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.55)"}>
                {t}
              </a>
            ))}
          </div>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center", fontSize: "0.85rem", opacity: 0.65 }}>
            <span>💳 Accepted:</span>
            <span style={{ background: "rgba(255,255,255,0.1)", borderRadius: 6, padding: "0.15rem 0.5rem" }}>Visa</span>
            <span style={{ background: "rgba(255,255,255,0.1)", borderRadius: 6, padding: "0.15rem 0.5rem" }}>Mastercard</span>
            <span style={{ background: "rgba(255,255,255,0.1)", borderRadius: 6, padding: "0.15rem 0.5rem" }}>COD</span>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;
