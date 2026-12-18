
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

const PastEvents = ({ events = [] }) => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10">
          <span className="text-sm font-bold uppercase tracking-[3px] text-amber-600">
            Our Memories
          </span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Past Events & Highlights
          </h2>
        </div>

        {events.length ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.id}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    {event.category}
                  </span>

                  <h3 className="mt-3 text-xl font-bold text-slate-900">
                    {event.title}
                  </h3>

                  <p className="mt-3 flex items-center gap-2 text-sm text-slate-500">
                    <CalendarDays size={15} />
                    {event.date}
                  </p>

                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {event.excerpt}
                  </p>

                  <Link
                    to={`/news-events/${event.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-slate-900 hover:text-amber-600"
                  >
                    View Highlights
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="text-slate-500">No past events available.</p>
        )}
      </div>
    </section>
  );
};

export default PastEvents;
