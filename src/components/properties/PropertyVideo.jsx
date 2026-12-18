
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

const PropertyVideo = ({ property }) => {
  const video = property?.video;

  if (!video?.youtubeId) return null;

  return (
    <section
      id="property-video"
      className="scroll-mt-28 bg-[var(--color-surface)] px-5 py-20 sm:px-8 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-amber-500">
            Project Experience
          </span>

          <h2 className="mt-4 text-3xl font-bold text-[var(--color-text-primary)] sm:text-5xl">
            {video.title || "Explore Our Project"}
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[var(--color-text-secondary)]">
            {video.description}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-slate-950 shadow-2xl"
        >
          <div className="aspect-video">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.youtubeId)}`}
              title={video.title || "Property video"}
              className="h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <div className="pointer-events-none absolute left-5 top-5 flex items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
            <PlayCircle size={16} />
            Project Video
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PropertyVideo;
