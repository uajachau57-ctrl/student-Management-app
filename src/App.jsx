import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './App.css'
import Navbar from './Page/Navbar';
import Home from './Page/Home';
import Features from './Page/Features';
import AboutUs from './Page/AboutUs';
import WhyUs from './Page/WhyUs';
import Contact from './Page/Contact';
import Login from './Page/Login';
import Layout from './components/Layout';
import Register from './Page/Register';

function AppContent() {
  const location = useLocation();
  const showNavbar = !location.pathname.startsWith('/layout');

  return (
    <>
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col">
        {showNavbar && <Navbar />}
        <main className={`${showNavbar ? 'pt-20' : 'pt-0'}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/features" element={<Features />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/whyus" element={<WhyUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route path="/layout/*" element={<Layout />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
