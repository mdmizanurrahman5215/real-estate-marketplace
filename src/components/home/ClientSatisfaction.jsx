
import { motion } from "framer-motion";
import {
  HeartHandshake,
  Building2,
  Users,
  ThumbsUp,
  Star,
} from "lucide-react";

const satisfactionStats = [
  {
    id: 1,
    icon: Building2,
    value: "25+",
    label: "Projects Delivered",
  },
  {
    id: 2,
    icon: Users,
    value: "500+",
    label: "Happy Clients",
  },
  {
    id: 3,
    icon: ThumbsUp,
    value: "95%",
    label: "Client Satisfaction",
  },
];

const ClientSatisfaction = () => {
  return (
    <section
      id="client-satisfaction"
      className="overflow-hidden bg-[#10172A] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-400/15 text-orange-400">
            <HeartHandshake size={30} />
          </div>

          <span className="mt-6 block text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
            Our Commitment
          </span>

          <h2 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">
            Your Satisfaction,
            <span className="text-orange-400"> Our Success.</span>
          </h2>

          <p className="mt-5 leading-8 text-slate-300">
            We believe that lasting relationships are built through trust,
            transparency, and a commitment to delivering quality.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {satisfactionStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="rounded-3xl border border-white/10 bg-white/[0.05] p-9 text-center backdrop-blur-xl"
              >
                <Icon className="mx-auto text-orange-400" size={32} />

                <h3 className="mt-6 text-4xl font-extrabold sm:text-5xl">
                  {stat.value}
                </h3>

                <p className="mt-3 text-sm font-medium text-slate-300">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex gap-1 text-amber-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star key={star} size={20} fill="currentColor" />
            ))}
          </div>

          <p className="max-w-xl text-sm leading-7 text-slate-300">
            Every client's journey matters to us. We strive to make every
            property experience clear, comfortable, and rewarding.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ClientSatisfaction;
