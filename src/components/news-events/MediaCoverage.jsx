
import { ArrowUpRight, CalendarDays, Newspaper } from "lucide-react";

const MediaCoverage = ({ coverage = [] }) => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10">
          <span className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
            In The Spotlight
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Media & Press Coverage
          </h2>
        </div>

        {coverage.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {coverage.map((item) => (
              <article
                key={item.id}
                className="flex flex-col gap-5 rounded-2xl border border-slate-200 p-5 transition hover:shadow-lg sm:flex-row"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="h-48 w-full rounded-xl object-cover sm:h-40 sm:w-40"
                />

                <div className="flex flex-1 flex-col justify-center">
                  <span className="flex items-center gap-2 text-xs font-bold uppercase text-amber-600">
                    <Newspaper size={14} />
                    {item.publisher}
                  </span>

                  <h3 className="mt-3 text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                    <CalendarDays size={14} />
                    {item.date}
                  </p>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    {item.excerpt}
                  </p>

                  {item.externalUrl && (
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-amber-600"
                    >
                      Read Publication
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-slate-500">No media coverage available.</p>
        )}
      </div>
    </section>
  );
};

export default MediaCoverage;
