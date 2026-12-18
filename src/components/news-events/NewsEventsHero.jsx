
import { motion } from "framer-motion";
import { ArrowDown, CalendarDays, Newspaper } from "lucide-react";
import { Link } from "react-router-dom";

const NewsEventsHero = () => {
  return (
    <section className="relative isolate flex min-h-[480px] items-center overflow-hidden bg-slate-950 sm:min-h-[540px] lg:min-h-[600px]">

      {/* Background Image */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2200&q=85')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/30" />

      {/* Decorative Overlay */}
      <div className="absolute inset-0 -z-10 bg-slate-950/20" />

      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 lg:px-10">

        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-center gap-2 text-sm text-slate-300"
        >
          <Link
            to="/"
            className="transition hover:text-amber-400"
          >
            Home
          </Link>

          <span>/</span>

          <span className="text-amber-400">
            News & Events
          </span>
        </motion.div>

        {/* Content */}
        <div className="max-w-3xl">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[2px] text-amber-400"
          >
            <Newspaper size={15} />
            Asmi Garden City Updates
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl"
          >
            News, Events &
            <span className="block text-amber-400">
              Our Stories.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-7 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base"
          >
            Stay connected with the latest developments,
            company announcements, project milestones and
            memorable events from Asmi Garden City.
          </motion.p>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap gap-4"
          >
            <a
              href="#latest-news"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
            >
              Explore Latest News
              <Newspaper size={17} />
            </a>

            <a
              href="#upcoming-events"
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-amber-400 hover:text-amber-400"
            >
              Upcoming Events
              <CalendarDays size={17} />
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#featured-news"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 0.8 },
            y: { duration: 1.5, repeat: Infinity },
          }}
          aria-label="Scroll to featured news"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-white/70 transition hover:text-amber-400 sm:block"
        >
          <ArrowDown size={24} />
        </motion.a>

      </div>
    </section>
  );
};

export default NewsEventsHero;
