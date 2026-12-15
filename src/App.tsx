import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./Components/NavBar";
import Footer from "./Pages/SharedSections/Footer";
import ScrollToTop from "./Components/ScrollToTop";
import ScrollTopButton from "./Components/BackToTop";

const HomePage = lazy(() => import("./Pages/HomePage"));
const About = lazy(() => import("./Pages/About"));
const Projects = lazy(() => import("./Pages/Projects"));
const Services = lazy(() => import("./Pages/services"));
const Contact_us = lazy(() => import("./Pages/Contact_us"));
const GetQuote = lazy(() => import("./Pages/GetQuote"));
const NotFound = lazy(() => import("./Pages/NotFound"));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-white pt-24">
    <div className="flex items-center gap-3 text-[#0F172A]" role="status" aria-live="polite">
      <span className="inline-block h-5 w-5 rounded-full border-2 border-[#fd9800] border-t-transparent animate-spin" aria-hidden="true" />
      <span className="font-medium">Loading...</span>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      {/* Shared Nav */}
      <ScrollToTop />
      <div className="absolute top-0">
        <NavBar />
      </div>

      {/* Route switching section */}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact_us />} />
          <Route path="/free-quote" element={<GetQuote />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>

      {/* Shared Footer */}
      <ScrollTopButton />
      <Footer />
    </Router>
  );
}

export default App;
