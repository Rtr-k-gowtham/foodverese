import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import About from './pages/About';
import ManufacturingQuality from './pages/ManufacturingQuality';
import IndustrySolutions from './pages/IndustrySolutions';
import SolutionDetail from './pages/SolutionDetail';
import PrivateLabel from './pages/PrivateLabel';
import Contact from './pages/Contact';
import ArticleDetail from './pages/ArticleDetail';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

/**
 * Root application router connecting all seven corporate pages.
 */
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/manufacturing-quality" element={<ManufacturingQuality />} />
        <Route path="/industry-solutions" element={<IndustrySolutions />} />
        <Route path="/industry-solutions/:solutionId" element={<SolutionDetail />} />
        <Route path="/private-label" element={<PrivateLabel />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/articles/:articleId" element={<ArticleDetail />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
