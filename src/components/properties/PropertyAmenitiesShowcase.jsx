
import {
  ShieldCheck,
  Camera,
  ArrowUpDown,
  Zap,
  Car,
  Trees,
  Users,
  Flame,
  Check,
} from "lucide-react";

const iconMap = {
  ShieldCheck,
  Camera,
  ArrowUpDown,
  Zap,
  Car,
  Trees,
  Users,
  Flame,
};

const PropertyAmenitiesShowcase = ({ amenities = [] }) => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mb-12 text-center">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-600">
            Lifestyle & Comfort
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Amenities & Facilities
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500">
            Thoughtfully planned facilities designed to make
            everyday living comfortable and convenient.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {amenities.map((amenity) => {
            const Icon = iconMap[amenity.icon] || Check;

            return (
              <div
                key={amenity.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-lg"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                  {amenity.name}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PropertyAmenitiesShowcase;
