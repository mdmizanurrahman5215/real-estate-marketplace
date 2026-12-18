import HeroSection from "../components/home/HeroSection";
import StatisticsSection from "../components/home/StatisticsSection";
import FeaturedProperties from "../components/home/FeaturedProperties";
// import CategoriesSection from "../components/home/CategoriesSection";
import LocationsSection from "../components/home/LocationsSection";
import WhyChooseUs from "../components/home/WhyChooseUs";
import OurServices from "../components/home/OurServices";
import Project3DShowcase from "../components/home/Project3DShowcase";
import PremiumProjects from "../components/home/PremiumProjects";
import HowItWorks from "../components/home/HowItWorks";
import ChairmanMessage from "../components/home/ChairmanMessage";
import Testimonials from "../components/home/Testimonials";
import CTASection from "../components/home/CTASection";

const Home = () => {
  return (
    <>
      <HeroSection />
      <StatisticsSection />
      <FeaturedProperties />
      {/* <CategoriesSection /> */}
      <LocationsSection />

      <div id="why-choose-us" className="scroll-mt-[128px]">
        <WhyChooseUs />
      </div>

      <div id="our-services" className="scroll-mt-[128px]">
        <OurServices />
      </div>

      <div id="project-3d-showcase" className="scroll-mt-[128px]">
        <Project3DShowcase />
      </div>

      <div id="premium-projects" className="scroll-mt-[128px]">
        <PremiumProjects />
      </div>

      <div id="how-it-works" className="scroll-mt-[128px]">
        <HowItWorks />
      </div>

      <div id="chairman-message" className="scroll-mt-[128px]">
        <ChairmanMessage />
      </div>

      <div id="testimonials" className="scroll-mt-[128px]">
        <Testimonials />
      </div>

      <div id="contact" className="scroll-mt-[128px]">
        <CTASection />
      </div>
    </>
  );
};

export default Home;