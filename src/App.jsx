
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

  const handleToggleObject = (object) => {
    if (activeObject === object) {
      setActiveObject(null);
      setActiveSection(null);
    } else {
      setActiveObject(object);
      setActiveSection(null);
    }
  };

  const handleSelectSection = (section) => {
    setActiveSection(section);
  };

  const handleBack = () => {
    setActiveSection(null);
  };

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
      onTogglePhone={() => handleToggleObject("phone")}
      onToggleBackpack={() => handleToggleObject("backpack")}
      onSelectSection={handleSelectSection}
      onBack={handleBack}
      onClose={handleClose}
    >
      <button
        onClick={toggleTheme}
        disabled={isTransitioning}
         aria-label="Switch scene"
        className="
          absolute left-5 top-5 z-50
          flex items-center
          rounded-sm border border-white/20
          bg-black/40 px-4 py-2
          text-sm text-white backdrop-blur-md
          transition hover:bg-black/60
          disabled:opacity-50
        "
      >
        {isTransitioning ? (
          <LoaderCircle size={15} className="animate-spin" />
        ) : theme === "day" ? (
          <Moon size={15} />
        ) : (
          <Sun size={15} />
        )}
      </button>
    </Scene>
  );
}

export default App;
