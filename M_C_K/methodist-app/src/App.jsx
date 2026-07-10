import { useCallback, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import Auth from "./components/UI/Auth";
import Footer from "./components/Footer/Footer";
import Navbar from "./components/Navbar/Navbar";
import { ToastContainer } from "./components/UI/Toast";
import { auth, onAuthStateChanged } from "./firebase";
import useToast from "./hooks/useToast";
import About from "./pages/About";
import ChurchLocations from "./pages/ChurchLocations";
import Contact from "./pages/Contact";
import Events from "./pages/Events";
import Giving from "./pages/Giving";
import Home from "./pages/Home";
import Ministries from "./pages/Ministries";
import PlanAVisit from "./pages/PlanAVisit";
import Resources from "./pages/Resources";
import Sermons from "./pages/Sermons";
import Services from "./pages/Services";
import "./App.scss";

const AUTH_STORAGE_KEY = "methodist-app-user";

function serializeUser(user) {
  return {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
  };
}

export default function App() {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [authReady, setAuthReady] = useState(false);
  const { toasts, removeToast, success, error, info } = useToast();

  const showToast = useCallback(
    (message, type) => {
      if (type === "success") {
        success(message);
        return;
      }

      if (type === "error") {
        error(message);
        return;
      }

      info(message);
    },
    [success, error, info]
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const nextUser = serializeUser(firebaseUser);
        setUser(nextUser);
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        setUser(null);
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }

      setAuthReady(true);
    });

    return unsubscribe;
  }, []);

  if (!authReady) {
    return <ToastContainer toasts={toasts} removeToast={removeToast} />;
  }

  if (!user) {
    return (
      <>
        <Auth onLogin={setUser} showToast={showToast} />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </>
    );
  }

  return (
    <div className="app">
      <ToastContainer toasts={toasts} removeToast={removeToast} />
      <Navbar user={user} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/events" element={<Events />} />
        <Route path="/sermons" element={<Sermons />} />
        <Route path="/ministries" element={<Ministries />} />
        <Route path="/giving" element={<Giving />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/church-locations" element={<ChurchLocations />} />
        <Route path="/plan-a-visit" element={<PlanAVisit />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </div>
  );
}
