
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

const PropertyMediaGallery = ({ images = [] }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    "All",
    ...new Set(images.map((item) => item.category)),
  ];

  const filteredImages =
    activeCategory === "All"
      ? images
      : images.filter((item) => item.category === activeCategory);

  const currentIndex = filteredImages.findIndex(
    (item) => item.id === selectedImage?.id
  );

  const navigateImage = (direction) => {
    const nextIndex =
      (currentIndex + direction + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[nextIndex]);
  };

  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-[3px] text-amber-600">
              Visual Experience
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              Explore Every Corner
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
              Explore the exterior architecture and beautifully
              designed interior spaces of this property.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Images size={18} />
            {images.length} Photos
          </div>
        </div>

        <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                activeCategory === category
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredImages.map((item, index) => (
            <button
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className={`group relative overflow-hidden rounded-2xl text-left ${
                index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className={`w-full object-cover transition duration-700 group-hover:scale-105 ${
                  index === 0 ? "h-[380px] sm:h-[500px]" : "h-60"
                }`}
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
                  {item.category}
                </p>
                <h3 className="mt-1 text-lg font-bold">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {selectedImage && (
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white"
              aria-label="Close gallery"
            >
              <X />
            </button>

            <button
              onClick={(event) => {
                event.stopPropagation();
                navigateImage(-1);
              }}
              className="absolute left-3 rounded-full bg-white/10 p-3 text-white sm:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft />
            </button>

            <div
              className="max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="max-h-[80vh] w-full rounded-xl object-contain"
              />

              <p className="mt-4 text-center text-white">
                {selectedImage.title}
              </p>
            </div>

            <button
              onClick={(event) => {
                event.stopPropagation();
                navigateImage(1);
              }}
              className="absolute right-3 rounded-full bg-white/10 p-3 text-white sm:right-8"
              aria-label="Next image"
            >
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default PropertyMediaGallery;
