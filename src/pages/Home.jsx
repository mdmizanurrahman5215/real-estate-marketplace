
import Navbar from "../components/layout/Navbar";

import HeroSection from "../components/home/HeroSection";
import StatisticsSection from "../components/home/StatisticsSection";
import FeaturedProperties from "../components/home/FeaturedProperties";
import CategoriesSection from "../components/home/CategoriesSection";
import LocationsSection from "../components/home/LocationsSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import HowItWorks from "../components/home/HowItWorks";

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
      </main>
    </>
  );
};

export default Home;
