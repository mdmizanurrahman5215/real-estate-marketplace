
import { motion } from "framer-motion";
import { Quote, ArrowUpRight } from "lucide-react";
import { chairman } from "../../data/chairman";

const ChairmanMessage = () => {
  return (
    <section
      id="chairman-message"
      className="overflow-hidden bg-[#FAF9F6] py-20 dark:bg-[#090E1B] lg:py-28"
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">

        {/* Chairman Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-[480px]"
        >
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-3xl bg-indigo-500/10" />

          <div className="relative overflow-hidden rounded-[32px]">
            <img
              src={chairman.image}
              alt={chairman.name}
              className="h-[440px] w-full object-cover sm:h-[540px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#10172A]/50 to-transparent" />

            <div className="absolute bottom-6 left-6 text-white">
              <p className="text-sm font-medium text-white/75">
                Leadership & Vision
              </p>
              <h3 className="mt-1 font-serif text-3xl font-bold">
                {chairman.name}
              </h3>
              <p className="mt-1 text-sm text-white/80">
                {chairman.designation}
              </p>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-5 -z-0 h-28 w-28 rounded-full border-[12px] border-orange-400/20" />
        </motion.div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-indigo-600" />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              Chairman's Message
            </span>
          </div>

          <Quote size={44} className="mb-5 text-orange-400" />

          <h2 className="font-serif text-4xl font-bold leading-tight text-[#10172A] dark:text-white sm:text-5xl">
            Building Dreams,
            <span className="text-indigo-600 dark:text-indigo-400">
              {" "}Creating Futures.
            </span>
          </h2>

          <p className="mt-7 text-lg leading-9 text-slate-600 dark:text-slate-300">
            {chairman.message}
          </p>

          <div className="mt-9 border-t border-slate-200 pt-6 dark:border-slate-800">
            <p className="font-serif text-3xl italic text-[#10172A] dark:text-white">
              {chairman.signature}
            </p>
            <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              {chairman.designation}
            </p>
          </div>

          <a
            href="/about"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Learn More About Us
            <ArrowUpRight size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ChairmanMessage;
