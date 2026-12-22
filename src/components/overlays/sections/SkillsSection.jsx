
import {
  Code2,
  Server,
  Database,
  Wrench,
} from "lucide-react";

import skillsConfig from "../../../config/portfolio/skills";

const groupIcons = {
  frontend: Code2,
  backend: Server,
  database: Database,
  tools: Wrench,
};

function SkillsSection({ theme }) {
  const { category, title, description, groups } = skillsConfig;
  const isNight = theme === "night";

  const styles = {
    heading: isNight ? "text-white" : "text-[#171717]",
    body: isNight ? "text-white/60" : "text-black/60",
    muted: isNight ? "text-white/40" : "text-black/45",
    accent: isNight ? "text-orange-300" : "text-orange-700",

    card: isNight
      ? "border-white/[0.08] bg-white/[0.025]"
      : "border-black/[0.08] bg-black/[0.015]",

    icon: isNight
      ? "bg-orange-300/10 text-orange-300"
      : "bg-orange-700/10 text-orange-700",

    skill: isNight
      ? "border-white/[0.07] bg-white/[0.025]"
      : "border-black/[0.07] bg-black/[0.02]",

    status: isNight
      ? "text-orange-300/80"
      : "text-orange-700/80",
  };

  return (
    <section className="mx-auto w-full max-w-5xl">
      {/* Heading */}
      <div>
        <p
          className={`
            mb-2.5 font-quicksand text-[9px] font-semibold
            tracking-[0.22em] sm:mb-3 sm:text-xs
            sm:tracking-[0.25em] ${styles.accent}
          `}
        >
          {category}
        </p>

        <h2
          className={`
            font-quicksand text-2xl font-semibold
            tracking-tight sm:text-4xl ${styles.heading}
          `}
        >
          {title}
        </h2>

        <p
          className={`
            mt-3 max-w-2xl font-quicksand text-[11px]
            font-medium leading-6 sm:mt-4 sm:text-sm
            sm:leading-7 ${styles.body}
          `}
        >
          {description}
        </p>
      </div>

      {/* Skill Groups */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 lg:grid-cols-2">
        {groups.map((group) => {
          const Icon = groupIcons[group.id] || Code2;

          return (
            <article
              key={group.id}
              className={`
                rounded-sm border p-4
                sm:p-5 lg:p-6 ${styles.card}
              `}
            >
              {/* Group Header */}
              <div className="flex items-start gap-3">
                <div
                  className={`
                    flex h-9 w-9 shrink-0 items-center
                    justify-center rounded-sm ${styles.icon}
                  `}
                >
                  <Icon size={17} />
                </div>

                <div>
                  <h3
                    className={`
                      font-quicksand text-sm font-semibold
                      sm:text-base ${styles.heading}
                    `}
                  >
                    {group.title}
                  </h3>

                  <p
                    className={`
                      mt-1 font-quicksand text-[10px]
                      font-medium leading-5 sm:text-xs
                      ${styles.body}
                    `}
                  >
                    {group.description}
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div className="mt-5 flex flex-col gap-2">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`
                      flex flex-wrap items-center
                      justify-between gap-2 rounded-sm
                      border px-3 py-2.5 ${styles.skill}
                    `}
                  >
                    <span
                      className={`
                        font-quicksand text-xs font-semibold
                        ${styles.heading}
                      `}
                    >
                      {skill.name}
                    </span>

                    <span
                      className={`
                        font-quicksand text-[9px]
                        font-medium ${styles.status}
                      `}
                    >
                      {skill.level}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default SkillsSection;
