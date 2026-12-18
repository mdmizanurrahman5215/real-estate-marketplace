
import { useEffect, useMemo, useState } from "react";
import { Calculator, CheckCircle2 } from "lucide-react";

const PropertyRateCalculator = ({
  unitTypes = [],
  selectedUnit = null,
  pricing = {},
}) => {
  const [category, setCategory] = useState(
    selectedUnit?.type || unitTypes[0]?.id || ""
  );

  const [size, setSize] = useState(
    selectedUnit?.size || unitTypes[0]?.size || 1200
  );

  const [includeParking, setIncludeParking] = useState(false);

  const selectedType = unitTypes.find(
    (unit) => unit.id === category
  );

  useEffect(() => {
    if (selectedUnit) {
      setCategory(selectedUnit.type);
      setSize(selectedUnit.size);
    }
  }, [selectedUnit]);

  const calculation = useMemo(() => {
    if (!selectedType) return null;

    const basePrice = size * selectedType.pricePerSqft;
    const parkingCost = includeParking
      ? (pricing.parkingCost || 500000)
      : 0;

    const additionalCharges = pricing.additionalCharges || 0;

    return {
      basePrice,
      parkingCost,
      additionalCharges,
      total: basePrice + parkingCost + additionalCharges,
    };
  }, [size, selectedType, includeParking, pricing]);

  const formatPrice = (amount) =>
    `৳${Number(amount).toLocaleString("en-BD")}`;

  if (!selectedType || !calculation) return null;

  return (
    <section id="property-pricing" className="bg-slate-950 py-20 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">

        <div>
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-400">
            Investment & Pricing
          </span>

          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Calculate Your Apartment Price
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-8 text-slate-400">
            Select your preferred apartment category and size
            to estimate the total property investment.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-slate-400">
                Price per sqft
              </p>
              <p className="mt-2 text-xl font-bold text-amber-400">
                {formatPrice(selectedType.pricePerSqft)}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="text-xs text-slate-400">
                Booking amount
              </p>
              <p className="mt-2 text-xl font-bold">
                {formatPrice(pricing.bookingAmount || 0)}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-7 text-slate-900 shadow-2xl sm:p-9">

          <div className="mb-7 flex items-center gap-3">
            <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
              <Calculator size={22} />
            </div>

            <div>
              <h3 className="text-xl font-bold">
                Price Estimator
              </h3>
              <p className="text-xs text-slate-500">
                Customize your apartment
              </p>
            </div>
          </div>

          <label className="mb-2 block text-sm font-semibold">
            Apartment Category
          </label>

          <select
            value={category}
            onChange={(event) => {
              const nextType = unitTypes.find(
                (unit) => unit.id === event.target.value
              );

              setCategory(event.target.value);

              if (nextType) setSize(nextType.size);
            }}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-amber-500"
          >
            {unitTypes.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.name} — ৳{unit.pricePerSqft.toLocaleString("en-US")}/sqft
              </option>
            ))}
          </select>

          <div className="mb-3 mt-6 flex justify-between text-sm font-semibold">
            <label>Apartment Size</label>
            <span>{size.toLocaleString("en-US")} sqft</span>
          </div>

          <input
            type="range"
            min={selectedType.size}
            max={selectedType.size}
            value={size}
            readOnly
            className="w-full accent-amber-500"
          />

          <div className="mt-2 text-xs text-slate-500">
            Selected unit size: {selectedType.size.toLocaleString("en-US")} sqft
          </div>

          <label className="mt-7 flex cursor-pointer items-center gap-3 rounded-xl bg-slate-50 p-4">
            <input
              type="checkbox"
              checked={includeParking}
              onChange={(event) => setIncludeParking(event.target.checked)}
              className="h-4 w-4 accent-amber-500"
            />
            <span className="text-sm font-medium">
              Include parking — {formatPrice(pricing.parkingCost || 500000)}
            </span>
          </label>

          <div className="mt-7 space-y-4 border-t border-slate-200 pt-6 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-500">Apartment price</span>
              <strong>{formatPrice(calculation.basePrice)}</strong>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Parking</span>
              <strong>{formatPrice(calculation.parkingCost)}</strong>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-500">Additional charges</span>
              <strong>{formatPrice(calculation.additionalCharges)}</strong>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-950 p-5 text-white">
            <p className="text-xs text-slate-400">
              Estimated Total Price
            </p>

            <p className="mt-2 text-3xl font-bold text-amber-400">
              {formatPrice(calculation.total)}
            </p>

            <p className="mt-2 text-xs text-slate-400">
              Final price is subject to actual unit availability
              and the approved sales agreement.
            </p>
          </div>

          <a
            href="#property-sales-team"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-5 py-4 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
          >
            Request This Apartment
            <CheckCircle2 size={18} />
          </a>

        </div>
      </div>
    </section>
  );
};

export default PropertyRateCalculator;
