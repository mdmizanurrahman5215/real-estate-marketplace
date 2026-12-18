
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

const NewsGrid = ({ news = [] }) => {
  if (!news.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white py-16 text-center">
        <p className="text-slate-500">
          No news available in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      {news.map((item) => (
        <article
          key={item.id}
          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          <Link
            to={`/news-events/${item.slug}`}
            aria-label={`Read ${item.title}`}
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
              />
            </div>
          </Link>

          <div className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                {item.category}
              </span>

              <span className="flex items-center gap-1.5 text-xs text-slate-500">
                <CalendarDays size={14} />
                {item.date}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-amber-600">
              {item.title}
            </h3>

            <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-500">
              {item.excerpt}
            </p>

            <Link
              to={`/news-events/${item.slug}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-slate-900 transition hover:text-amber-600"
            >
              Read More
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
};

export default NewsGrid;
