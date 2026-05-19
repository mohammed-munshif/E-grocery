import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider }     from "./context/AuthContext";
import { CartProvider }     from "./context/CartContext";
import { ToastProvider }    from "./context/ToastContext";
import { WishlistProvider } from "./context/WishlistContext";
import Header          from "./components/common/Header";
import Footer          from "./components/common/Footer";
import CartDrawer      from "./components/cart/CartDrawer";
import BackToTop       from "./components/common/BackToTop";
import AIChatBot      from "./components/common/AIChatBot";
import Home            from "./pages/Home";
import Products        from "./pages/Products";
import ProductDetail   from "./pages/ProductDetail";
import Cart            from "./pages/Cart";
import Checkout        from "./pages/Checkout";
import Login           from "./pages/Login";
import Register        from "./pages/Register";
import Account         from "./pages/Account";
import OrderConfirmation from "./pages/OrderConfirmation";
import Wishlist from "./pages/Wishlist";
import { ROUTES }      from "./utils/constants";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <ToastProvider>
          <WishlistProvider>
            <Router>
              <div className="app">
                <Header />
                <CartDrawer />
                <BackToTop />
                <AIChatBot />

                <main className="main-content">
                  <Routes>
                    <Route path={ROUTES.HOME}               element={<Home />} />
                    <Route path={ROUTES.PRODUCTS}           element={<Products />} />
                    <Route path={ROUTES.PRODUCT_DETAIL}     element={<ProductDetail />} />
                    <Route path={ROUTES.CART}               element={<Cart />} />
                    <Route path={ROUTES.CHECKOUT}           element={<Checkout />} />
                    <Route path={ROUTES.LOGIN}              element={<Login />} />
                    <Route path={ROUTES.REGISTER}           element={<Register />} />
                    <Route path={ROUTES.ACCOUNT}            element={<Account />} />
                    <Route path={ROUTES.ORDER_CONFIRMATION} element={<OrderConfirmation />} />
                    <Route path="/wishlist" element={<Wishlist />} />
                  </Routes>
                </main>

                <Footer />
              </div>
            </Router>
          </WishlistProvider>
        </ToastProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
