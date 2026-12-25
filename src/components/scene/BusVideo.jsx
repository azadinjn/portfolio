
import { useEffect, useRef } from "react";
import gsap from "gsap";

const VIDEO_SOURCES = {
  day: "/videos/bus-day.mp4",
  night: "/videos/bus-night.mp4",
};

function BusVideo({ src, onTransitionChange }) {
  const dayVideo = useRef(null);
  const nightVideo = useRef(null);

  const initialTheme = src.includes("day") ? "day" : "night";
  const currentTheme = useRef(initialTheme);
  const callbackRef = useRef(onTransitionChange);

  useEffect(() => {
    callbackRef.current = onTransitionChange;
  }, [onTransitionChange]);

  // Initial video setup: load and play only the active video.
  useEffect(() => {
    const activeVideo =
      currentTheme.current === "day"
        ? dayVideo.current
        : nightVideo.current;

    if (!activeVideo) return;

    gsap.set(activeVideo, { opacity: 1 });
    activeVideo.play().catch((error) => {
      console.error("Initial video playback error:", error);
    });
  }, []);

  // Handle theme transition.
  useEffect(() => {
    const nextTheme = src.includes("day") ? "day" : "night";

    if (nextTheme === currentTheme.current) return;

    const videos = {
      day: dayVideo.current,
      night: nightVideo.current,
    };

    const currentVideo = videos[currentTheme.current];
    const nextVideo = videos[nextTheme];

    if (!currentVideo || !nextVideo) return;

    let cancelled = false;
    let started = false;
    let timeline;

    const handleReady = async () => {
      if (cancelled || started) return;
      started = true;

      try {
        if (
          Number.isFinite(nextVideo.duration) &&
          nextVideo.duration > 0
        ) {
          nextVideo.currentTime = Math.min(
            currentVideo.currentTime || 0,
            nextVideo.duration - 0.1,
          );
        }

        await nextVideo.play();

        if (cancelled) {
          nextVideo.pause();
          return;
        }

        gsap.set(currentVideo, { opacity: 1 });
        gsap.set(nextVideo, { opacity: 0 });

        callbackRef.current?.(true);

        timeline = gsap.timeline({
          onComplete: () => {
            currentVideo.pause();
            currentTheme.current = nextTheme;
            callbackRef.current?.(false);
          },
        });

        timeline
          .to(
            currentVideo,
            {
              opacity: 0,
              duration: 1.2,
              ease: "power2.inOut",
            },
            0,
          )
          .to(
            nextVideo,
            {
              opacity: 1,
              duration: 1.2,
              ease: "power2.inOut",
            },
            0,
          );
      } catch (error) {
        console.error("Video transition error:", error);
        callbackRef.current?.(false);
      }
    };

    const handleError = () => {
      if (cancelled) return;

      console.error("Unable to load the next video:", VIDEO_SOURCES[nextTheme]);
      callbackRef.current?.(false);
    };

    if (nextVideo.readyState >= 3) {
      handleReady();
    } else {
      nextVideo.addEventListener("canplay", handleReady);
      nextVideo.addEventListener("error", handleError);

      // Load the inactive video only when the user requests it.
      if (!nextVideo.getAttribute("src")) {
        nextVideo.src = VIDEO_SOURCES[nextTheme];
        nextVideo.load();
      }
    }

    return () => {
      cancelled = true;
      timeline?.kill();

      nextVideo.removeEventListener("canplay", handleReady);
      nextVideo.removeEventListener("error", handleError);
    };
  }, [src]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <video
        ref={dayVideo}
        src={initialTheme === "day" ? VIDEO_SOURCES.day : undefined}
        className="absolute inset-0 h-full w-full object-cover max-[640px]:object-[55%_center]"
        style={{ opacity: 0 }}
        muted
        loop
        playsInline
        preload="metadata"
      />

      <video
        ref={nightVideo}
        src={initialTheme === "night" ? VIDEO_SOURCES.night : undefined}
        className="absolute inset-0 h-full w-full object-cover max-[640px]:object-[55%_center]"
        style={{ opacity: 0 }}
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}

export default BusVideo;
