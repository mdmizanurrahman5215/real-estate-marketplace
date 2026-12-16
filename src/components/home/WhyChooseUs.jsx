import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { benefits } from "../../data/benefits";

const WhyChooseUs = () => {
  return (
    <section
      id="about"
      className="overflow-hidden bg-[var(--color-background)] py-20 md:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="max-w-xl"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            Why EstateFlow
          </span>

          <h2 className="font-serif text-4xl font-bold leading-tight tracking-tight text-[var(--color-text-primary)] sm:text-5xl lg:text-6xl">
            Real Estate Discovery,
            <span className="text-indigo-600 dark:text-indigo-400">
              {" "}
              Made Simple.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-[var(--color-text-secondary)] sm:text-lg">
            Finding the right property should feel exciting, not complicated.
            EstateFlow brings property discovery, useful information, and
            convenient connections together in one place.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Explore properties across popular locations",
              "Compare property details before making decisions",
              "Connect with owners and property agents",
            ].map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2
                  size={21}
                  className="mt-0.5 shrink-0 text-indigo-500"
                />

                <p className="text-sm font-medium text-[var(--color-text-primary)] sm:text-base">
                  {item}
                </p>
              </div>
            ))}
          </div>

          <Link
            to="/properties"
            className="group mt-9 inline-flex items-center gap-3 rounded-xl bg-indigo-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-indigo-700"
          >
            Explore Properties

            <ArrowUpRight
              size={19}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </motion.div>

        {/* Right Benefit Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className={`group relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-7 ${
                  index % 2 === 1 ? "sm:translate-y-8" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${benefit.color}`}
                  >
                    <Icon size={23} />
                  </div>

                  <span className="text-sm font-bold text-[var(--color-text-secondary)] opacity-50">
                    {benefit.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-[var(--color-text-primary)]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                  {benefit.description}
                </p>

                <div className="pointer-events-none absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-indigo-500/5 blur-2xl transition-all duration-500 group-hover:bg-indigo-500/15" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;