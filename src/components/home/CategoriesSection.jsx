
import { motion } from "framer-motion";
import { ArrowUpRight, Building2 } from "lucide-react";
import { Link } from "react-router-dom";
import { categories } from "../../data/categories";

const CategoriesSection = () => {
  return (
    <section
      id="property-categories"
      className="bg-[var(--color-background)] py-20 md:py-28"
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
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300">
              <Building2 size={15} />
              Explore Categories
            </span>

            <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-5xl">
              Find a Space That
              <span className="text-indigo-600 dark:text-indigo-400">
                {" "}Fits Your Lifestyle.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-text-secondary)]">
              From modern apartments to spacious family homes, explore
              properties that match your needs and aspirations.
            </p>
          </div>

          <Link
            to="/properties"
            className="group inline-flex shrink-0 items-center gap-2 font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            View All Properties
            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6">

          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
              }}
              className={`group ${
                index < 2 ? "lg:col-span-3" : "lg:col-span-2"
              }`}
            >
              <Link
                to={category.href}
                className="relative block h-[300px] overflow-hidden rounded-3xl sm:h-[320px]"
              >
                {/* Background Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#10172A]/90 via-[#10172A]/20 to-transparent" />

                {/* Top Badge */}
                <div className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                  {category.propertyCount}
                </div>

                {/* Arrow */}
                <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/15 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-indigo-600">
                  <ArrowUpRight size={21} />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                    {category.name}
                  </h3>

                  <p className="mt-2 text-sm text-white/75 sm:text-base">
                    {category.description}
                  </p>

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

export default CategoriesSection;
