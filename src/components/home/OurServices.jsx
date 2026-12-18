
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building,
  Handshake,
  KeyRound,
  House,
  ChartNoAxesCombined,
  MapPinned,
} from "lucide-react";

import { services } from "../../data/services";

const iconMap = {
  building: Building,
  handshake: Handshake,
  "key-round": KeyRound,
  house: House,
  "chart-no-axes-combined": ChartNoAxesCombined,
  "map-pinned": MapPinned,
};

const OurServices = () => {
  return (
    <section
      id="services"
      className="bg-white py-20 dark:bg-[#090E1B] lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            What We Offer
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold text-[#10172A] dark:text-white sm:text-5xl">
            Our Professional Services
          </h2>

          <p className="mt-5 leading-8 text-slate-500 dark:text-slate-400">
            From finding your ideal property to exploring investment
            opportunities, we are here to support your real estate journey.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group rounded-3xl border border-slate-200 bg-[#FAF9F6] p-7 transition duration-300 hover:-translate-y-2 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-500/10 dark:border-slate-800 dark:bg-[#141C2E]"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600/10 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white dark:text-indigo-400">
                  <Icon size={27} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-[#10172A] dark:text-white">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[76px] leading-7 text-slate-500 dark:text-slate-400">
                  {service.description}
                </p>

                <a
                  href="/services"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-indigo-600 transition group-hover:gap-3 dark:text-indigo-400"
                >
                  Explore Service
                  <ArrowUpRight size={17} />
                </a>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
