import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Header from '../components/Layout/Header';
import Footer from '../components/Layout/Footer';

import Home from '../page/Home';
import About from '../page/About';
import Programs from '../page/Programs';
import Membership from '../page/Membership';
import Contact from '../page/Contact';

export default function AppRouter() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-slate-50 text-gray-800 antialiased">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/membership" element={<Membership />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}