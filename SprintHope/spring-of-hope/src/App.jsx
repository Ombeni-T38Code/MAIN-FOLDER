import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import { Toaster } from "sonner";

import Home from "./pages/Home";

// About
import MissionVision from "./pages/about/MissionVision";
import Team from "./pages/about/Team";
import History from "./pages/about/History";

// Programs
import Education from "./pages/programs/Education";
import Livelihood from "./pages/programs/Livelihood";
import MentalHealth from "./pages/programs/MentalHealth";
import Environment from "./pages/programs/Environment";

// Impact
import SuccessStories from "./pages/impact/SuccessStories";
import ImpactStats from "./pages/impact/ImpactStats";
import AnnualReports from "./pages/impact/AnnualReports";

// Get Involved
import WaysToGive from "./pages/involved/WaysToGive";
import VolunteerPage from "./pages/involved/VolunteerPage";
import CorporatePartners from "./pages/involved/CorporatePartners";

import ContactPage from "./pages/ContactPage";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <ScrollToTop />

      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about/mission" element={<MissionVision />} />
          <Route path="/about/team" element={<Team />} />
          <Route path="/about/history" element={<History />} />

          {/* Programs */}
          <Route path="/what-we-do/education" element={<Education />} />
          <Route path="/what-we-do/livelihood" element={<Livelihood />} />
          <Route path="/what-we-do/mhpss" element={<MentalHealth />} />
          <Route path="/what-we-do/environment" element={<Environment />} />

          {/* Impact */}
          <Route path="/impact/stories" element={<SuccessStories />} />
          <Route path="/impact/stats" element={<ImpactStats />} />
          <Route path="/impact/reports" element={<AnnualReports />} />

          {/* Get Involved */}
          <Route path="/involved/donate" element={<WaysToGive />} />
          <Route path="/involved/volunteer" element={<VolunteerPage />} />
          <Route path="/involved/partner" element={<CorporatePartners />} />

          {/* Contact */}
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>

      <Footer />

      <Toaster position="top-center" richColors />
    </div>
  );
}