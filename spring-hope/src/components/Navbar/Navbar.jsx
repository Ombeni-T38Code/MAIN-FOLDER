import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.scss';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  // Track open dropdown flags for mobile layout rendering
  const [activeMobileDrop, setActiveMobileDrop] = useState(null);

  const toggleMobileDrop = (menu) => {
    setActiveMobileDrop(activeMobileDrop === menu ? null : menu);
  };

  return (
    <div className="app-header-container">
      <header className="app-header">
        
        {/* Brand Logo Banner */}
        <Link to="/" className="logo-block">
          <svg className="brand-logo-svg" viewBox="0 0 100 100" fill="none">
            <path d="M15,65 C5,40 25,15 55,12 C75,10 90,25 82,50 C75,72 40,88 15,65 Z" stroke="#136428" strokeWidth="4.5" strokeLinecap="round" fill="none"/>
            <circle cx="55" cy="12" r="3" fill="#4ade80" />
            <circle cx="82" cy="50" r="3" fill="#4ade80" />
            <text x="46" y="56" fontFamily="Georgia, serif" fontSize="24" fontWeight="bold" fill="#ffffff" textAnchor="middle" transform="rotate(-8 46 56)">S&R</text>
          </svg>
          <div className="logo-text">
            <h1>Springs Hope</h1>
            <p>Learn, Earn, Innovate</p>
          </div>
        </Link>

        {/* Desktop Navigation Link Layer with Nested HTML Dropdowns */}
        <nav className="desktop-nav">
          
          {/* ABOUT DROPDOWN */}
          <div className="nav-wrapper-item">
            <Link to="/about" className="nav-item">About Springs Hope <span className="arrow-down">∨</span></Link>
            <div className="dropdown-menu">
              <Link to="/about/history">Our History</Link>
              <Link to="/about/team">Meet The Team</Link>
            </div>
          </div>

          {/* WHAT WE DO DROPDOWN */}
          <div className="nav-wrapper-item">
            <Link to="/what-we-do" className="nav-item">What We Do <span className="arrow-down">∨</span></Link>
            <div className="dropdown-menu">
              <Link to="/what-we-do/education">Education Programs</Link>
              <Link to="/what-we-do/livelihoods">Livelihoods & Jobs</Link>
            </div>
          </div>

          {/* STANDALONE LINK */}
          <Link to="/where-we-work" className="nav-item">Where We Work</Link>

          {/* OUR IMPACT DROPDOWN */}
          <div className="nav-wrapper-item">
            <Link to="/our-impact" className="nav-item">Our Impact <span className="arrow-down">∨</span></Link>
            <div className="dropdown-menu">
              <Link to="/our-impact/stories">Impact Stories</Link>
              <Link to="/our-impact/reports">Annual Reports</Link>
            </div>
          </div>

          {/* GET INVOLVED DROPDOWN */}
          <div className="nav-wrapper-item">
            <Link to="/get-involved" className="nav-item">Get Involved <span className="arrow-down">∨</span></Link>
            <div className="dropdown-menu">
              <Link to="/get-involved/partner">Partner Corporate</Link>
              <Link to="/get-involved/mentor">Become A Mentor</Link>
            </div>
          </div>
        </nav>

        {/* CTA Elements */}
        <div className="hidden-mobile">
          <Link to="/donate" className="btn-donate">
            <svg className="icon-svg" viewBox="0 0 24 24">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
            </svg>
            Donate
          </Link>
        </div>

        {/* Mobile Trigger */}
        <button className="mobile-trigger" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Accordion-Style Mobile View Dropdowns */}
      {isOpen && (
        <div className="mobile-dropdown">
          
          <div className="mobile-section">
            <div className="mobile-main-row" onClick={() => toggleMobileDrop('about')}>
              <span>About Springs Hope</span><span>{activeMobileDrop === 'about' ? '∧' : '∨'}</span>
            </div>
            {activeMobileDrop === 'about' && (
              <div className="mobile-sub-links">
                <Link to="/about" onClick={() => setIsOpen(false)}>Overview</Link>
                <Link to="/about/history" onClick={() => setIsOpen(false)}>Our History</Link>
                <Link to="/about/team" onClick={() => setIsOpen(false)}>Meet The Team</Link>
              </div>
            )}
          </div>

          <div className="mobile-section">
            <div className="mobile-main-row" onClick={() => toggleMobileDrop('wwd')}>
              <span>What We Do</span><span>{activeMobileDrop === 'wwd' ? '∧' : '∨'}</span>
            </div>
            {activeMobileDrop === 'wwd' && (
              <div className="mobile-sub-links">
                <Link to="/what-we-do" onClick={() => setIsOpen(false)}>Overview</Link>
                <Link to="/what-we-do/education" onClick={() => setIsOpen(false)}>Education Programs</Link>
                <Link to="/what-we-do/livelihoods" onClick={() => setIsOpen(false)}>Livelihoods & Jobs</Link>
              </div>
            )}
          </div>

          <Link to="/where-we-work" onClick={() => setIsOpen(false)}>Where We Work</Link>

          <div className="mobile-section">
            <div className="mobile-main-row" onClick={() => toggleMobileDrop('impact')}>
              <span>Our Impact</span><span>{activeMobileDrop === 'impact' ? '∧' : '∨'}</span>
            </div>
            {activeMobileDrop === 'impact' && (
              <div className="mobile-sub-links">
                <Link to="/our-impact" onClick={() => setIsOpen(false)}>Overview</Link>
                <Link to="/our-impact/stories" onClick={() => setIsOpen(false)}>Impact Stories</Link>
                <Link to="/our-impact/reports" onClick={() => setIsOpen(false)}>Annual Reports</Link>
              </div>
            )}
          </div>

          <div className="mobile-section">
            <div className="mobile-main-row" onClick={() => toggleMobileDrop('get')}>
              <span>Get Involved</span><span>{activeMobileDrop === 'get' ? '∧' : '∨'}</span>
            </div>
            {activeMobileDrop === 'get' && (
              <div className="mobile-sub-links">
                <Link to="/get-involved" onClick={() => setIsOpen(false)}>Overview</Link>
                <Link to="/get-involved/partner" onClick={() => setIsOpen(false)}>Partner Corporate</Link>
                <Link to="/get-involved/mentor" onClick={() => setIsOpen(false)}>Become A Mentor</Link>
              </div>
            )}
          </div>

          <Link to="/donate" className="mobile-donate-btn" onClick={() => setIsOpen(false)}>Donate</Link>
        </div>
      )}
    </div>
  );
}