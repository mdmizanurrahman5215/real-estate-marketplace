
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Building2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";

const PremiumProjects = () => {
  return (
    <section
      id="premium-projects"
      className="bg-[var(--color-background)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Header */}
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
              Exclusive Developments
            </span>

            <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-5xl">
              Discover Our
              <span className="text-indigo-600 dark:text-indigo-400">
                {" "}Premium Projects.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-[var(--color-text-secondary)]">
              Explore thoughtfully selected residential and commercial
              developments in desirable locations.
            </p>
          </div>

          <Link
            to="/projects"
            className="group inline-flex shrink-0 items-center gap-2 font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400"
          >
            Explore All Projects
            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
              }}
              className="group overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <Link to={project.href} className="block">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#10172A]/50 to-transparent" />

                  <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    {project.type}
                  </span>

                  <span className="absolute bottom-5 left-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-indigo-700">
                    {project.status}
                  </span>

                  <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-white group-hover:text-indigo-600">
                    <ArrowUpRight size={20} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    {project.developer}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl font-bold text-[var(--color-text-primary)]">
                    {project.name}
                  </h3>

                  <div className="mt-4 flex items-center gap-2 text-sm text-[var(--color-text-secondary)]">
                    <MapPin size={16} />
                    {project.location}
                  </div>

                  <div className="mt-5 border-t border-[var(--color-border)] pt-5">
                    <p className="text-sm font-medium text-[var(--color-text-secondary)]">
                      {project.units}
                    </p>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PremiumProjects;
