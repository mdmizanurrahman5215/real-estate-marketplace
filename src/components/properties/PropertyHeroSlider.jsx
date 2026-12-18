
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowUpRight,
  CalendarDays,
} from "lucide-react";

import { Link } from "react-router-dom";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

const PropertyHeroSlider = ({ property }) => {
  if (!property) return null;

  const locationText =
    typeof property.location === "string"
      ? property.location
      : property.location?.address ||
        property.location?.mapQuery ||
        "";

  return (
    <section className="relative isolate h-[480px] overflow-hidden bg-slate-950 text-white sm:h-[520px] lg:h-[570px]">

      {/* Background Slider */}
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        speed={1000}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        className="absolute inset-0 h-full w-full"
      >
        {property.images?.map((image) => (
          <SwiperSlide key={image.id} className="h-full">
            <img
              src={image.url}
              alt={image.alt || property.name}
              className="h-full w-full object-cover object-center"
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Background Overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-r from-slate-950/80 via-slate-950/50 to-slate-950/40" />

      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/30" />

      {/* Hero Content */}
      <div className="relative z-[2] mx-auto flex h-full max-w-7xl items-center justify-center px-5 py-12 text-center sm:px-8 lg:px-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl"
        >

          {/* Breadcrumb */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-white/70 sm:text-sm">
            <Link to="/" className="transition hover:text-amber-400">
              Home
            </Link>

            <span>/</span>

            <Link
              to="/properties"
              className="transition hover:text-amber-400"
            >
              Properties
            </Link>

            <span>/</span>

            <span className="text-amber-400">
              {property.name}
            </span>
          </div>

          {/* Project Badge */}
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[3px] text-white backdrop-blur-md sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {property.status || "Discover Our Project"}
          </span>

          {/* Project Name */}
          <h1 className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {property.name}
          </h1>

          {/* Subtitle */}
          {property.subtitle && (
            <p className="mt-3 text-lg font-medium text-amber-400 sm:text-xl">
              {property.subtitle}
            </p>
          )}

          {/* Description */}
          {property.description && (
            <p className="mx-auto mt-4 max-w-2xl text-xs leading-7 text-white/75 sm:text-sm sm:leading-8">
              {property.description}
            </p>
          )}

          {/* Location */}
          {locationText && (
            <div className="mt-5 flex items-center justify-center gap-2 text-xs text-white/80 sm:text-sm">
              <MapPin size={17} className="shrink-0 text-amber-400" />
              <span>{locationText}</span>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a
              href="#property-contact"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-xs font-bold text-slate-950 transition duration-300 hover:-translate-y-1 hover:bg-amber-400 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              Schedule a Visit
              <CalendarDays size={17} />
            </a>

            <a
              href="#property-overview"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-xs font-semibold text-white backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/20 sm:px-7 sm:py-3.5 sm:text-sm"
            >
              Explore Project
              <ArrowUpRight size={17} />
            </a>
          </div>

          {/* Price */}
          <p className="mt-5 text-xs font-semibold tracking-wide text-white/80 sm:text-sm">
            {property.price || "Contact for Price"}
          </p>

        </motion.div>
      </div>
    </section>
  );
};

export default PropertyHeroSlider;
