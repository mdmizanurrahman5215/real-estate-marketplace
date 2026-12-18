
import { Phone, Mail, MessageCircle, ArrowUpRight } from "lucide-react";

const PropertySalesTeam = ({ agents = [] }) => {
  return (
    <section id="property-sales-team" className="py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mb-10">
          <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-600">
            Personal Assistance
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Talk to Our Property Experts
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
            Need help choosing an apartment? Contact our sales team
            for pricing, availability and property visits.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className="flex flex-col gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
            >
              <img
                src={agent.image}
                alt={agent.name}
                className="h-28 w-28 rounded-2xl object-cover"
                loading="lazy"
              />

              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900">
                  {agent.name}
                </h3>

                <p className="mt-1 text-sm text-amber-600">
                  {agent.designation}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={`tel:${agent.phone}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-700"
                  >
                    <Phone size={15} />
                    Call
                  </a>

                  <a
                    href={`https://wa.me/${agent.phone.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700"
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>

                  <a
                    href={`mailto:${agent.email}`}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Mail size={15} />
                    Email
                  </a>
                </div>
              </div>

              <ArrowUpRight
                size={20}
                className="hidden text-slate-400 sm:block"
              />
            </div>
          ))}
        </div>

        {agents.length === 0 && (
          <p className="rounded-xl bg-slate-50 p-8 text-center text-sm text-slate-500">
            Sales contact information is currently unavailable.
          </p>
        )}
      </div>
    </section>
  );
};

export default PropertySalesTeam;
