
import { motion } from "framer-motion";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  EffectFade,
  Navigation,
  Pagination,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { banners } from "../../data/banners";

const textVariants = {
  hidden: {
    opacity: 0,
    y: 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const HeroSection = () => {
  return (
    <section className="relative min-h-[650px] overflow-hidden bg-slate-950 md:min-h-[760px]">

      <Swiper
        modules={[Autoplay, EffectFade, Navigation, Pagination]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={true}
        speed={1500}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
          pauseOnMouseEnter: false,
        }}
        navigation={{
          prevEl: ".hero-prev",
          nextEl: ".hero-next",
        }}
        pagination={{
          clickable: true,
          el: ".hero-pagination",
        }}
        className="hero-swiper absolute inset-0 h-full w-full"
      >
        {banners.map((banner) => (
          <SwiperSlide key={banner.id}>
            <div className="relative flex min-h-[650px] items-center justify-center md:min-h-[760px]">

              {/* Background Image */}
              <img
                src={banner.image}
                alt={`${banner.place}, ${banner.city}`}
                className="absolute inset-0 h-full w-full object-cover object-center scale-95"
                fetchPriority={banner.id === 1 ? "high" : "auto"}
                loading={banner.id === 1 ? "eager" : "lazy"}
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/75 via-slate-950/40 to-slate-950/10" />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-slate-950/20" />

              {/* Center Content */}
              <div className="relative z-10 mx-auto flex w-full max-w-[1280px] justify-center px-5 text-center sm:px-8 lg:px-10">

                <motion.div
                  key={banner.id}
                  initial="hidden"
                  animate="visible"
                  className="flex max-w-4xl flex-col items-center"
                >
                  {/* Greeting */}
                  <motion.div
                    variants={textVariants}
                    className="mb-6 inline-flex items-center justify-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-white shadow-lg backdrop-blur-xl"
                  >
                    <span className="h-2 w-2 rounded-full bg-[#FF7657]" />
                    {banner.greeting}
                  </motion.div>

                  {/* Place Name */}
                  <motion.h1
                    variants={textVariants}
                    className="font-serif text-5xl font-semibold leading-tight tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
                  >
                    {banner.place}
                  </motion.h1>

                  {/* Location */}
                  <motion.div
                    variants={textVariants}
                    className="mt-5 flex items-center justify-center gap-2 text-sm font-medium tracking-wider text-white/75 sm:text-base"
                  >
                    <MapPin
                      size={17}
                      className="shrink-0 text-[#FF7657]"
                    />

                    <span>{banner.city}</span>
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Slider Controls */}
      <div className="pointer-events-none absolute bottom-7 left-5 right-5 z-20 mx-auto flex max-w-[1280px] items-center justify-between sm:left-8 sm:right-8 lg:left-10 lg:right-10">

        {/* Pagination */}
        <div className="hero-pagination pointer-events-auto flex items-center gap-2" />

        {/* Navigation */}
        <div className="pointer-events-auto flex items-center gap-3">

          <button
            type="button"
            aria-label="Previous banner"
            className="hero-prev flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white/25"
          >
            <ChevronLeft size={21} />
          </button>

          <button
            type="button"
            aria-label="Next banner"
            className="hero-next flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-xl transition hover:bg-white/25"
          >
            <ChevronRight size={21} />
          </button>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
