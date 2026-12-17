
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
import NewsTicker from "../components/layout/NewsTicker";
// import NewsTicker from "../components/layout/NewsTicker";

const Home = () => {
  return (
    <>
    <NewsTicker />
      <Navbar />
      

      <main className="pt-[128px]">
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
