
import { ArrowLeft, X } from "lucide-react";

import AboutSection from "./sections/AboutSection";
import ContactSection from "./sections/ContactSection";
import ProjectsSection from "./sections/ProjectsSection";
import SkillsSection from "./sections/SkillsSection";
import EducationSection from "./sections/EducationSection";

const sectionComponents = {
  about: AboutSection,
  contact: ContactSection,
  projects: ProjectsSection,
  skills: SkillsSection,
  education: EducationSection,
};

function PortfolioPanel({ theme, activeSection, activeObject, onBack, onClose }) {
  if (!activeSection) return null;

  const ActiveSection = sectionComponents[activeSection];

  if (!ActiveSection) return null;

  const isNight = theme === "night";

  const styles = {
    panel: isNight
      ? "border-white/[0.09] bg-[#111111]/90 text-white shadow-black/30"
      : "border-black/[0.08] bg-[#F7F7F4]/95 text-[#171717] shadow-black/10",

    header: isNight ? "border-white/[0.07]" : "border-black/[0.07]",

    button: isNight
      ? "text-white/60 hover:bg-white/[0.07] hover:text-white"
      : "text-black/55 hover:bg-black/[0.05] hover:text-black",
  };

  return (
    <aside
  className={`
    absolute z-[500]
    flex flex-col overflow-hidden
    rounded-sm border shadow-2xl
    backdrop-blur-2xl
    transition-colors duration-300
    ${styles.panel}

    ${
      activeObject === "backpack"
        ? `
          left-1/2 top-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[85%] h-[90%]
        `
        : `
          left-[30%] right-[3%]
          top-[10%] bottom-[10%]
        `
    }

    max-[640px]:left-1/2
    max-[640px]:right-auto
    max-[640px]:top-1/2
    max-[640px]:bottom-auto
    max-[640px]:w-[min(90%,380px)]
    max-[640px]:h-[min(85%,650px)]
    max-[640px]:-translate-x-1/2
    max-[640px]:-translate-y-1/2
    max-[640px]:rounded-xl
  `}
>
    
      <header
        className={`
          flex shrink-0 items-center justify-between
          border-b px-3 py-2.5 sm:px-5 sm:py-4
          ${styles.header}
        `}
      >
        <button
          type="button"
          onClick={onBack}
          className={`
            flex items-center gap-1.5
            rounded-lg px-2 py-1.5
            text-xs transition-colors duration-200
            sm:gap-2 sm:px-3 sm:py-2 sm:text-sm
            ${styles.button}
          `}
          aria-label="Back"
        >
          <ArrowLeft size={16} />
          <span className="font-quicksand font-medium">Back</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          className={`
            flex h-8 w-8 items-center justify-center
            rounded-lg transition-colors duration-200
            ${styles.button}
          `}
          aria-label="Close portfolio panel"
        >
          <X size={17} />
        </button>
      </header>

      <div
        className={`
          min-h-0 flex-1 overflow-y-auto overscroll-contain
          px-3 py-5 sm:px-6 sm:py-7 lg:px-9 lg:py-9
          portfolio-scroll
          ${isNight ? "dark-scroll" : "light-scroll"}
        `}
      >
        <ActiveSection
          theme={theme}
          activeSection={activeSection}
        />
      </div>
    </aside>
  );
}

export default PortfolioPanel;
