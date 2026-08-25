import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import DisclaimerBanner from "./components/DisclaimerBanner";

import Home from "./pages/Home";
import Services from "./pages/Services";
import DigiLocker from "./pages/DigiLocker";
import Aadhaar from "./pages/Aadhaar";
import PAN from "./pages/PAN";
import Comparison from "./pages/Comparison";
import Training from "./pages/Training";
import Quiz from "./pages/Quiz";
import Safety from "./pages/Safety";
import FAQ from "./pages/FAQ";
import Resources from "./pages/Resources";
import About from "./pages/About";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <DisclaimerBanner />
      <Navbar />
      <ScrollToTop />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/digilocker" element={<DigiLocker />} />
          <Route path="/aadhaar" element={<Aadhaar />} />
          <Route path="/pan" element={<PAN />} />
          <Route path="/comparison" element={<Comparison />} />
          <Route path="/training" element={<Training />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Legal variant="privacy" />} />
          <Route path="/disclaimer" element={<Legal variant="disclaimer" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
