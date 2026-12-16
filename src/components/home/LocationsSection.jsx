
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { locations } from "../../data/locations";

const LocationsSection = () => {
  return (
    <section
      id="popular-locations"
      className="bg-[var(--color-surface-secondary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-2 text-sm font-semibold text-indigo-600 dark:border-indigo-400/20 dark:bg-slate-900/50 dark:text-indigo-300">
              <MapPin size={15} />
              Explore Locations
            </span>

            <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-5xl">
              Discover Homes in
              <span className="text-indigo-600 dark:text-indigo-400">
                {" "}Popular Neighborhoods.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-text-secondary)]">
              Explore properties in Dhaka's most sought-after neighborhoods
              and discover a location that feels right for you.
            </p>
          </div>

          <Link
            to="/properties"
            className="group inline-flex shrink-0 items-center gap-2 font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            Explore All Locations

            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Locations Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">

          {locations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
              }}
              className="group lg:col-span-3"
            >
              <Link
                to={location.href}
                className="relative block h-[280px] overflow-hidden rounded-3xl sm:h-[320px]"
              >
                {/* Background Image */}
                <img
                  src={location.image}
                  alt={`${location.name}, ${location.city}`}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#10172A]/90 via-[#10172A]/20 to-transparent" />

                {/* Property Count */}
                <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  {location.propertyCount}
                </div>

                {/* Arrow */}
                <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-indigo-600">
                  <ArrowUpRight size={21} />
                </div>

                {/* Location Details */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <div className="mb-2 flex items-center gap-2 text-sm text-white/75">
                    <MapPin size={15} />
                    {location.city}
                  </div>

                  <h3 className="font-serif text-3xl font-bold text-white sm:text-4xl">
                    {location.name}
                  </h3>

                  <div className="mt-4 h-0.5 w-10 rounded-full bg-[#FF7657] transition-all duration-500 group-hover:w-20" />
                </div>
              </Link>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default LocationsSection;
