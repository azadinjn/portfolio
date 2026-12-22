
import { MapPin, Code2, Target } from "lucide-react";

import aboutConfig from "../../../config/portfolio/about";

function AboutSection({ theme }) {
  const {
    category,
    title,
    description,
    profile,
    introduction,
    objective,
  } = aboutConfig;

  const isNight = theme === "night";

  const styles = {
    heading: isNight ? "text-white" : "text-[#171717]",
    body: isNight ? "text-white/60" : "text-black/60",
    muted: isNight ? "text-white/40" : "text-black/45",
    accent: isNight ? "text-orange-300" : "text-orange-700",

    card: isNight
      ? "border-white/[0.08] bg-white/[0.025]"
      : "border-black/[0.07] bg-black/[0.015]",

    icon: isNight
      ? "bg-orange-300/10 text-orange-300"
      : "bg-orange-700/10 text-orange-700",

    divider: isNight
      ? "border-white/[0.08]"
      : "border-black/[0.08]",
  };

  const contentBlocks = [
    {
      title: introduction.title,
      description: introduction.description,
      icon: Code2,
    },
    {
      title: objective.title,
      description: objective.description,
      icon: Target,
    },
  ];

  return (
    <section className="mx-auto w-full max-w-4xl">
      {/* Introduction */}
      <div>
        <p
          className={`
            mb-2.5 font-quicksand text-[9px] font-semibold
            tracking-[0.22em] sm:mb-3 sm:text-xs
            sm:tracking-[0.25em]
            ${styles.accent}
          `}
        >
          {category}
        </p>

        <h2
          className={`
            font-quicksand text-2xl font-semibold
            tracking-tight sm:text-4xl
            ${styles.heading}
          `}
        >
          {title}
        </h2>

        <p
          className={`
            mt-3 max-w-2xl font-quicksand
            text-[11px] font-medium leading-6
            sm:mt-4 sm:text-sm sm:leading-7
            ${styles.body}
          `}
        >
          {description}
        </p>
      </div>

      {/* Profile */}
      <div
        className={`
          mt-7 flex flex-col gap-4 border-y py-5
          sm:mt-9 sm:flex-row sm:items-center
          sm:justify-between sm:py-6
          ${styles.divider}
        `}
      >
        <div>
          <h3
            className={`
              font-quicksand text-xl font-semibold
              tracking-tight sm:text-2xl
              ${styles.heading}
            `}
          >
            {profile.name}
          </h3>

          <p
            className={`
              mt-1.5 font-quicksand text-xs font-medium
              sm:text-sm ${styles.accent}
            `}
          >
            {profile.role}
          </p>
        </div>

        <div
          className={`
            flex items-center gap-2 font-quicksand
            text-[10px] font-medium sm:text-xs
            ${styles.muted}
          `}
        >
          <MapPin size={14} className="shrink-0" />
          <span>{profile.location}</span>
        </div>
      </div>

      {/* Professional Information */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-5">
        {contentBlocks.map((block, index) => {
          const Icon = block.icon;

          return (
            <article
              key={block.title}
              className={`
                rounded-sm border p-4
                sm:p-5 lg:p-6
                ${styles.card}
              `}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`
                    flex h-9 w-9 items-center justify-center
                    rounded-sm ${styles.icon}
                  `}
                >
                  <Icon size={17} />
                </div>

                <span
                  className={`
                    font-quicksand text-[10px] font-semibold
                    tracking-widest ${styles.muted}
                  `}
                >
                  0{index + 1}
                </span>
              </div>

              <h3
                className={`
                  mt-5 font-quicksand text-sm font-semibold
                  sm:text-base ${styles.heading}
                `}
              >
                {block.title}
              </h3>

              <p
                className={`
                  mt-2.5 font-quicksand text-[11px]
                  font-medium leading-6 sm:text-xs
                  sm:leading-7 ${styles.body}
                `}
              >
                {block.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default AboutSection;
