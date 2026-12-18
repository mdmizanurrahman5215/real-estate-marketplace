
import { Building2, CheckCircle2 } from "lucide-react";

const PropertyBuildingSpecs = ({ specifications = [] }) => {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">

        <div>
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-600">
            Construction & Details
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Building Specifications
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-500">
            Learn more about the construction, structural
            design and essential facilities of this residential project.
          </p>

          <div className="mt-8 flex items-center gap-3 rounded-2xl bg-slate-950 p-6 text-white">
            <div className="rounded-xl bg-white/10 p-3 text-amber-400">
              <Building2 size={28} />
            </div>

            <div>
              <p className="font-bold">Built for Better Living</p>
              <p className="mt-1 text-xs text-slate-400">
                Quality, comfort and functionality.
              </p>
            </div>
          </div>
        </div>

        <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white px-6">
          {specifications.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-4 py-5"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-emerald-600"
                />

                <span className="text-sm text-slate-500">
                  {item.label}
                </span>
              </div>

              <span className="text-right text-sm font-semibold text-slate-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PropertyBuildingSpecs;
