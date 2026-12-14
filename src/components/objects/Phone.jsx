
import { useEffect, useState } from "react";
import {
  BatteryFull,
  Signal,
  Wifi,
  MessageCircle,
} from "lucide-react";

function getCurrentTime() {
  return new Date().toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function Phone() {
  const [time, setTime] = useState(getCurrentTime);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getCurrentTime());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute bottom-[8%] right-[12%] w-[clamp(175px,21vw,255px)] aspect-[9/19] z-20">

      {/* Earphone cable */}
      <div className="absolute -bottom-5 right-[22%] h-9 w-9 border-b-[3px] border-r-[3px] border-gray-300/80 rounded-br-3xl rotate-[-12deg] z-0" />

      {/* Phone body */}
      <div className="relative h-full w-full rounded-[2.7rem] bg-gradient-to-br from-[#777] via-[#252525] to-[#080808] p-[6px] shadow-[0_25px_70px_rgba(0,0,0,0.55)] ring-1 ring-white/20 z-10">

        {/* Screen */}
        <div className="relative h-full w-full overflow-hidden rounded-[2.35rem] bg-gradient-to-br from-[#e9edf1] via-[#dce4eb] to-[#bfcbd7] text-[#18212b]">

          {/* Wallpaper */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/40 blur-2xl" />
            <div className="absolute bottom-0 -left-16 h-64 w-64 rounded-full bg-[#a7b9ca]/40 blur-3xl" />
          </div>

          {/* Dynamic Island */}
          <div className="absolute left-1/2 top-[9px] -translate-x-1/2 flex h-[22px] w-[76px] items-center justify-center rounded-full bg-black z-20">
            <div className="h-[4px] w-7 rounded-full bg-[#252525]" />
            <div className="absolute right-[10px] h-[6px] w-[6px] rounded-full bg-[#172b43]" />
          </div>

          {/* Status Bar */}
          <div className="relative z-10 flex items-center justify-between px-5 pt-[14px]">

            {/* Time + WhatsApp notification icon */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold">
                {time}
              </span>

              <MessageCircle
                size={11}
                className="text-[#25D366]"
                fill="#000000"
                stroke="white"
                strokeWidth={1}
              />
            </div>

            {/* Network + Battery */}
            <div className="flex items-center gap-[3px]">
              <Signal size={12} strokeWidth={2.5} />
              <Wifi size={12} strokeWidth={2.5} />
              <BatteryFull size={15} strokeWidth={2.2} />
            </div>
          </div>

          {/* Empty Home Screen */}

          {/* Home indicator */}
          <div className="absolute inset-x-0 bottom-5 flex justify-center">
            <div className="h-[4px] w-16 rounded-full bg-black/50" />
          </div>

        </div>
      </div>
    </div>
  );
}

export default Phone;
