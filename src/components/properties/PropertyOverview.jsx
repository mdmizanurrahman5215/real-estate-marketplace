
import { motion } from "framer-motion";
import {
  Building2,
  Layers3,
  Home,
  CarFront,
  CalendarDays,
  Activity,
} from "lucide-react";

const icons = [
  Building2,
  Activity,
  Layers3,
  Home,
  CarFront,
  CalendarDays,
];

const PropertyOverview = ({ property }) => {
  if (!property?.overview?.length) return null;

  return (
    <section
      id="property-overview"
      className="scroll-mt-28 bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-amber-500">
            Project Overview
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
            {property.name}
            <span className="block text-amber-500">At a Glance</span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
            Everything you need to know about this project, presented at a glance.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {property.overview.map((item, index) => {
            const Icon = icons[index % icons.length];

            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-amber-500/50 hover:shadow-xl"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500 transition-colors group-hover:bg-amber-500 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <p className="text-sm text-[var(--color-text-secondary)]">
                  {item.label}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[var(--color-text-primary)]">
                  {item.value}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PropertyOverview;
