import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import { CartProvider, useCart } from "./context/CartContext"; // Pastikan useCart diimport
import Header from "./components/Header";
import Categories from "./components/Categories";
import ProductCard from "./components/ProductCard";
import { useEffect, useState } from "react";
import axios from "axios";
import BottomNav from "./components/BottomNav";
import Cart from "./pages/Cart";
import CheckoutForm from "./pages/CheckoutForm";

// Buat komponen pembantu untuk menangani logic validasi
function AppContent() {
  const { isValid } = useCart(); // Sekarang useCart bisa digunakan karena sudah di dalam Provider
  //
  if (isValid === null)
    return (
      <div className="flex items-center justify-center min-w-md h-screen bg-gray-100">
        <div className="text-gray-600 p-4 text-center">
          <i className="fa-solid fa-spinner text-7xl mb-3"></i>
          <p className="text-base">Silahkan tunggu..</p>
        </div>
      </div>
    );
  //
  if (isValid === false)
    return (
      <div className="flex items-center justify-center min-w-md h-screen bg-gray-100">
        <div className="text-gray-600 p-4 text-center">
          <i className="fa-solid fa-qrcode text-7xl mb-3"></i>
          <p className="text-base">Silahkan scan qr-code ulang</p>
          <p className="text-sm">Atau hubungi kasir</p>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-200">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckoutForm />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    // 1. Pasang Provider paling luar
    <CartProvider>
      <Router>
        {/* 2. Panggil konten yang butuh data context di sini */}
        <AppContent />
      </Router>
    </CartProvider>
  );
}

export default App;
