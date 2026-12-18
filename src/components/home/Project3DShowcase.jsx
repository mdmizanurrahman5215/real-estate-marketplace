
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  MapPin,
  Building2,
  Trees,
  Home,
  Move3D,
  Sparkles,
} from "lucide-react";

import Project3DModel from "./Project3DModel";

const highlights = [
  {
    icon: Building2,
    value: "G+12",
    label: "Building Structure",
  },
  {
    icon: Home,
    value: "120+",
    label: "Residential Units",
  },
  {
    icon: Trees,
    value: "65%",
    label: "Open Green Space",
  },
];

const Project3DShowcase = () => {
  return (
    <section className="relative overflow-hidden bg-[#101827] py-24 text-white md:py-32">

      {/* Background Decoration */}
      <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-400/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-300/30 bg-orange-300/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-orange-300">
              <Sparkles size={14} />
              Experience Our Vision
            </span>

            <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Discover Architecture
              <span className="block text-orange-300">
                Beyond Imagination.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-400 md:text-base">
            Experience our architectural vision in three dimensions.
            Explore thoughtfully designed spaces where modern
            architecture meets exceptional living.
          </p>
        </motion.div>

        {/* Main Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] lg:grid-cols-[0.8fr_1.2fr]"
        >

          {/* Project Information */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">

            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-300">
                Featured Development
              </span>

              <h3 className="mt-6 text-3xl font-semibold leading-tight sm:text-4xl">
                Asmi Garden
                <br />
                <span className="text-orange-300">
                  Residences
                </span>
              </h3>

              <p className="mt-6 flex items-center gap-2 text-sm text-slate-400">
                <MapPin size={16} className="text-orange-300" />
                Dhaka, Bangladesh
              </p>

              <p className="mt-7 text-sm leading-8 text-slate-400">
                A new perspective on contemporary living.
                Discover a thoughtfully planned residential
                destination with elegant architecture, green
                surroundings and modern lifestyle amenities.
              </p>

              {/* Project Highlights */}
              <div className="mt-10 grid grid-cols-3 gap-3 border-y border-white/10 py-7">
                {highlights.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.label}>
                      <Icon
                        size={20}
                        className="mb-3 text-orange-300"
                      />

                      <h4 className="text-xl font-semibold text-white sm:text-2xl">
                        {item.value}
                      </h4>

                      <p className="mt-2 text-[10px] leading-5 text-slate-400 sm:text-xs">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <a
              href="/projects"
              className="mt-9 inline-flex w-fit items-center gap-4 rounded-full bg-orange-300 px-7 py-4 text-sm font-semibold text-slate-950 transition-all duration-300 hover:bg-white"
            >
              Explore Project
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* 3D Model Area */}
          <div className="relative min-h-[480px] overflow-hidden bg-gradient-to-br from-[#dce2e0] via-[#aebfc0] to-[#7e9295] sm:min-h-[580px] lg:min-h-[680px]">

            {/* Top Label */}
            <div className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md sm:left-7 sm:top-7">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              Interactive 3D Experience
            </div>

            {/* 3D Canvas */}
            <div className="absolute inset-0">
              <Project3DModel />
            </div>

            {/* Interaction Hint */}
            <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/30 bg-black/30 px-5 py-3 text-xs text-white shadow-lg backdrop-blur-md">
              <Move3D size={16} className="text-orange-300" />
              Drag to rotate · Scroll to zoom
            </div>

            {/* Bottom Corner Label */}
            <div className="absolute bottom-7 right-6 z-10 hidden text-right sm:block">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Architectural Concept
              </p>
              <p className="mt-1 text-sm font-medium text-white">
                Designed for Modern Living
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row sm:items-center"
        >
          <p className="text-sm text-slate-400">
            Thoughtfully designed. Beautifully built. Made for life.
          </p>

          <span className="text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
            ASMI GARDEN CITY
          </span>
        </motion.div>

      </div>
    </section>
  );
};

export default Project3DShowcase;
