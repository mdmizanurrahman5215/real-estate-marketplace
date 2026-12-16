
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

import HeroSection from "../components/home/HeroSection";
import StatisticsSection from "../components/home/StatisticsSection";
import FeaturedProperties from "../components/home/FeaturedProperties";
import CategoriesSection from "../components/home/CategoriesSection";
import LocationsSection from "../components/home/LocationsSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorks from "../components/home/HowItWorks";
import PremiumProjects from "../components/home/PremiumProjects";
import Testimonials from "../components/home/Testimonials";
import CTASection from "../components/home/CTASection";

const Home = () => {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />
        <StatisticsSection />
        <FeaturedProperties />
        <CategoriesSection />
        <LocationsSection />
        <WhyChooseUs />
        <HowItWorks />
        <PremiumProjects />
        <Testimonials />
        <CTASection />
      </main>

      <Footer />
    </>
  );
};

export default Home;
