
const sectionContent = {
  projects: {
    category: "MY WORK",
    title: "Projects",
    description: "A collection of projects I have worked on.",
  },
  education: {
    category: "MY JOURNEY",
    title: "Education",
    description: "My academic background and learning journey.",
  },
  skills: {
    category: "WHAT I USE",
    title: "Skills",
    description: "Technologies and tools I am learning and using.",
  },
};

function BackpackSection({ activeSection, theme }) {
  const content = sectionContent[activeSection];

  if (!content) return null;

  const isNight = theme === "night";

  return (
    <section className="mx-auto w-full max-w-3xl">
      <p className={`mb-3 text-xs font-semibold tracking-[0.25em] ${
        isNight ? "text-orange-300" : "text-orange-600"
      }`}>
        {content.category}
      </p>

      <h2 className={`text-3xl font-semibold tracking-tight sm:text-4xl ${
        isNight ? "text-white" : "text-[#171717]"
      }`}>
        {content.title}
      </h2>

      <p className={`mt-4 text-sm leading-7 ${
        isNight ? "text-white/60" : "text-black/60"
      }`}>
        {content.description}
      </p>

      <div className={`mt-8 border-t pt-6 ${
        isNight ? "border-white/10" : "border-black/10"
      }`}>
        <p className={isNight ? "text-white/40" : "text-black/40"}>
          Section content will be added here.
        </p>
      </div>
    </section>
  );
}

export default BackpackSection;
