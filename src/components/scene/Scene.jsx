
import { useEffect, useState } from "react";

import BusVideo from "./BusVideo";
import Phone from "../objects/Phone";
import Backpack from "../objects/Backpack";

import PhoneToggle from "../objects/PhoneToggle";
import BackpackToggle from "../objects/BackpackToggle";

import PortfolioPanel from "../overlays/PortfolioPanel";

// Original video dimensions
const VIDEO_WIDTH = 1280;
const VIDEO_HEIGHT = 720;

// Phone toggle anchor
const PHONE_ANCHOR = {
  x: 773,
  y: 414,
};

// Backpack toggle anchor
const BACKPACK_ANCHOR = {
  x: 580,
  y: 440,
};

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

  const offsetX = (rect.width - renderedWidth) * objectPosition.x;
  const offsetY = (rect.height - renderedHeight) * objectPosition.y;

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
  onToggleBackpack,
  onSelectSection,
  onBack,
  onClose,
  children,
}) {
  const [togglePositions, setTogglePositions] = useState({
    phone: null,
    backpack: null,
  });

  useEffect(() => {
    const videos = document.querySelectorAll("video");

    const updateTogglePositions = () => {
      const video = videos[0];

      if (!video) return;

      const phone = getVideoPoint(video, PHONE_ANCHOR);
      const backpack = getVideoPoint(video, BACKPACK_ANCHOR);

      setTogglePositions({ phone, backpack });
    };

    updateTogglePositions();

    videos.forEach((video) => {
      video.addEventListener("loadedmetadata", updateTogglePositions);
    });

    window.addEventListener("resize", updateTogglePositions);

    const observer = new ResizeObserver(updateTogglePositions);
    observer.observe(document.body);

    return () => {
      videos.forEach((video) => {
        video.removeEventListener("loadedmetadata", updateTogglePositions);
      });

      window.removeEventListener("resize", updateTogglePositions);
      observer.disconnect();
    };
  }, []);

  return (
    <main className="fixed inset-0 overflow-hidden bg-black">
      <BusVideo
        src={src}
        onTransitionChange={onTransitionChange}
      />

      <div
        className="pointer-events-none absolute inset-0 z-10"
        aria-hidden="true"
      />

      <div className="absolute inset-0 z-20">

        {activeObject === "phone" && (
          <Phone
            theme={theme}
            onSelectSection={onSelectSection}
            onClose={onClose}
          />
        )}

        {activeObject === "backpack" &&  (
          <Backpack
            theme={theme}
            onSelectSection={onSelectSection}
            onClose={onClose}
          />
        )}

        <PhoneToggle
          position={togglePositions.phone}
          isActive={activeObject === "phone"}
          onClick={onTogglePhone}
        />

        <BackpackToggle
          position={togglePositions.backpack}
          isActive={activeObject === "backpack"}
          onClick={onToggleBackpack}
        />

        {children}
      </div>

      <PortfolioPanel
        theme={theme}
        activeSection={activeSection}
        activeObject={activeObject}
        onBack={onBack}
        onClose={onClose}
      />
    </main>
  );
}

export default Scene;
