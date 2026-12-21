import { useLayoutEffect, useRef } from "react";
import { House } from "lucide-react";
import gsap from "gsap";

import backpackItems from "../../config/portfolio/backpack";

function Backpack({ theme = "night", onSelectSection, onClose }) {
  const isNight = theme === "night";
  const itemsRef = useRef(null);

  useLayoutEffect(() => {
    const container = itemsRef.current;

    if (!container) return;

    const items = container.querySelectorAll("[data-backpack-item]");

    const context = gsap.context(() => {
      gsap.fromTo(
        items,
        {
          autoAlpha: 0,
          y: 50,
          scale: 0,
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.3,
          ease: "power3.out",
          clearProps: "transform",
        },
      );
    }, container);

    return () => context.revert();
  }, []);

  return (
    <div className="absolute inset-0 z-[350] flex items-center justify-center pointer-events-none">
      {/* Background */}
      
      <div
        className={`
          absolute inset-0
          ${isNight ? "bg-black/10" : "bg-white/10"}
        `}
      />

       <button
        type="button"
        onClick={onClose}
        aria-label="Return to scene"
        className={`
          pointer-events-auto
          absolute top-5 right-5 z-20
          flex items-center gap-2
          rounded-sm px-4 py-2
          font-quicksand text-xs
          transition-all duration-300
          hover:-translate-x-1
         bg-black/20 text-white hover:bg-white/20
        
        `}
      >
        <House size={15} />
      </button>

      {/* Items */}
      <div
        ref={itemsRef}
        className="
          relative z-10
          flex flex-col items-center justify-center
          gap-7
          sm:flex-row sm:gap-10
          md:gap-14
          pointer-events-auto
        "
      >
        {backpackItems.map((item) => (
          <button
            key={item.id}
            data-backpack-item
            type="button"
            onClick={() => onSelectSection(item.id)}
            aria-label={`Open ${item.label}`}
            className="
            invisible
            group
            flex flex-row items-center gap-4
            sm:flex-col sm:gap-3
            cursor-pointer
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-orange-400
            rounded-lg
            "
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
              {/* Theme Glow */}
              <div
                className={`
                  absolute inset-[15%]
                  rounded-full blur-2xl
                  transition-all duration-500
                  ${
                    isNight
                      ? "bg-orange-400/10 group-hover:bg-orange-400/35"
                      : "bg-orange-500/10 group-hover:bg-orange-500/30"
                  }
                `}
              />

              <img
                src={item.image}
                alt={item.label}
                draggable="false"
                className={`
                  relative z-10
                  h-full w-full
                  object-contain
                  transition-all duration-500
                  ${
                    isNight
                      ? "drop-shadow-[0_12px_15px_rgba(0,0,0,0.55)] group-hover:drop-shadow-[0_18px_25px_rgba(249,115,22,0.45)]"
                      : "drop-shadow-[0_12px_15px_rgba(0,0,0,0.25)] group-hover:drop-shadow-[0_18px_25px_rgba(234,88,12,0.35)]"
                  }
                `}
              />
            </div>

            {/* Label */}
            <div className="flex flex-col items-start sm:items-center">
              <span
                className={`
                  font-quicksand text-sm font-semibold
                  sm:text-base
                  transition-colors duration-300
                  text-white
                `}
              >
                {item.label}
              </span>

              <span
                className={`
                  mt-1 text-[10px] sm:text-xs
                  transition-colors duration-300
                  text-white/65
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
