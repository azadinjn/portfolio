
import {
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
} from "react";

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

function Phone({ onSelectSection, theme = "night" }) {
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
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const isMobile = window.matchMedia(
      "(max-width: 640px)"
    ).matches;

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
          scale: 0.5
        },
        {
          autoAlpha: 1,
           scale: 1,
          x: isMobile ? 0 : -400,
          duration: 1.4,
          delay: 0.2,
          ease: "power3.out",
        }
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
      url: "https://www.linkedin.com/",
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
    <div
      ref={phoneRef}
      className="
        invisible absolute z-400
        left-1/2 top-1/2
        -translate-x-1/2 -translate-y-1/2
        [--pw:clamp(175px,18vw,230px)]
        max-[640px]:[--pw:clamp(145px,39vw,180px)]
        w-[var(--pw)]
        aspect-[9/19]
        [perspective:1200px]
      "
    >
      {/* Ambient Light */}
      <div
        className={`
          pointer-events-none absolute
          -inset-8 rounded-[4rem] blur-3xl
          transition-colors duration-700
          ${!isNight ? "bg-orange-400/10" : "bg-sky-100/20"}
        `}
      />

      {/* Earphone cable
      <div
        className={`
          absolute -bottom-4 right-[20%] z-0
          h-10 w-15 rotate-[-27deg]
          rounded-br-3xl border-b-[3px] border-r-[3px]
          ${!isNight ? "border-orange-100/50" : "border-gray-200/90"}
        `}
      /> */}

      {/* Phone Body */}
      <div
        className={`
          relative z-10 h-full w-full
          rounded-[2.5rem] p-[5px]
          transition-all duration-700
          [transform:rotateX(5deg)_rotateY(-4deg)_rotateZ(-1deg)]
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
            absolute -left-[3px] top-[22%]
            h-8 w-[3px] rounded-l-md
            ${!isNight ? "bg-[#bd9270]" : "bg-[#b7c0c8]"}
          `}
        />

        <div
          className={`
            absolute -right-[3px] top-[27%]
            h-11 w-[3px] rounded-r-md
            ${!isNight ? "bg-[#765b49]" : "bg-[#747e87]"}
          `}
        />

        {/* Screen */}
        <div
          className="
            relative h-full w-full overflow-hidden
            rounded-[2.15rem] text-[#18212b]
            bg-gradient-to-br from-[#edf1f5] via-[#dce5ed] to-[#c4d1df]
            transition-colors duration-700
          "
        >
          {/* Wallpaper */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/50 blur-3xl" />

            <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#8da9c3]/30 blur-3xl" />
          </div>

          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-[8px] z-20 flex h-[20px] w-[68px] -translate-x-1/2 items-center justify-center rounded-full bg-black">
            <div className="h-[4px] w-6 rounded-full bg-[#252525]" />

            <div className="absolute right-[9px] h-[5px] w-[5px] rounded-full bg-[#172b43]" />
          </div>

          {/* Status Bar */}
          <div className="relative z-10 flex items-center justify-between px-4 pt-[13px]">
            <div className="flex items-center gap-1.5">
              <span className="text-[9px] font-bold tabular-nums">
                {time}
              </span>

              <MessageCircle
                size={13}
                className="text-[#25D366]"
                fill="#000000"
                stroke="white"
                strokeWidth={1.5}
              />
            </div>

            <div className="flex items-center gap-[3px]">
              <Signal size={11} />
              <Wifi size={11} />
              <BatteryFull size={13} />
            </div>
          </div>

          {/* Home Screen Shortcuts */}
          <div className="absolute inset-x-0 top-[29%] z-10 grid grid-cols-2 gap-x-2 gap-y-6 px-5">
            {shortcuts.map((item) => {
              const Icon = item.icon;

              const content = (
                <>
                  <span
                    className={`
                      flex h-12 w-12 items-center justify-center
                      rounded-[15px] text-white
                      shadow-lg shadow-black/15
                      transition-transform duration-200
                      group-hover:scale-110
                      group-active:scale-95
                      ${item.color}
                    `}
                  >
                    <Icon size={23} strokeWidth={1.8} />
                  </span>

                  <span className="text-[10px] font-medium text-[#253344]">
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
                      className="group flex flex-col items-center gap-2"
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      onClick={() => onSelectSection(item.id)}
                      className="group flex flex-col items-center gap-2"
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
          <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center">
            <div className="h-[4px] w-14 rounded-full bg-black/45" />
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
            rounded-[2.5rem] ring-1 ring-inset
            ${!isNight ? "ring-orange-100/25" : "ring-white/35"}
          `}
        />
      </div>
    </div>
  );
}

export default Phone;
