
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Construction,
  Mail,
  Phone,
} from "lucide-react";

const BOOKING_PHONE = "+880 1XXX-XXXXXX";
const BOOKING_EMAIL = "info@yourdomain.com";

const Booking = () => {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-16 text-slate-900 dark:bg-slate-950 dark:text-white sm:px-6">
      <div className="mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-2xl rounded-3xl border border-slate-200 bg-white p-7 text-center shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none sm:p-12"
        >
          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <Construction size={38} />
          </div>

          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:bg-amber-500/10 dark:text-amber-400">
            <Clock size={14} />
            Coming Soon
          </span>

          <h1 className="mb-5 text-3xl font-bold tracking-tight sm:text-5xl">
            Booking Experience
            <span className="mt-2 block text-indigo-600 dark:text-indigo-400">
              Coming Soon!
            </span>
          </h1>

          <p className="mx-auto mb-9 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            We're currently developing our online booking system to make your
            property reservation experience easier and more convenient.
            Our booking service will be available soon.
          </p>

          <div className="mb-9 grid gap-4 text-left sm:grid-cols-2">
            <a
              href={`tel:${BOOKING_PHONE}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-400 dark:border-slate-700 dark:hover:border-indigo-500"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <Phone size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Call for Booking
                </p>
                <p className="truncate text-sm font-semibold">
                  {BOOKING_PHONE}
                </p>
              </div>

              <ArrowUpRight className="ml-auto shrink-0 text-slate-400" size={18} />
            </a>

            <a
              href={`mailto:${BOOKING_EMAIL}`}
              className="flex items-center gap-4 rounded-2xl border border-slate-200 p-4 transition hover:border-indigo-400 dark:border-slate-700 dark:hover:border-indigo-500"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                <Mail size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Email Us
                </p>
                <p className="truncate text-sm font-semibold">
                  {BOOKING_EMAIL}
                </p>
              </div>

              <ArrowUpRight className="ml-auto shrink-0 text-slate-400" size={18} />
            </a>
          </div>

          <div className="mb-8 flex items-center justify-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <CalendarDays size={17} />
            <span>Our team is preparing something better for you.</span>
          </div>

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            <ArrowLeft size={17} />
            Back to Homepage
          </Link>
        </motion.div>
      </div>
    </main>
  );
};

export default Booking;
