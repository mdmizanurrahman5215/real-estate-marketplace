
const NewsCategoryFilter = ({
  categories = [],
  activeCategory = "All News",
  onCategoryChange,
}) => {
  return (
    <div className="flex gap-3 overflow-x-auto pb-3">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onCategoryChange?.(category)}
          className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
            activeCategory === category
              ? "border-amber-500 bg-amber-500 text-slate-950"
              : "border-slate-200 bg-white text-slate-600 hover:border-amber-400 hover:text-amber-600"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default NewsCategoryFilter;
