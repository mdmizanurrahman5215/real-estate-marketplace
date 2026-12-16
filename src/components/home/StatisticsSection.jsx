
import { motion } from "framer-motion";
import {
  Building2,
  Users,
  MapPin,
  HeartHandshake,
} from "lucide-react";

import { statistics } from "../../data/statistics";

const icons = [Building2, Users, MapPin, HeartHandshake];

const StatisticsSection = () => {
  return (
    <section className="relative overflow-hidden bg-[var(--color-background)] py-16 md:py-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">

        {/* Section Heading */}
        <div className="mb-12 text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
            EstateFlow At A Glance
          </span>

          <h2 className="mt-5 font-serif text-3xl font-semibold text-[var(--color-text-primary)] sm:text-4xl md:text-5xl">
            A Better Way to Find
            <span className="text-indigo-600 dark:text-indigo-400">
              {" "}Your Place.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
            From discovering exceptional properties to finding the right
            neighborhood, we make every step of your property journey simpler.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {statistics.map((item, index) => {
            const Icon = icons[index];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-950/5 sm:p-7"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 transition-colors duration-300 group-hover:bg-indigo-600 group-hover:text-white dark:bg-indigo-500/15 dark:text-indigo-300">
                  <Icon size={23} />
                </div>

                <h3 className="font-serif text-3xl font-bold text-[var(--color-text-primary)] sm:text-4xl">
                  {item.value}
                </h3>

                <p className="mt-2 text-sm font-semibold text-[var(--color-text-primary)] sm:text-base">
                  {item.label}
                </p>

                <p className="mt-2 text-xs leading-6 text-[var(--color-text-secondary)] sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
