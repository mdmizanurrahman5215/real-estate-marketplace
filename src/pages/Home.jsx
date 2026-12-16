
import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import StatisticsSection from "../components/home/StatisticsSection";
import FeaturedProperties from "../components/home/FeaturedProperties";

const Home = () => {
  return (
    <>
      <Navbar />

      <main>
        {/* 01. Hero */}
        <HeroSection />

        {/* 02. Trust & Statistics */}
        <StatisticsSection />

        {/* 03. Featured Properties */}
        <FeaturedProperties />

        {/* Upcoming Sections */}
      </main>
    </>
  );
};

export default Home;
