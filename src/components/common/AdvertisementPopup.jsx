
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Sparkles,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import { advertisements } from "../../data/advertisements";

const backgroundStyles = {
  indigo: "from-indigo-950 via-indigo-900 to-slate-950",
  coral: "from-orange-950 via-rose-900 to-slate-950",
  purple: "from-purple-950 via-violet-900 to-slate-950",
};

const AdvertisementPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const activeAdvertisement = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);

    return advertisements
      .filter((ad) => {
        return (
          ad.isActive &&
          today >= ad.startDate &&
          today <= ad.endDate
        );
      })
      .sort((a, b) => b.priority - a.priority)[0] || null;
  }, []);

  useEffect(() => {
    if (!activeAdvertisement) return;

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [activeAdvertisement]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!activeAdvertisement) return null;

  const ad = activeAdvertisement;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[1100] flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setIsOpen(false);
            }
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="advertisement-title"
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900"
            initial={{ opacity: 0, y: 35, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.96 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close advertisement"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition hover:bg-black/50"
            >
              <X size={20} />
            </button>

            {/* Advertisement Visual */}
            <div
              className={`relative flex min-h-[420px] flex-col justify-end overflow-hidden bg-gradient-to-br ${
                backgroundStyles[ad.background] || backgroundStyles.indigo
              } p-7 text-white sm:min-h-[460px] sm:p-12`}
            >
              {ad.image ? (
                <img
                  src={ad.image}
                  alt={ad.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
                <>
                  <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
                  <div className="absolute -right-8 -top-12 h-60 w-60 rounded-full border border-white/10" />
                  <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-white/5 blur-3xl" />

                  <div className="absolute right-10 top-14 hidden rotate-12 sm:block">
                    <div className="flex h-44 w-44 items-center justify-center rounded-[2rem] border border-white/15 bg-white/10 backdrop-blur-xl">
                      <Sparkles size={76} className="text-white/80" />
                    </div>
                  </div>
                </>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/65 to-transparent" />

              <div className="relative z-10 max-w-xl">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold tracking-[0.18em] backdrop-blur-md">
                  <Sparkles size={13} />
                  {ad.badge}
                </div>

                <p className="mb-3 text-sm font-semibold text-indigo-200">
                  {ad.subtitle}
                </p>

                <h2
                  id="advertisement-title"
                  className="font-serif text-3xl font-bold leading-tight sm:text-5xl"
                >
                  {ad.title}
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-200 sm:text-base">
                  {ad.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to={ad.ctaLink}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-50"
                  >
                    {ad.ctaText}
                    <ArrowRight size={17} />
                  </Link>

                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <CalendarDays size={15} />
                    <span>Discover something new</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdvertisementPopup;
