
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ArrowUpRight } from "lucide-react";

const PropertyPlanning = ({ property }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  if (!property?.planning?.length) return null;

  return (
    <section
      id="property-planning"
      className="scroll-mt-28 bg-[var(--color-surface)] px-5 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-[3px] text-amber-500">
              Thoughtful Design
            </span>
            <h2 className="mt-4 text-3xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
              Project Planning
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-[var(--color-text-secondary)]">
            Explore the layouts and planning details designed to make everyday
            living more comfortable.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {property.planning.map((plan, index) => (
            <motion.article
              key={plan.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-background)]"
            >
              <button
                type="button"
                onClick={() => setSelectedPlan(plan)}
                className="relative block w-full overflow-hidden text-left"
                aria-label={`View ${plan.title}`}
              >
                <img
                  src={plan.image}
                  alt={plan.title}
                  loading="lazy"
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-900">
                  <Maximize2 size={18} />
                </span>
              </button>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                  {plan.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-[var(--color-text-secondary)]">
                  {plan.description}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedPlan(plan)}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-500"
                >
                  View Details <ArrowUpRight size={17} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPlan(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white p-3"
            >
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-slate-950/80 text-white"
                aria-label="Close preview"
              >
                <X size={20} />
              </button>

              <img
                src={selectedPlan.image}
                alt={selectedPlan.title}
                className="max-h-[75vh] w-full rounded-xl object-contain"
              />

              <div className="px-3 py-4">
                <h3 className="text-lg font-bold text-slate-900">
                  {selectedPlan.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {selectedPlan.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default PropertyPlanning;
