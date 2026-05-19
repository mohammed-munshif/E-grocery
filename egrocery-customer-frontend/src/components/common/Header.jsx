import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthContext } from "../../context/AuthContext";
import { useCartContext } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import SearchBar from "./SearchBar";

const Header = () => {
  const { user, logout }       = useAuthContext();
  const { itemCount, toggleCart } = useCartContext();
  const { wishlist }           = useWishlist();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">

        <Link to="/" className="logo">
          <h1>e Grocery</h1>
        </Link>

        <SearchBar />

        <nav className="header-nav">
          <Link to="/products" className="nav-link">Products</Link>

          {user ? (
            <>
              {/* Wishlist icon with count */}
              <Link to="/wishlist" title="My Wishlist"
                style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
                  background: wishlist.length > 0 ? "#fee2e2" : "#f9fafb",
                  border: "2px solid #fca5a5", borderRadius: "50%", width: 40, height: 40, textDecoration: "none", fontSize: "1.2rem" }}>
                ❤️
                {wishlist.length > 0 && (
                  <span style={{ position: "absolute", top: -6, right: -6, background: "#ef4444", color: "white",
                    borderRadius: "50%", width: 18, height: 18, fontSize: "0.65rem", fontWeight: 800,
                    display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* My Orders */}
              <Link to="/account"
                style={{ display: "flex", alignItems: "center", gap: "0.4rem", background: "#f0faf4",
                  color: "#1a7a4a", border: "2px solid #1a7a4a", borderRadius: 50,
                  padding: "0.4rem 1rem", fontWeight: 700, textDecoration: "none", fontSize: "0.88rem", whiteSpace: "nowrap" }}>
                📦 My Orders
              </Link>

              {/* User Dropdown */}
              <div className="user-menu">
                <button className="user-menu-trigger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                  Hi, {user.firstName}
                </button>
                {isMenuOpen && (
                  <div className="user-dropdown">
                    <Link to="/account"   onClick={() => setIsMenuOpen(false)}>👤 My Account</Link>
                    <Link to="/account"   onClick={() => setIsMenuOpen(false)}>📦 Order History</Link>
                    <Link to="/wishlist"  onClick={() => setIsMenuOpen(false)}>❤️ Wishlist ({wishlist.length})</Link>
                    <button onClick={handleLogout}>🚪 Logout</button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="auth-links">
              <Link to="/login"    className="nav-link">Login</Link>
              <Link to="/register" className="nav-link">Register</Link>
            </div>
          )}

          {/* Cart button */}
          <button className="cart-button" onClick={toggleCart}>
            <span className="cart-icon">🛒</span>
            {itemCount > 0 && <span className="cart-count">{itemCount}</span>}
          </button>
        </nav>

        <button className="mobile-menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>☰</button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="mobile-menu">
          <Link to="/products" onClick={() => setIsMenuOpen(false)}>Products</Link>
          {user ? (
            <>
              <Link to="/account"  onClick={() => setIsMenuOpen(false)}>📦 My Orders</Link>
              <Link to="/wishlist" onClick={() => setIsMenuOpen(false)}>❤️ Wishlist ({wishlist.length})</Link>
              <Link to="/account"  onClick={() => setIsMenuOpen(false)}>👤 My Account</Link>
              <button onClick={handleLogout}>🚪 Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    onClick={() => setIsMenuOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setIsMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
};

export default Header;
