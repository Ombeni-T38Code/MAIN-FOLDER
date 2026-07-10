import { useState } from 'react';
import './Donate.scss';
import Navbar from '../../components/Navbar/Navbar';

export default function Donate() {
  const [selectedTier, setSelectedTier] = useState('$50');

  return (
    <div className="donation-view">
      <Navbar />
      <div className="donate-box">
        <h2>Invest in Potential</h2>
        <p>100% of contributions explicitly go toward modern equipment and satellite setups.</p>
        <div className="tier-layout">
          {['$25', '$50', '$100'].map((tier) => (
            <button 
              key={tier} 
              className={selectedTier === tier ? 'selected' : ''} 
              onClick={() => setSelectedTier(tier)}
            >
              {tier}
            </button>
          ))}
        </div>
        <button className="btn-checkout">Confirm {selectedTier} Contribution</button>
      </div>
    </div>
  );
}