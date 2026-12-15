
import { ArrowLeft, X } from "lucide-react";
import { navigationSections } from "../../data/navigation";

function PortfolioPanel({ activeSection, onBack, onClose }) {
  if (!activeSection) return null;

  const section = navigationSections[activeSection];

  if (!section) return null;

  return (
    <aside
      className="
        absolute z-40
        left-[34%] right-[3%]
        top-[5%] bottom-[5%]
        overflow-hidden
        rounded-3xl
        border border-white/15
        bg-[#101820]/80
        text-white
        shadow-2xl shadow-black/30
        backdrop-blur-xl
        max-[640px]:left-[35%]
        max-[640px]:right-[3%]
      "
    >
      {/* Header */}
      <header className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6 sm:py-5">
        <button
          onClick={onBack}
          className="flex items-center gap-2 rounded-full px-3 py-2 text-sm text-white/75 transition hover:bg-white/10 hover:text-white"
          aria-label="Back to home"
        >
          <ArrowLeft size={18} />
          <span>Back</span>
        </button>

        <button
          onClick={onClose}
          className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
          aria-label="Close portfolio panel"
        >
          <X size={19} />
        </button>
      </header>

      {/* Content */}
      <div className="h-[calc(100%-73px)] overflow-y-auto p-5 sm:p-10">
        <p className="mb-3 text-xs font-semibold tracking-[0.25em] text-orange-300">
          {section.category}
        </p>

        <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">
          {section.title}
        </h2>

        <p className="mt-4 max-w-lg text-sm leading-7 text-white/65 sm:text-base">
          {section.description}
        </p>

        <div className="mt-10 rounded-2xl border border-dashed border-white/20 p-6">
          <p className="text-sm text-white/50">
            {section.title} content will be added in the next steps.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default PortfolioPanel;
