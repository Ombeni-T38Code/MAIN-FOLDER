import React from 'react';
import './WhereWeWork.scss';

export default function WhereWeWork() {
  return (
    <div className="subpage-view">
      <div className="header-banner">
        <h1>Where We Work</h1>
        <p>Operating resilient, secure technology ecosystems within regions navigating socioeconomic vulnerabilities.</p>
      </div>
      <div className="grid-container">
        <div className="feature-card"><h3>Regional Tech Hubs</h3><p>Physical environments equipped with premium hardware configurations, constant localized power grids, and stable fiber arrays.</p></div>
        <div className="feature-card"><h3>Displaced Outposts</h3><p>Specialized physical labs embedded close to remote settings to capture hidden capability layers safely.</p></div>
        <div className="feature-card"><h3>Virtual Networks</h3><p>Advanced hybrid platforms allowing seamless connection configurations to our centralized engineering matrices.</p></div>
      </div>
    </div>
  );
}