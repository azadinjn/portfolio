
import { GraduationCap, MapPin } from "lucide-react";
import educationConfig from "../../../config/portfolio/education";

function EducationSection({ theme }) {
  const isNight = theme === "night";

  const colors = {
    heading: isNight ? "text-white" : "text-[#252525]",
    muted: isNight ? "text-white/55" : "text-black/55",
    card: isNight
      ? "bg-white/[0.04] border-white/10"
      : "bg-black/[0.025] border-black/10",
    accent: "text-orange-500",
    line: isNight ? "bg-white/15" : "bg-black/15",
    iconBg: isNight ? "bg-orange-500/15" : "bg-orange-500/10",
  };

  return (
    <section className="mx-auto w-full max-w-3xl font-quicksand">
      <header className="mb-8">
        <p className={`mb-2 text-xs font-bold tracking-[0.2em] ${colors.accent}`}>
          {educationConfig.category}
        </p>

        <h2 className={`text-3xl font-bold ${colors.heading}`}>
          {educationConfig.title}
        </h2>

        <p className={`mt-3 max-w-xl text-sm leading-6 ${colors.muted}`}>
          {educationConfig.description}
        </p>
      </header>

      <div className="relative space-y-5 pl-2">
        <div
          className={`absolute bottom-6 left-[19px] top-6 w-px ${colors.line}`}
        />

        {educationConfig.timeline.map((item) => (
          <article
            key={item.id}
            className={`relative ml-10 rounded-lg border p-5 ${colors.card}`}
          >
            <div
              className={`absolute -left-[50px] top-5 flex h-10 w-10 items-center justify-center rounded-full ${colors.iconBg}`}
            >
              <GraduationCap size={17} className={colors.accent} />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className={`text-xs font-bold ${colors.accent}`}>
                {item.period}
              </span>

              {item.status && (
                <span
                  className={`rounded-full px-3 py-1 text-[10px] font-semibold ${
                    isNight
                      ? "bg-white/10 text-white/70"
                      : "bg-black/5 text-black/60"
                  }`}
                >
                  {item.status}
                </span>
              )}
            </div>

            <h3 className={`mt-3 text-base font-bold ${colors.heading}`}>
              {item.institution}
            </h3>

            <div className={`mt-2 flex items-center gap-1.5 text-xs ${colors.muted}`}>
              <MapPin size={13} />
              <span>{item.location}</span>
            </div>

            <p className={`mt-3 text-sm font-semibold ${colors.heading}`}>
              {item.qualification}
            </p>

            <p className={`mt-2 text-sm leading-6 ${colors.muted}`}>
              {item.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default EducationSection;
