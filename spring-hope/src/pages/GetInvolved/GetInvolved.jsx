import React from 'react';
import './GetInvolved.scss';

export default function GetInvolved() {
  return (
    <div className="subpage-view">
      <div className="header-banner">
        <h1>Get Involved</h1>
        <p>Partner alongside our engineering initiatives to accelerate structural changes on a global scale.</p>
      </div>
      <div className="grid-container">
        <div className="feature-card"><h3>Enterprise Hiring</h3><p>Onboard talented developers into your engineering pipelines via our optimized remote contractor retainers.</p></div>
        <div className="feature-card"><h3>Engineering Mentorship</h3><p>Contribute architectural insights or run code review labs directly inside advanced workspace tracks.</p></div>
        <div className="feature-card"><h3>Infrastructure Investment</h3><p>Direct financial support to install clean power systems and advanced connectivity packages in new territories.</p></div>
      </div>
    </div>
  );
}