import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import Navbar from './components/Navbar/Navbar';
import About from './pages/About/About';
import WhatWeDo from './pages/WhatWeDo/WhatWeDo';
import WhereWeWork from './pages/WhereWeWork/WhereWeWork';
import OurImpact from './pages/OurImpact/OurImpact';
import GetInvolved from './pages/GetInvolved/GetInvolved';
import Donate from './pages/Donate/Donate';
export default function App() {
  return (
    <Router>
      <Navbar />
      <div className="app-content">
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/what-we-do" element={<WhatWeDo />} />
        <Route path="/where-we-work" element={<WhereWeWork />} />
        <Route path="/our-impact" element={<OurImpact />} />
        <Route path="/get-involved" element={<GetInvolved />} />
        <Route path="/donate" element={<Donate />} />
        </Routes>
      </div>
    </Router>
  );
}