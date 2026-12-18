
import { useMemo, useState } from "react";
import { CheckCircle2, Clock, XCircle, Building2 } from "lucide-react";

const statusConfig = {
  available: {
    label: "Available",
    color: "border-emerald-300 bg-emerald-50 text-emerald-700",
    dot: "bg-emerald-500",
    icon: CheckCircle2,
  },
  reserved: {
    label: "Reserved",
    color: "border-amber-300 bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
    icon: Clock,
  },
  sold: {
    label: "Sold",
    color: "border-slate-300 bg-slate-100 text-slate-500",
    dot: "bg-slate-400",
    icon: XCircle,
  },
};

const PropertyFloorDirectory = ({ units = [], onSelect }) => {
  const floors = useMemo(
    () => [...new Set(units.map((unit) => unit.floor))].sort((a, b) => b - a),
    [units]
  );

  const [activeFloor, setActiveFloor] = useState(floors[0] ?? null);
  const [selectedUnit, setSelectedUnit] = useState(null);

  const floorUnits = units.filter(
    (unit) => unit.floor === activeFloor
  );

  const handleSelect = (unit) => {
    if (unit.status !== "available") return;

    setSelectedUnit(unit.id);
    onSelect?.(unit);
  };

  return (
    <section id="property-availability" className="py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-600">
            Unit Availability
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Select Your Apartment
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Explore available apartments by floor and choose
            the unit that matches your requirements.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">

          {/* Floor Selector */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="mb-5 flex items-center gap-2">
              <Building2 size={20} className="text-amber-600" />
              <h3 className="font-bold text-slate-900">
                Building Floors
              </h3>
            </div>

            <div className="space-y-2">
              {floors.map((floor) => (
                <button
                  key={floor}
                  onClick={() => {
                    setActiveFloor(floor);
                    setSelectedUnit(null);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    activeFloor === floor
                      ? "bg-slate-900 text-white"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <span>Floor {floor}</span>
                  <span>{units.filter((u) => u.floor === floor).length} Units</span>
                </button>
              ))}
            </div>
          </div>

          {/* Unit Grid */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Floor {activeFloor} Apartments
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Select an available apartment.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                {Object.entries(statusConfig).map(([key, config]) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${config.dot}`} />
                    {config.label}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {floorUnits.map((unit) => {
                const config = statusConfig[unit.status] || statusConfig.sold;
                const Icon = config.icon;
                const isSelected = selectedUnit === unit.id;

                return (
                  <button
                    key={unit.id}
                    disabled={unit.status !== "available"}
                    onClick={() => handleSelect(unit)}
                    className={`rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-amber-500 bg-amber-50 ring-2 ring-amber-200"
                        : config.color
                    } ${
                      unit.status === "available"
                        ? "hover:-translate-y-1 hover:shadow-md"
                        : "cursor-not-allowed opacity-80"
                    }`}
                  >
                    <Icon size={19} />

                    <p className="mt-3 font-bold">
                      {unit.id}
                    </p>

                    <p className="mt-1 text-xs capitalize">
                      {unit.type}
                    </p>

                    <p className="mt-2 text-xs">
                      {unit.size.toLocaleString("en-US")} sqft
                    </p>

                    <p className="mt-2 text-[10px] font-semibold uppercase">
                      {config.label}
                    </p>
                  </button>
                );
              })}
            </div>

            {floorUnits.length === 0 && (
              <p className="py-12 text-center text-sm text-slate-500">
                No apartment information is available for this floor.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PropertyFloorDirectory;
