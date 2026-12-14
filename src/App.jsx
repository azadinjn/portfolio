
import { useCallback, useState } from "react";
import Scene from "./components/scene/Scene";
import { Sun, Moon, LoaderCircle } from "lucide-react";

function App() {
  const [theme, setTheme] = useState("night");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleTransitionChange = useCallback((value) => {
    setIsTransitioning(value);
  }, []);

  const videoSrc =
    theme === "day" ? "/videos/bus-day.mp4" : "/videos/bus-night.mp4";

  const toggleTheme = () => {
    if (isTransitioning) return;

    setTheme((current) => (current === "day" ? "night" : "day"));
  };

  return (
    <Scene
      src={videoSrc}
      onTransitionChange={handleTransitionChange}
    >
      <button
        onClick={toggleTheme}
        disabled={isTransitioning}
        aria-label={
          theme === "day" ? "Switch to night mode" : "Switch to day mode"
        }
        className={`
          absolute left-3 top-3 z-30
          rounded-full border px-3 py-2
          transition-all duration-300
          disabled:cursor-not-allowed disabled:opacity-60
          ${
            theme === "night"
              ? "border-black/10 bg-white text-[#29231e] shadow-lg shadow-black/5 hover:bg-white"
              : "border-white/15 bg-black text-white shadow-lg shadow-black/10 hover:bg-black/60"
          }
        `}
      >
        {isTransitioning ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : theme === "day" ? (
          <Moon size={17} />
        ) : (
          <Sun size={17} />
        )}
      </button>
    </Scene>
  );
}

export default App;
