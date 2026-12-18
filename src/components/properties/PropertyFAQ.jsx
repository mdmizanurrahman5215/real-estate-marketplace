
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const PropertyFAQ = ({ property }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!property?.faqs?.length) return null;

  return (
    <section
      id="property-faq"
      className="scroll-mt-28 bg-[var(--color-background)] px-5 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="text-xs font-bold uppercase tracking-[3px] text-amber-500">
            Have Questions?
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 max-w-md text-sm leading-7 text-[var(--color-text-secondary)]">
            Find answers to common questions about our property, facilities,
            planning and booking process.
          </p>

          <div className="mt-8 flex items-center gap-3 text-amber-500">
            <MessageCircleQuestion size={24} />
            <span className="text-sm font-semibold">
              Still have questions? Contact our team.
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {property.faqs.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-amber-500/50 bg-[var(--color-surface)]"
                    : "border-[var(--color-border)] bg-[var(--color-surface)]"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(isOpen ? -1 : index)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                >
                  <span className="text-sm font-bold text-[var(--color-text-primary)] sm:text-base">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-amber-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <p className="px-5 pb-6 text-sm leading-7 text-[var(--color-text-secondary)] sm:px-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PropertyFAQ;
