
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import { properties } from "../../data/properties";
import PropertyCard from "../property/PropertyCard";

const FeaturedProperties = () => {
  return (
    <section
      id="featured-properties"
      className="bg-[var(--color-surface-secondary)] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
              Handpicked Properties
            </span>

            <h2 className="mt-5 font-serif text-3xl font-semibold text-[var(--color-text-primary)] sm:text-4xl md:text-5xl">
              Find a Place You'll
              <span className="text-indigo-600 dark:text-indigo-400">
                {" "}Love to Call Home.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
              Explore our selection of exceptional properties,
              thoughtfully chosen for your lifestyle and aspirations.
            </p>
          </div>

          <Link
            to="/properties"
            className="group inline-flex w-fit items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3.5 text-sm font-semibold text-[var(--color-text-primary)] transition-all hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400"
          >
            Explore All Properties

            <ArrowRight
              size={17}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Property Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {properties.map((property, index) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
            >
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
