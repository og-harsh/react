import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Collections from './pages/Collections';
import CollectionDetail from './pages/CollectionDetail';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import About from './pages/About';
import Journal from './pages/Journal';
import Contact from './pages/Contact';

function NotFound() {
  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-28 text-center space-y-5">
      <p className="editorial-label text-tomato">404 · Page Not Found</p>
      <h1 className="text-display-md text-espresso">
        This page stepped off the <span className="font-italic-editorial font-normal">runway.</span>
      </h1>
      <p className="text-sm text-espresso/70 max-w-md mx-auto">
        Head back to the VELORA® storefront to explore our current Spring–Summer 2027 edit.
      </p>
      <div className="pt-2">
        <Link to="/" className="btn-primary">
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <CartProvider>
        <WishlistProvider>
          <BrowserRouter>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/collections/:slug" element={<CollectionDetail />} />
                <Route path="/product/:slug" element={<ProductDetail />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/about" element={<About />} />
                <Route path="/journal" element={<Journal />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </BrowserRouter>
        </WishlistProvider>
      </CartProvider>
    </StoreProvider>
  );
}
