import { useCallback, useState } from "react";
import Scene from "./components/scene/Scene";
import { Sun, Moon, LoaderCircle } from "lucide-react";

function App() {
  const [theme, setTheme] = useState("night");
  const [isTransitioning, setIsTransitioning] = useState(false);

  const [activeObject, setActiveObject] = useState(null);
  const [activeSection, setActiveSection] = useState(null);

  const handleTransitionChange = useCallback((value) => {
    setIsTransitioning(value);
  }, []);

  const videoSrc =
    theme === "day"
      ? "/videos/bus-day.mp4"
      : "/videos/bus-night.mp4";

  const toggleTheme = () => {
    if (isTransitioning) return;

    setTheme((current) =>
      current === "day" ? "night" : "day"
    );
  };

  // Toggle phone visibility
  const handleTogglePhone = () => {
    if (activeObject === "phone") {
      setActiveObject(null);
      setActiveSection(null);
    } else {
      setActiveObject("phone");
    }
  };

  const handleSelectSection = (section) => {
    setActiveObject("phone");
    setActiveSection(section);
  };

  // Back to phone home screen
  const handleBack = () => {
    setActiveSection(null);
  };

  // Close phone and content panel
  const handleClose = () => {
    setActiveSection(null);
    setActiveObject(null);
  };

  return (
    <Scene
      src={videoSrc}
      theme={theme}
      onTransitionChange={handleTransitionChange}
      activeObject={activeObject}
      activeSection={activeSection}
      onTogglePhone={handleTogglePhone}
      onSelectSection={handleSelectSection}
      onBack={handleBack}
      onClose={handleClose}
    >
      <button
        onClick={toggleTheme}
        disabled={isTransitioning}
        className="
          absolute right-6 top-6 z-50
          flex items-center gap-2
          rounded-full border border-white/20
          bg-black/40 px-4 py-2
          text-sm text-white backdrop-blur-md
          transition hover:bg-black/60
          disabled:opacity-50
        "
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