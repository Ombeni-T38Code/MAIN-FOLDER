import React from "react";
import Navbar from "../Navbar/Navbar";// Corrected step-up path relative import
import "./Hero.scss";

export default function Hero() {
  return (
  <div className="home-wrapper">
      <div className="hero-image-overlay" />
      <main className="home-main">
        <div className="home-content">
          <h2>
            From <span className="surviving-text">Surviving</span>
            <br />
            To <span className="thriving-text">Thriving.</span>
          </h2>
          <div className="quote-block">
            <p>
              We are breaking the cycle of aid dependency. By unlocking pathways to{' '}
              <span className="highlight">Education</span>,{' '}
              <span className="highlight">Livelihoods</span>, and{' '}
              <span className="highlight">Leadership</span>, we prove that refugees are the architects of their own destiny.
            </p>
          </div>
          <div className="cta-group">
            <button className="btn-primary" onClick={() => navigate('/get-involved')}>
              <span>Invest in Potential</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button className="btn-secondary" onClick={() => navigate('/what-we-do')}>
              <span>What we do</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}