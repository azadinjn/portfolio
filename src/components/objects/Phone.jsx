import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { House } from "lucide-react";

import gsap from "gsap";

import {
  BatteryFull,
  Signal,
  Wifi,
  MessageCircle,
  UserRound,
  Mail,
  Globe,
  Code2,
} from "lucide-react";

function getCurrentTime() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Phone({ onSelectSection, theme = "night" ,onClose,}) {
  const phoneRef = useRef(null);
  const [time, setTime] = useState(getCurrentTime);

  const isNight = theme === "night";

  // Update status bar time
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getCurrentTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Entrance animation
  useLayoutEffect(() => {
    const phone = phoneRef.current;
    if (!phone) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const isMobile = window.matchMedia("(max-width: 640px)").matches;

    const context = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(phone, { autoAlpha: 1 });
        return;
      }

      gsap.fromTo(
        phone,
        {
          autoAlpha: 0,
          x: 0,
          scale: 0.5,
        },
        {
          autoAlpha: 1,
          scale: 1,
          x: isMobile ? 0 : -400,
          duration: 1.4,
          delay: 0.2,
          ease: "power3.out",
        },
      );
    }, phone);

    return () => context.revert();
  }, []);

  const shortcuts = [
    {
      id: "about",
      label: "About",
      icon: UserRound,
      color: "bg-[#3978bd]",
      type: "section",
    },
    {
      id: "contact",
      label: "Contact",
      icon: Mail,
      color: "bg-[#258b78]",
      type: "section",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      icon: Globe,
      color: "bg-[#0A66C2]",
      type: "external",
      url: "https://www.linkedin.com/in/azeddine-jannane-a709243a0/",
    },
    {
      id: "github",
      label: "GitHub",
      icon: Code2,
      color: "bg-[#24292f]",
      type: "external",
      url: "https://github.com/azadinjn",
    },
  ];

  return (
    <>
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
    

    <div
      ref={phoneRef}
      className="
    invisible absolute z-[400]
    left-1/2 top-1/2
    -translate-x-1/2 -translate-y-1/2
    [--pw:clamp(145px,39vw,230px)]
    w-[var(--pw)]
    aspect-[9/19]
    [container-type:inline-size]
    [perspective:1200px]
  "
    >
   

      {/* Ambient Light */}
      <div
        className={`
      pointer-events-none absolute
      -inset-[12%] rounded-[18%] blur-3xl
      transition-colors duration-700
      ${!isNight ? "bg-orange-400/10" : "bg-sky-100/20"}
    `}
      />

      {/* Phone Body */}
      <div
        className={`
      relative z-10 h-full w-full
      rounded-[11cqw] p-[2.2cqw]
      transition-all duration-700
      ${
        !isNight
          ? `
            bg-gradient-to-br
            from-[#c39a78] via-[#302723] to-[#08090d]
            ring-1 ring-orange-100/25
            shadow-[0_25px_65px_rgba(0,0,0,0.8),0_0_25px_rgba(224,130,65,0.16)]
          `
          : `
            bg-gradient-to-br
            from-[#d9e0e6] via-[#424950] to-[#111820]
            ring-1 ring-white/40
            shadow-[0_25px_65px_rgba(0,0,0,0.55),0_0_25px_rgba(210,225,240,0.16)]
          `
      }
    `}
      >
        {/* Side Buttons */}
        <div
          className={`
        absolute -left-[1.5%] top-[22%]
        h-[9cqw] w-[1.5%] rounded-l-md
        ${!isNight ? "bg-[#bd9270]" : "bg-[#b7c0c8]"}
      `}
        />

        <div
          className={`
        absolute -right-[1.5%] top-[27%]
        h-[13cqw] w-[1.5%] rounded-r-md
        ${!isNight ? "bg-[#765b49]" : "bg-[#747e87]"}
      `}
        />

        {/* Screen */}
        <div
          className="
        relative h-full w-full overflow-hidden
        rounded-[9.5cqw] text-[#18212b]
        bg-gradient-to-br from-[#edf1f5] via-[#dce5ed] to-[#c4d1df]
        transition-colors duration-700
      "
        >
          {/* Wallpaper */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-[32%] -top-[32%] h-[75cqw] w-[75cqw] rounded-full bg-white/50 blur-3xl" />

            <div className="absolute -bottom-[32%] -left-[32%] h-[85cqw] w-[85cqw] rounded-full bg-[#8da9c3]/30 blur-3xl" />
          </div>

          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-[2.1cqw] z-20 flex h-[5.2cqw] w-[17.8cqw] -translate-x-1/2 items-center justify-center rounded-full bg-black">
            <div className="h-[1cqw] w-[6.2cqw] rounded-full bg-[#252525]" />

            <div className="absolute right-[2.3cqw] h-[1.3cqw] w-[1.3cqw] rounded-full bg-[#172b43]" />
          </div>

          {/* Status Bar */}
          <div className="relative z-10 flex items-center justify-between px-[5cqw] pt-[3.4cqw]">
            <div className="flex items-center gap-[1.8cqw]">
              <span className="text-[3.9cqw] font-bold tabular-nums">
                {time}
              </span>

              <MessageCircle
                size={13}
                className="h-[4.5cqw] w-[4.5cqw] text-[#25D366]"
                fill="#000000"
                stroke="white"
                strokeWidth={1.5}
              />
            </div>

            <div className="flex items-center gap-[1.2cqw]">
              <Signal className="h-[4cqw] w-[4cqw]" />
              <Wifi className="h-[4cqw] w-[4cqw]" />
              <BatteryFull className="h-[4.5cqw] w-[4.5cqw]" />
            </div>
          </div>

          {/* Home Screen Shortcuts */}
          <div className="absolute inset-x-0 top-[29%] z-10 grid grid-cols-2 gap-x-[3cqw] gap-y-[6cqw] px-[7cqw]">
            {shortcuts.map((item) => {
              const Icon = item.icon;

              const content = (
                <>
                  <span
                    className={`
                  flex h-[17cqw] w-[17cqw] items-center justify-center
                  rounded-[4cqw] text-white
                  shadow-lg shadow-black/15
                  transition-transform duration-200
                  group-hover:scale-110
                  group-active:scale-95
                  ${item.color}
                `}
                  >
                    <Icon className="h-[7.2cqw] w-[7.2cqw]" strokeWidth={1.8} />
                  </span>

                  <span className="text-[4cqw] font-quicksand text-black">
                    {item.label}
                  </span>
                </>
              );

              return (
                <div key={item.id} className="flex justify-center">
                  {item.type === "external" ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-[2.5cqw]"
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      onClick={() => onSelectSection(item.id)}
                      className="group flex flex-col items-center gap-[2.5cqw]"
                      aria-label={`Open ${item.label}`}
                    >
                      {content}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Home Indicator */}
          <div className="absolute inset-x-0 bottom-[4cqw] z-20 flex justify-center">
            <div className="h-[1cqw] w-[18cqw] rounded-full bg-black/45" />
          </div>

          {/* Screen Reflection */}
          <div
            className={`
          pointer-events-none absolute inset-0 z-10
          bg-gradient-to-br
          ${
            !isNight
              ? "from-orange-100/15 via-transparent to-black/10"
              : "from-white/30 via-transparent to-transparent"
          }
        `}
          />
        </div>

        {/* Metallic Edge Highlight */}
        <div
          className={`
        pointer-events-none absolute inset-0
        rounded-[11cqw] ring-1 ring-inset
        ${!isNight ? "ring-orange-100/25" : "ring-white/35"}
      `}
        />
      </div>
    </div>
    </>
  );
}

export default Phone;
