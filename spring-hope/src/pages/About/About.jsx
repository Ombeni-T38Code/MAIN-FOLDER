import React from 'react';
import './About.scss';

export default function About() {
  return (
    <div className="subpage-view">
      <div className="header-banner">
        <h1>About <span style={{ color: '#3ca84e' }}>SIR</span></h1>
        <p>A transformative engine redefining humanitarian response through technology access and high-end software training pipelines.</p>
      </div>
      <div className="grid-container">
        <div className="feature-card"><h3>Sovereignty</h3><p>We believe actual community growth comes through independent technological mastery, not prolonged external economic reliance cycles.</p></div>
        <div className="feature-card"><h3>Execution</h3><p>Our courses don't stop at logic theory. We construct deep engineering workflows using contemporary tech-stacks under production guidelines.</p></div>
        <div className="feature-card"><h3>Integration</h3><p>Connecting elite local developers explicitly to international corporate networks to claim globally synchronized wages.</p></div>
      </div>
    </div>
  );
}