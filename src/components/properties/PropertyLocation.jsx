
import { MapPin, Navigation, ExternalLink } from "lucide-react";

const PropertyLocation = ({ property }) => {
  const location = property?.location;

  if (!location) return null;

  const mapQuery = location.mapQuery || location.address;
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

  return (
    <section
      id="property-location"
      className="scroll-mt-28 bg-[var(--color-surface)] px-5 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[3px] text-amber-500">
            Find Your Place
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
            Project Location
          </h2>

          <div className="mt-5 flex items-start gap-3 text-sm text-[var(--color-text-secondary)]">
            <MapPin className="mt-1 shrink-0 text-amber-500" size={19} />
            <p>{location.address}</p>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.5fr_0.7fr]">
          <div className="min-h-[350px] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)]">
            <iframe
              title={`${property.name} location map`}
              src={mapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[350px] w-full border-0 sm:h-[450px]"
              allowFullScreen
            />
          </div>

          <div className="flex flex-col rounded-3xl border border-[var(--color-border)] bg-[var(--color-background)] p-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-[2px] text-amber-500">
                Nearby Facilities
              </span>

              <h3 className="mt-3 text-2xl font-bold text-[var(--color-text-primary)]">
                Everything Within Reach
              </h3>
            </div>

            <div className="my-7 space-y-5">
              {location.nearbyPlaces?.map((place) => (
                <div key={place} className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-500">
                    <MapPin size={17} />
                  </span>

                  <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                    {place}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-auto inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-4 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950 dark:bg-white dark:text-slate-950 dark:hover:bg-amber-500"
            >
              Get Directions
              <Navigation size={17} />
              <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyLocation;
