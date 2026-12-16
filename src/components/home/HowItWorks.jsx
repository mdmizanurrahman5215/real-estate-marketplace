import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { processSteps } from "../../data/processSteps";

const HowItWorks = () => {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[var(--color-surface-secondary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-2 text-sm font-semibold text-indigo-600 dark:border-indigo-400/20 dark:bg-slate-900/50 dark:text-indigo-300">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            Simple Process
          </span>

          <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-[var(--color-text-primary)] sm:text-5xl">
            Find Your Property in
            <span className="text-indigo-600 dark:text-indigo-400">
              {" "}
              Three Simple Steps.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[var(--color-text-secondary)] sm:text-lg">
            Your next property journey starts here. Discover, explore, and
            connect with confidence through EstateFlow.
          </p>
        </motion.div>

        {/* Process Cards */}
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {/* Connecting Line */}
          <div className="absolute left-[16.66%] right-[16.66%] top-12 hidden border-t-2 border-dashed border-indigo-300 dark:border-indigo-400/30 md:block" />

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
                className="relative z-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-9"
              >
                {/* Step Icon */}
                <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full border-8 border-[var(--color-surface-secondary)] bg-[var(--color-surface)]">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${step.color}`}
                  >
                    <Icon size={27} />
                  </div>

                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white shadow-lg">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[var(--color-text-primary)] sm:text-2xl">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)] sm:text-base">
                  {step.description}
                </p>

                {index !== processSteps.length - 1 && (
                  <div className="mt-7 flex justify-center md:hidden">
                    <ArrowRight
                      size={22}
                      className="rotate-90 text-indigo-500"
                    />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;