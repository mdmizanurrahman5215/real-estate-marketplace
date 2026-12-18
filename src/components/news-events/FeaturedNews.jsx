
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedNews = ({ news = [] }) => {
  const featured = news.find((item) => item?.featured);

  if (!featured) return null;

  return (
    <section id="featured-news" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10">
          <span className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
            Editor's Choice
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Featured Story
          </h2>
        </div>

        <div className="grid overflow-hidden rounded-2xl bg-slate-950 lg:grid-cols-2">
          <div className="min-h-[280px] overflow-hidden">
            <img
              src={featured.image}
              alt={featured.title}
              className="h-full min-h-[280px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </div>

          <div className="flex flex-col justify-center p-7 text-white sm:p-10 lg:p-12">
            <span className="w-fit rounded-full bg-amber-500/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              {featured.category}
            </span>

            <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
              <CalendarDays size={15} />
              {featured.date}
            </div>

            <h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
              {featured.title}
            </h3>

            <p className="mt-5 leading-8 text-slate-400">
              {featured.excerpt}
            </p>

            <Link
              to={`/news-events/${featured.slug}`}
              className="mt-8 inline-flex w-fit items-center gap-2 font-semibold text-amber-400 transition hover:text-amber-300"
            >
              Read Full Story
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedNews;
