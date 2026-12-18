
import { Check, BedDouble, Bath, Maximize, Car, ArrowUpRight } from "lucide-react";

const PropertyUnitCatalog = ({ unitTypes = [], onSelect }) => {
  const formatPrice = (value) =>
    `৳${Number(value).toLocaleString("en-BD")}`;

  return (
    <section id="property-units" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-600">
            Apartment Collection
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Find Your Perfect Apartment
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-500">
            Choose from our carefully designed apartment categories
            based on your lifestyle, space requirements and budget.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {unitTypes.map((unit) => (
            <div
              key={unit.id}
              className={`relative overflow-hidden rounded-2xl border bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl ${
                unit.id === "premium"
                  ? "border-amber-400"
                  : "border-slate-200"
              }`}
            >
              {unit.id === "premium" && (
                <span className="absolute right-5 top-5 rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-700">
                  Exclusive
                </span>
              )}

              <p className="text-xs font-bold uppercase tracking-widest text-amber-600">
                {unit.label}
              </p>

              <h3 className="mt-3 text-2xl font-bold text-slate-900">
                {unit.name}
              </h3>

              <div className="mt-6 flex items-end gap-2">
                <span className="text-3xl font-bold text-slate-900">
                  {formatPrice(unit.pricePerSqft)}
                </span>
                <span className="pb-1 text-sm text-slate-500">
                  / sqft
                </span>
              </div>

              <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                <Maximize size={16} />
                {unit.size.toLocaleString("en-US")} sqft
              </div>

              <div className="my-6 grid grid-cols-2 gap-4 border-y border-slate-100 py-6">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <BedDouble size={17} className="text-amber-600" />
                  {unit.bedrooms} Bedrooms
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Bath size={17} className="text-amber-600" />
                  {unit.bathrooms} Bathrooms
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Car size={17} className="text-amber-600" />
                  {unit.parking} Parking
                </div>

                <div className="text-sm text-slate-600">
                  {unit.balconies} Balconies
                </div>
              </div>

              <div className="mb-6 space-y-3">
                {unit.features?.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <Check size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mb-6 rounded-xl bg-slate-50 p-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total units</span>
                  <strong>{unit.totalUnits}</strong>
                </div>

                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-slate-500">Available</span>
                  <strong className="text-emerald-600">
                    {unit.availableUnits}
                  </strong>
                </div>

                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-emerald-500"
                    style={{
                      width: `${
                        unit.totalUnits
                          ? (unit.availableUnits / unit.totalUnits) * 100
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>

              <p className="mb-5 text-xl font-bold text-slate-900">
                {formatPrice(unit.size * unit.pricePerSqft)}
                <span className="ml-1 text-xs font-normal text-slate-500">
                  estimated total
                </span>
              </p>

              <button
                onClick={() => onSelect?.(unit)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-4 text-sm font-bold text-white transition hover:bg-amber-500 hover:text-slate-950"
              >
                Explore This Unit
                <ArrowUpRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyUnitCatalog;
