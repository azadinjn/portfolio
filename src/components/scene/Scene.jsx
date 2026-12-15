
import { useEffect, useState } from "react";

import BusVideo from "./BusVideo";
import Phone from "../objects/Phone";
import PortfolioPanel from "../overlays/PortfolioPanel";

// Original video dimensions
const VIDEO_WIDTH = 1280;
const VIDEO_HEIGHT = 720;

// Toggle center in original video coordinates
const TOGGLE_ANCHOR = {
  x: 773,
  y: 414,
};

const TOGGLE_SIZE = 80;

function parseObjectPosition(value) {
  const parts = value.trim().split(/\s+/);

  const parsePart = (part, fallback) => {
    if (!part) return fallback;

    if (part.endsWith("%")) {
      return parseFloat(part) / 100;
    }

    if (part === "left" || part === "top") return 0;
    if (part === "center") return 0.5;
    if (part === "right" || part === "bottom") return 1;

    return fallback;
  };

  return {
    x: parsePart(parts[0], 0.5),
    y: parsePart(parts[1], 0.5),
  };
}

// Convert original video coordinates to viewport coordinates
function getVideoPoint(video, anchor) {
  if (!video) return null;

  const rect = video.getBoundingClientRect();

  const videoWidth = video.videoWidth || VIDEO_WIDTH;
  const videoHeight = video.videoHeight || VIDEO_HEIGHT;

  const scale = Math.max(
    rect.width / videoWidth,
    rect.height / videoHeight
  );

  const renderedWidth = videoWidth * scale;
  const renderedHeight = videoHeight * scale;

  const objectPosition = parseObjectPosition(
    window.getComputedStyle(video).objectPosition
  );

  const offsetX =
    (rect.width - renderedWidth) * objectPosition.x;

  const offsetY =
    (rect.height - renderedHeight) * objectPosition.y;

  return {
    x: rect.left + offsetX + anchor.x * scale,
    y: rect.top + offsetY + anchor.y * scale,
  };
}

function Scene({
  src,
  theme,
  onTransitionChange,
  activeObject,
  activeSection,
  onTogglePhone,
  onSelectSection,
  onBack,
  onClose,
  children,
}) {
  const [togglePosition, setTogglePosition] = useState(null);

  useEffect(() => {
    const videos = document.querySelectorAll("video");

    const updateTogglePosition = () => {
      const video = videos[0];

      if (!video) return;

      const position = getVideoPoint(
        video,
        TOGGLE_ANCHOR
      );

      if (!position) return;

      setTogglePosition(position);
    };

    updateTogglePosition();

    videos.forEach((video) => {
      video.addEventListener("loadedmetadata", updateTogglePosition);
    });

    window.addEventListener("resize", updateTogglePosition);

    const observer = new ResizeObserver(updateTogglePosition);
    observer.observe(document.body);

    return () => {
      videos.forEach((video) => {
        video.removeEventListener("loadedmetadata", updateTogglePosition);
      });

      window.removeEventListener("resize", updateTogglePosition);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="fixed inset-0 overflow-hidden bg-black">
      <BusVideo
        src={src}
        onTransitionChange={onTransitionChange}
      />

      {/* Scene Effects */}
      <div
        className="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      {/* Interactive Objects */}
      <div className="absolute inset-0 z-20">
        {/* Phone */}
        {activeObject === "phone" && (
          <Phone
            theme={theme}
            onSelectSection={onSelectSection}
          />
        )}

        {/* Persistent Phone Toggle */}
        {togglePosition && (
          <button
            type="button"
            onClick={onTogglePhone}
            aria-label={
              activeObject === "phone"
                ? "Hide phone"
                : "Open phone"
            }
            title={
              activeObject === "phone"
                ? "Hide phone"
                : "Open phone"
            }
            className="
              group absolute z-40
              rounded-full border border-white/30
              transition-all duration-300
              hover:scale-110 hover:border-white
              active:scale-90 cursor-pointer
            "
            style={{
              width: TOGGLE_SIZE,
              height: TOGGLE_SIZE,
              left: togglePosition.x - TOGGLE_SIZE / 2,
              top: togglePosition.y - TOGGLE_SIZE / 2,
            }}
          >
            <span
              className="
                pointer-events-none absolute inset-[-5px]
                rounded-full border border-white
                opacity-0 transition-opacity duration-300
                group-hover:opacity-100
              "
            />
          </button>
        )}

        {children}
      </div>

      {/* Content Panel */}
      <PortfolioPanel
        activeSection={activeSection}
        onBack={onBack}
        onClose={onClose}
      />
    </main>
  );
}

export default Scene;
