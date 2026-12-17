
import { useMemo } from "react";
import { ArrowUpRight, Radio } from "lucide-react";
import { Link } from "react-router-dom";
import { announcements } from "../../data/announcements";

const categoryStyles = {
  NEW: "bg-emerald-500/15 text-emerald-500",
  UPDATE: "bg-indigo-500/15 text-indigo-500",
  OFFER: "bg-orange-500/15 text-orange-500",
  EVENT: "bg-purple-500/15 text-purple-500",
  NOTICE: "bg-amber-500/15 text-amber-500",
};

const NewsTicker = () => {
  const activeAnnouncements = useMemo(
    () => announcements.filter((item) => item.isActive),
    []
  );

  if (!activeAnnouncements.length) return null;

  return (
   <section className="fixed inset-x-0 top-[88px] z-[99] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center px-5 sm:px-8">

        {/* Fixed Ticker Label */}
        <div className="relative z-20 flex shrink-0 items-center gap-2 bg-[var(--color-surface)] py-4 pr-5">
          <Radio size={17} className="shrink-0 text-indigo-500" />

          <span className="whitespace-nowrap text-xs font-extrabold tracking-wider text-[var(--color-text-primary)] sm:text-sm">
            ASMI GARDEN CITY
          </span>

          <span className="hidden whitespace-nowrap text-xs font-semibold text-indigo-500 sm:inline">
            UPDATES
          </span>
        </div>

        {/* Scrolling Content */}
        <div className="relative min-w-0 flex-1 overflow-hidden">
          <div className="news-ticker-track flex w-max items-center">
            {[...activeAnnouncements, ...activeAnnouncements].map(
              (item, index) => (
                <Link
                  key={`${item.id}-${index}`}
                  to={item.link || "/"}
                  aria-hidden={index >= activeAnnouncements.length}
                  tabIndex={index >= activeAnnouncements.length ? -1 : 0}
                  className="group flex shrink-0 items-center gap-3 px-5 py-4"
                >
                  <span
                    className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider ${
                      categoryStyles[item.category] ||
                      "bg-slate-500/15 text-slate-500"
                    }`}
                  >
                    {item.category}
                  </span>

                  <span className="whitespace-nowrap text-sm font-medium text-[var(--color-text-secondary)] transition-colors group-hover:text-indigo-500">
                    {item.title}
                  </span>

                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-[var(--color-text-secondary)] transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-500"
                  />
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsTicker;
