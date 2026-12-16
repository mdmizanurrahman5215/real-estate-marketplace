
import { useState } from "react";
import {
  MapPin,
  BedDouble,
  Bath,
  Ruler,
  Heart,
  ArrowUpRight,
} from "lucide-react";

const PropertyCard = ({ property }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/10">

      {/* Property Image */}
      <div className="relative h-60 overflow-hidden sm:h-64">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent opacity-70" />

        {/* Status */}
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900 backdrop-blur-md">
          {property.status}
        </span>

        {property.featured && (
          <span className="absolute bottom-4 left-4 rounded-full bg-[#FF7657] px-3 py-1.5 text-xs font-semibold text-white">
            Featured
          </span>
        )}

        {/* Favorite */}
        <button
          type="button"
          onClick={() => setIsFavorite((prev) => !prev)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg backdrop-blur-md transition hover:scale-110"
        >
          <Heart
            size={19}
            fill={isFavorite ? "#FF7657" : "none"}
            className={isFavorite ? "text-[#FF7657]" : ""}
          />
        </button>
      </div>

      {/* Property Details */}
      <div className="p-5 sm:p-6">

        <div className="flex items-center gap-2 text-xs font-medium text-[var(--color-text-secondary)]">
          <MapPin size={15} className="text-[#FF7657]" />
          {property.location}
        </div>

        <div className="mt-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-serif text-xl font-semibold text-[var(--color-text-primary)] transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">
              {property.title}
            </h3>

            <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
              {property.type}
            </p>
          </div>
        </div>

        {/* Property Features */}
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-[var(--color-border)] pb-5 text-xs text-[var(--color-text-secondary)]">
          <div className="flex items-center gap-1.5">
            <BedDouble size={16} />
            {property.bedrooms} Beds
          </div>

          <div className="flex items-center gap-1.5">
            <Bath size={16} />
            {property.bathrooms} Baths
          </div>

          <div className="flex items-center gap-1.5">
            <Ruler size={16} />
            {property.area}
          </div>
        </div>

        {/* Price and Details */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--color-text-secondary)]">
              {property.status === "For Rent" ? "Monthly Rent" : "Property Price"}
            </p>

            <p className="mt-1 text-lg font-bold text-indigo-600 dark:text-indigo-400">
              {property.price}
            </p>
          </div>

          <a
            href={`/properties/${property.id}`}
            aria-label={`View details for ${property.title}`}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition-all duration-300 hover:bg-[#FF7657]"
          >
            <ArrowUpRight size={21} />
          </a>
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;
