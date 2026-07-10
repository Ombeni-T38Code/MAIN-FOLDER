import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Toaster } from "sonner";
import Home from "./pages/Home";

// About Pages
import MissionVision from "./pages/about/MissionVision";
import Team from "./pages/about/Team";
import History from "./pages/about/History";

// What We Do Pages (Programs)
import Education from "./pages/programs/Education";
import Livelihood from "./pages/programs/Livelihood";
import MentalHealth from "./pages/programs/MentalHealth";
import Environment from "./pages/programs/Environment";

// Impact Pages
import SuccessStories from "./pages/impact/SuccessStories";
import ImpactStats from "./pages/impact/ImpactStats";
import AnnualReports from "./pages/impact/AnnualReports";

// Get Involved Pages
import WaysToGive from "./pages/involved/WaysToGive";
import VolunteerPage from "./pages/involved/VolunteerPage";
import CorporatePartners from "./pages/involved/CorporatePartners";

import ContactPage from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <ScrollToTop />
      <Navbar />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* About Us Routes */}
          <Route path="/about/mission" element={<MissionVision />} />
          <Route path="/about/team" element={<Team />} />
          <Route path="/about/history" element={<History />} />
          
          {/* What We Do Routes */}
          <Route path="/what-we-do/education" element={<Education />} />
          <Route path="/what-we-do/livelihood" element={<Livelihood />} />
          <Route path="/what-we-do/mhpss" element={<MentalHealth />} />
          <Route path="/what-we-do/environment" element={<Environment />} />
          
          {/* Impact Routes */}
          <Route path="/impact/stories" element={<SuccessStories />} />
          <Route path="/impact/stats" element={<ImpactStats />} />
          <Route path="/impact/reports" element={<AnnualReports />} />
          
          {/* Get Involved Routes */}
          <Route path="/involved/donate" element={<WaysToGive />} />
          <Route path="/involved/volunteer" element={<VolunteerPage />} />
          <Route path="/involved/partner" element={<CorporatePartners />} />
          
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />
      <Toaster position="top-center" expand={true} richColors />
    </div>
  );
}

export default App;
