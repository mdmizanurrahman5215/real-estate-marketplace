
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
    <section className="fixed inset-x-0 top-0 z-[110] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
      <div className="mx-auto flex h-11 max-w-7xl items-center px-4 sm:px-6 lg:px-8">

        {/* Fixed Ticker Label */}
        <div className="relative z-20 flex h-full shrink-0 items-center gap-2 bg-[var(--color-surface)] pr-4 sm:pr-6">
          <Radio
            size={16}
            className="shrink-0 text-indigo-500"
          />

          <span className="whitespace-nowrap text-[11px] font-extrabold tracking-wider text-[var(--color-text-primary)] sm:text-xs">
            ASMI GARDEN CITY
          </span>

          <span className="hidden whitespace-nowrap text-[10px] font-semibold tracking-wider text-indigo-500 sm:inline">
            UPDATES
          </span>

          <span className="absolute right-0 top-2 bottom-2 w-px bg-[var(--color-border)]" />
        </div>

        {/* Scrolling Content */}
        <div className="relative flex h-full min-w-0 flex-1 items-center overflow-hidden">
          <div className="news-ticker-track flex w-max items-center">
            {[...activeAnnouncements, ...activeAnnouncements].map(
              (item, index) => (
                <Link
                  key={`${item.id}-${index}`}
                  to={item.link || "/"}
                  aria-hidden={index >= activeAnnouncements.length}
                  tabIndex={index >= activeAnnouncements.length ? -1 : 0}
                  className="group flex h-11 shrink-0 items-center gap-3 px-4 sm:px-5"
                >
                  <span
                    className={`whitespace-nowrap rounded-full px-2.5 py-1 text-[9px] font-bold tracking-wider sm:text-[10px] ${
                      categoryStyles[item.category] ||
                      "bg-slate-500/15 text-slate-500"
                    }`}
                  >
                    {item.category}
                  </span>

                  <span className="whitespace-nowrap text-xs font-medium text-[var(--color-text-secondary)] transition-colors group-hover:text-indigo-500 sm:text-sm">
                    {item.title}
                  </span>

                  <ArrowUpRight
                    size={13}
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
