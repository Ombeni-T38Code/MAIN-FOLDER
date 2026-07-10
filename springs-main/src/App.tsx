import { useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import DonationModal from './components/DonationModal';
import GovernanceModal from './components/GovernanceModal';
import Home from './pages/Home';
import About from './pages/About';
import Programs from './pages/Programs';
import Membership from './pages/Membership';
import Contact from './pages/Contact';

const pageVariants = {
  initial: { opacity: 0, y: 18 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
};

const pageTransition = {
  duration: 0.35,
  ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
};

function AnimatedRoutes({
  onDonate,
  onGovernance,
}: {
  onDonate: () => void;
  onGovernance: () => void;
}) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        transition={pageTransition}
      >
        <Routes location={location}>
          <Route path="/" element={<Home onDonate={onDonate} />} />
          <Route path="/about" element={<About onGovernance={onGovernance} />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/membership" element={<Membership />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [donationOpen, setDonationOpen] = useState(false);
  const [governanceOpen, setGovernanceOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-900 text-slate-200">
        <Navbar onDonate={() => setDonationOpen(true)} />
        <AnimatedRoutes
          onDonate={() => setDonationOpen(true)}
          onGovernance={() => setGovernanceOpen(true)}
        />
        <DonationModal open={donationOpen} onClose={() => setDonationOpen(false)} />
        <GovernanceModal open={governanceOpen} onClose={() => setGovernanceOpen(false)} />
      </div>
    </BrowserRouter>
  );
}
