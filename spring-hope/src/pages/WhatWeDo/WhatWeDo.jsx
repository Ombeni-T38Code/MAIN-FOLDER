import React from 'react';
import './WhatWeDo.scss';

export default function WhatWeDo() {
  return (
    <div className="subpage-view">
      <div className="header-banner">
        <h1>What We Do</h1>
        <p>Deploying specialized educational development layers, sustainable power arrays, and secure career bridges.</p>
      </div>
      <div className="grid-container">
        <div className="feature-card"><h3>Advanced Education</h3><h3>1</h3><p>Full-spectrum engineering specializations covering structural engineering frameworks, system layout, design systems, and distributed databases.</p></div>
        <div className="feature-card"><h3>Guaranteed Livelihoods</h3><h3>2</h3><p>Direct remote job alignment architectures linking international enterprise contracts straight to engineering hub graduates.</p></div>
        <div className="feature-card"><h3>Domestic Incubation</h3><h3>3</h3><p>Providing startup financing components and product lifecycle mentorship so cohorts construct software firms directly in their regions.</p></div>
      </div>
    </div>
  );
}