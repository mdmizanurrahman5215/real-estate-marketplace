
import { motion } from "framer-motion";
import { Check, Clock3, CircleDot } from "lucide-react";

const statusStyles = {
  completed: {
    icon: Check,
    color: "bg-emerald-500",
    label: "Completed",
  },
  ongoing: {
    icon: Clock3,
    color: "bg-amber-500",
    label: "Ongoing",
  },
  upcoming: {
    icon: CircleDot,
    color: "bg-slate-400",
    label: "Upcoming",
  },
};

const PropertyTimeline = ({ property }) => {
  if (!property?.timeline?.length) return null;

  return (
    <section
      id="property-schedule"
      className="scroll-mt-28 bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-amber-500">
            Development Journey
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
            Project Schedule
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)]">
            Follow the development journey and important project milestones.
          </p>
        </div>

        <div className="relative">
          <div className="absolute bottom-5 left-[19px] top-5 w-px bg-[var(--color-border)] sm:left-1/2 sm:-translate-x-1/2" />

          <div className="space-y-10">
            {property.timeline.map((item, index) => {
              const status = statusStyles[item.status] || statusStyles.upcoming;
              const Icon = status.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={`${item.year}-${item.title}`}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative flex pl-12 sm:w-1/2 sm:pl-0 ${
                    isLeft
                      ? "sm:mr-auto sm:pr-12"
                      : "sm:ml-auto sm:pl-12"
                  }`}
                >
                  <span
                    className={`absolute left-[7px] top-6 z-10 flex h-6 w-6 items-center justify-center rounded-full text-white sm:left-auto ${
                      isLeft
                        ? "sm:right-[-12px]"
                        : "sm:left-[-12px]"
                    } ${status.color}`}
                  >
                    <Icon size={13} />
                  </span>

                  <article className="w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-2xl font-extrabold text-amber-500">
                        {item.year}
                      </span>

                      <span className="rounded-full bg-[var(--color-background)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--color-text-secondary)]">
                        {status.label}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-[var(--color-text-primary)]">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </article>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyTimeline;
