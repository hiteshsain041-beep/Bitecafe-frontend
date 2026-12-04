export default function CategoryFilter({ categories, active, onChange, counts }) {
  return (
    <div className="flex items-center gap-3 w-max">
      {categories.map(({ id, label, emoji }) => {
        const isActive = active === id;
        const count    = counts?.[id] ?? 0;

        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-poppins font-semibold
                        text-sm border-2 transition-all duration-200 select-none
                        ${isActive
                          ? "bg-coffee-400 border-coffee-400 text-cream-50 shadow-md shadow-coffee-400/30 scale-105"
                          : "bg-white border-cream-200 text-coffee-300 hover:border-coffee-200 hover:text-coffee-500 hover:bg-cream-50 hover:-translate-y-0.5"
                        }`}
          >
            <span className="text-base leading-none">{emoji}</span>
            <span>{label}</span>
            {/* Item count pill */}
            <span
              className={`text-[11px] font-bold px-2 py-0.5 rounded-full leading-none transition-colors duration-200
                ${isActive
                  ? "bg-white/20 text-cream-50"
                  : "bg-cream-200 text-coffee-300"
                }`}
            >
              {id === "all" ? counts?.__total ?? 0 : count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
