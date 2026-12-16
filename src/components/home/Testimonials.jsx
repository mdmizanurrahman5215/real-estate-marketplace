
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "../../data/testimonials";

const Testimonials = () => {
  return (
    <section
      id="testimonials"
      className="bg-[var(--color-surface-secondary)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/70 px-4 py-2 text-sm font-semibold text-indigo-600 dark:border-indigo-400/20 dark:bg-slate-900/50 dark:text-indigo-300">
            <Quote size={15} />
            Customer Experiences
          </span>

          <h2 className="mt-5 font-serif text-4xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
            Stories That
            <span className="text-indigo-600 dark:text-indigo-400">
              {" "}Inspire Confidence.
            </span>
          </h2>

          <p className="mt-5 text-base leading-8 text-[var(--color-text-secondary)]">
            Discover how a simpler property discovery experience can make
            the journey feel better.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
              }}
              className="relative rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <Quote
                size={38}
                className="absolute right-7 top-7 text-indigo-500/15"
              />

              {/* Rating */}
              <div className="flex gap-1">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    fill="#F5B544"
                    stroke="#F5B544"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mt-7 min-h-32 text-base leading-8 text-[var(--color-text-secondary)]">
                "{testimonial.review}"
              </p>

              {/* Customer */}
              <div className="mt-7 flex items-center gap-4 border-t border-[var(--color-border)] pt-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                  {testimonial.initials}
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text-primary)]">
                    {testimonial.name}
                  </h3>

                  <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                    {testimonial.role} · {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
