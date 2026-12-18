
import backpackItems from "../../config/portfolio/backpack";

function Backpack({ theme = "night", onSelectSection }) {
  const isNight = theme === "night";

  return (
    <div className="absolute inset-0 z-[350] flex items-center justify-center pointer-events-none">
      {/* Background */}
      <div
        className={`
          absolute inset-0
          backdrop-blur-[2px]
          ${isNight ? "bg-black/10" : "bg-white/10"}
        `}
      />

      {/* Items */}
      <div
        className="
          relative z-10
          flex flex-col items-center justify-center
          gap-7
          sm:flex-row sm:gap-10
          md:gap-14
          pointer-events-auto
        "
      >
        {backpackItems.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectSection(item.id)}
            aria-label={`Open ${item.label}`}
            className="
              group
              flex flex-row items-center gap-4
              sm:flex-col sm:gap-3
              cursor-pointer
              transition-all duration-300
              hover:scale-105
              active:scale-95
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-orange-400
              rounded-lg
            "
            style={{ transitionDelay: `${index * 50}ms` }}
          >
            {/* Image */}
            <div
              className="
                relative
                flex h-24 w-24 shrink-0
                items-center justify-center
                sm:h-36 sm:w-36
                md:h-44 md:w-44
                transition-all duration-300
                group-hover:-translate-y-2
              "
            >
              {/* Glow */}
              <div
                className="
                  absolute inset-[15%]
                  rounded-full
                  bg-orange-400/0
                  blur-2xl
                  transition-all duration-300
                  group-hover:bg-orange-400/25
                "
              />

              <img
                src={item.image}
                alt={item.label}
                draggable="false"
                className="
                  relative z-10
                  h-full w-full
                  object-contain
                  drop-shadow-[0_12px_15px_rgba(0,0,0,0.45)]
                  transition-all duration-300
                  group-hover:drop-shadow-[0_18px_25px_rgba(249,115,22,0.35)]
                "
              />
            </div>

            {/* Label */}
            <div className="flex flex-col items-start sm:items-center">
              <span
                className={`
                  font-quicksand
                  text-sm font-semibold
                  sm:text-base
                  transition-colors duration-300
                  ${
                    isNight
                      ? "text-white/75 group-hover:text-orange-300"
                      : "text-black/75 group-hover:text-orange-600"
                  }
                `}
              >
                {item.label}
              </span>

              <span
                className={`
                  mt-1 text-[10px]
                  sm:text-xs
                  ${
                    isNight
                      ? "text-white/40"
                      : "text-black/40"
                  }
                `}
              >
                {item.description}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export default Backpack;
