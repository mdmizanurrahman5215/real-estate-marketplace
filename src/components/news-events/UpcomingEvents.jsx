
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const UpcomingEvents = ({ events = [] }) => {
  return (
    <section id="upcoming-events" className="bg-slate-950 py-20 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="text-sm font-bold uppercase tracking-[3px] text-amber-400">
              Mark Your Calendar
            </span>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Upcoming Events
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-400">
            Stay informed about upcoming showcases, gatherings and activities.
          </p>
        </div>

        {events.length ? (
          <div className="grid gap-7 md:grid-cols-2">
            {events.map((event) => (
              <article
                key={event.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-amber-400/50"
              >
                <img
                  src={event.image}
                  alt={event.title}
                  loading="lazy"
                  className="h-60 w-full object-cover"
                />

                <div className="p-6">
                  <span className="rounded-full bg-amber-400/10 px-3 py-1.5 text-xs font-bold text-amber-400">
                    {event.category}
                  </span>

                  <h3 className="mt-5 text-xl font-bold">
                    {event.title}
                  </h3>

                  <div className="mt-5 space-y-3 text-sm text-slate-400">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={16} className="text-amber-400" />
                      {event.date} {event.time ? `· ${event.time}` : ""}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={16} className="text-amber-400" />
                      {event.location}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-400">
                    {event.excerpt}
                  </p>

                  <Link
                    to={`/news-events/${event.slug}`}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-amber-400 hover:text-amber-300"
                  >
                    Event Details
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-white/10 p-10 text-center text-slate-400">
            No upcoming events announced at the moment.
          </p>
        )}
      </div>
    </section>
  );
};

export default UpcomingEvents;
