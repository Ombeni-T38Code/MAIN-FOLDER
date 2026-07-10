import React from 'react';
import './HomeGiving.scss';
import { Heart, Globe, Users } from 'lucide-react';

const HomeGiving = () => {
  const impactStats = [
    { label: "Meals provided", value: "4,200+", color: "#c68a3e" },
    { label: "Donated to missions", value: "$180K", color: "#f4c542" },
    { label: "Countries reached", value: "12", color: "#f4c542" },
    { label: "Families helped locally", value: "340", color: "#c68a3e" }
  ];

  return (
    <section id="giving" className="home-giving">
      <div className="hg-container">
        {/* Left Column: Content */}
        <div className="hg-content">
          <span className="hg-label">Generosity</span>
          <h2 className="hg-title">
            Give to the <br />
            <span className="hg-italic">Work of the Kingdom</span>
          </h2>
          
          <p className="hg-description">
            Your generosity fuels everything we do — from caring for families in need 
            right here in Grace City to planting churches around the world. Every gift, 
            large or small, makes an eternal difference.
          </p>
          
          <p className="hg-tax-note">
            Grace Community Church is a registered 501(c)(3) non-profit organization. All 
            donations are tax-deductible to the fullest extent allowed by law.
          </p>

          <ul className="hg-features">
            <li>
              <div className="hg-icon-box"><Heart size={18} /></div>
              Local outreach & benevolence
            </li>
            <li>
              <div className="hg-icon-box"><Globe size={18} /></div>
              Global missions & church planting
            </li>
            <li>
              <div className="hg-icon-box"><Users size={18} /></div>
              Community programs & discipleship
            </li>
          </ul>

          <div className="hg-actions">
            <button className="btn-primary">Give Online</button>
            <button className="btn-secondary">Set Up Recurring Gift</button>
          </div>
        </div>

        {/* Right Column: Impact Dashboard */}
        <div className="hg-dashboard-wrapper">
          <div className="hg-dashboard">
            <span className="hg-dash-label">Impact in 2024</span>
            <h3 className="hg-dash-title">Your Giving at Work</h3>
            
            <div className="hg-stats-grid">
              {impactStats.map((stat, index) => (
                <div key={index} className="hg-stat-card">
                  <span className="hg-stat-value" style={{ color: stat.color }}>
                    {stat.value}
                  </span>
                  <span className="hg-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeGiving;