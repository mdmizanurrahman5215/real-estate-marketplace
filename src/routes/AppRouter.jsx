import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Booking from "../pages/Booking";
import CityProperties from "../pages/CityProperties";
import PropertyDetails from "../pages/PropertyDetails";
// import NewsEvents from "../pages/NewsEvents";
import NotFound from "../pages/NotFound";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import NewsTicker from "../components/layout/NewsTicker";

import FloatingWhatsApp from "../components/common/FloatingWhatsApp";
import FloatingScroll from "../components/common/FloatingScroll";
import AdvertisementPopup from "../components/common/AdvertisementPopup";
import FloatingChat from "../components/common/FloatingChat";
import OurServices from "../components/home/OurServices";
import PremiumProjects from "../components/home/PremiumProjects";
import Testimonials from "../components/home/Testimonials";
import CTASection from "../components/home/CTASection";
import ChairmanMessage from "../components/home/ChairmanMessage";
import NewsEvents from "../pages/NewsEvents";

const AppRouter = () => {
  const [showNewsTicker, setShowNewsTicker] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setShowNewsTicker(window.scrollY <= 10);
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <BrowserRouter>
      <div
        className={`fixed left-0 right-0 top-0 z-[110] transition-all duration-300 ${
          showNewsTicker
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <NewsTicker />
      </div>

      <Navbar />

      <main className="min-h-screen pt-[128px]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about/chairman-message" element={<ChairmanMessage />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/properties" element={<CityProperties />} />
          <Route path="/our-services" element={<OurServices />} />
          <Route path="/premium-projects" element={<PremiumProjects />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<CTASection />} />
          <Route path="/properties/city-properties" element={<CityProperties />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/news-events" element={<NewsEvents />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Global UI Components */}
      <AdvertisementPopup />
      <FloatingChat />
      <FloatingScroll />
      <FloatingWhatsApp />
      <Footer />
    </BrowserRouter>
  );
};

export default AppRouter;