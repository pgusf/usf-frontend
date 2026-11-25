import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import "./styles/home.css";
import "./styles/shop.css";
import Header from "./components/Header";
import Footer from "./components/footer/Footer";
import FloatingDock from "./components/FloatingDock";
import Home from "./pages/Home";
import CategoryList from "./pages/CategoryList";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:slug" element={<CategoryList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        {/* Maintain backwards-compatibility with previous product catalog URLs */}
        <Route path="/product-list" element={<CategoryList />} />
        <Route path="/product-list/:category" element={<CategoryList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <FloatingDock />
    </Router>
  );
}
