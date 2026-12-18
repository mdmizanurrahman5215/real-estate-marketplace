
import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import NewsTicker from "../components/layout/NewsTicker";

// import PropertyHeroSlider from "../../components/properties/PropertyHeroSlider";
import PropertyOverview from "../components/properties/PropertyOverview";
import PropertyPlanning from "../components/properties/PropertyPlanning";
import PropertyTimeline from "../components/properties/PropertyTimeline";
import PropertyVideo from "../components/properties/PropertyVideo";
import PropertyFAQ from "../components/properties/PropertyFAQ";
import PropertyLocation from "../components/properties/PropertyLocation";
import PropertyContact from "../components/properties/PropertyContact";
import { cityProperty } from "../data/cityProperty";
import PropertyHeroSlider from "../components/properties/PropertyHeroSlider";



const sectionLinks = [
  { label: "Overview", href: "#property-overview" },
  { label: "Planning", href: "#property-planning" },
  { label: "Schedule", href: "#property-schedule" },
  { label: "Video", href: "#property-video" },
  { label: "FAQs", href: "#property-faq" },
  { label: "Location", href: "#property-location" },
  { label: "Contact", href: "#property-contact" },
];

const CityProperties = () => {
  const [showNewsTicker, setShowNewsTicker] = useState(
    () => window.scrollY <= 10
  );

  useEffect(() => {
    const handleScroll = () => {
      setShowNewsTicker(window.scrollY <= 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {showNewsTicker && <NewsTicker />}

      <Navbar />

     <main>
        <PropertyHeroSlider property={cityProperty} />

        {/* Project Navigation */}
        <nav className="sticky top-20 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl gap-7 overflow-x-auto px-5 py-4 scrollbar-hide sm:px-8 lg:px-10">
            {sectionLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="shrink-0 text-xs font-semibold text-[var(--color-text-secondary)] transition hover:text-amber-500 sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        <PropertyOverview property={cityProperty} />

        <PropertyPlanning property={cityProperty} />

        <PropertyTimeline property={cityProperty} />

        <PropertyVideo property={cityProperty} />

        {/* Amenities */}
        {cityProperty.amenities?.length > 0 && (
          <section
            id="property-amenities"
            className="bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:px-10"
          >
            <div className="mx-auto max-w-7xl">
              <div className="mb-12 text-center">
                <span className="text-xs font-bold uppercase tracking-[3px] text-amber-500">
                  Designed for Better Living
                </span>

                <h2 className="mt-4 text-3xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
                  Facilities & Amenities
                </h2>

                <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)]">
                  Thoughtfully planned facilities to support a comfortable
                  and convenient lifestyle.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cityProperty.amenities.map((amenity, index) => (
                  <div
                    key={amenity}
                    className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition hover:border-amber-500/50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-sm font-bold text-amber-500">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                      {amenity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <PropertyFAQ property={cityProperty} />

        <PropertyLocation property={cityProperty} />

        <PropertyContact property={cityProperty} />
      </main>

      <Footer />
    </>
  );
};

export default CityProperties;
