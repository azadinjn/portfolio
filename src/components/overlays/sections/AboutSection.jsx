import { MapPin } from "lucide-react";

import aboutConfig from "../../../config/portfolio/about";

function AboutSection({ theme }) {
  const { category, title, description, profile, introduction, objective } =
    aboutConfig;

  const isNight = theme === "night";

  const colors = {
    heading: isNight ? "text-white" : "text-[#171717]",
    body: isNight ? "text-white/65" : "text-black/60",
    muted: isNight ? "text-white/40" : "text-black/45",
    accent: isNight ? "text-orange-300" : "text-orange-700",
    divider: isNight ? "border-white/[0.09]" : "border-black/[0.09]",
  };

  return (
    <section className="mx-auto w-full max-w-3xl">
      {/* Heading */}
      <div>
        <p
          className={`
            mb-2.5 text-[9px] font-quicksand font-medium tracking-[0.22em]
            sm:mb-3 sm:text-xs sm:tracking-[0.25em]
            ${colors.accent}
          `}
        >
          {category}
        </p>

        <h2
          className={`
            text-2xl font-quicksand font-medium tracking-tight
            sm:text-4xl
            ${colors.heading}
          `}
        >
          {title}
        </h2>

        <p
          className={`
            mt-3 max-w-xl
            text-[11px] leading-6
            sm:mt-4 sm:text-sm font-quicksand font-medium sm:leading-7
            ${colors.body}
          `}
        >
          {description}
        </p>
      </div>

      {/* Profile */}
      <div className="mt-7 sm:mt-10">
        <h3
          className={`
            text-xl font-quicksand font-medium tracking-tight
            sm:text-2xl
            ${colors.heading}
          `}
        >
          {profile.name}
        </h3>

        <p
          className={`
            mt-1.5 text-xs font-quicksand font-medium font-medium
            sm:text-sm
            ${colors.accent}
          `}
        >
          {profile.role}
        </p>

        <div
          className={`
            mt-3 flex items-center gap-2
            text-[10px] font-quicksand font-medium sm:text-xs
            ${colors.muted}
          `}
        >
          <MapPin size={13} className="shrink-0" />
          <span className="font-quicksand font-medium">{profile.location}</span>
        </div>
      </div>

      {/* About Details */}
      <div className="mt-7 sm:mt-9">
        {/* Introduction */}
        <article className={`border-t pt-5 sm:pt-6 ${colors.divider}`}>
          <h3
            className={`
              text-sm font-quicksand font-medium
              sm:text-lg
              ${colors.heading}
            `}
          >
            {introduction.title}
          </h3>

          <p
            className={`
              mt-2.5 text-[11px] font-quicksand font-medium leading-6
              sm:mt-3 sm:text-sm  sm:leading-8
              ${colors.body}
            `}
          >
            {introduction.description}
          </p>
        </article>

        {/* Objective */}
        <article
          className={`
            mt-5 border-t pt-5
            sm:mt-7 sm:pt-6
            ${colors.divider}
          `}
        >
          <h3
            className={`
              text-sm font-quicksand font-medium
              sm:text-lg
              ${colors.heading}
            `}
          >
            {objective.title}
          </h3>

          <p
            className={`
              mt-2.5 text-[11px] font-quicksand font-medium leading-6
              sm:mt-3 sm:text-sm sm:leading-8
              ${colors.body}
            `}
          >
            {objective.description}
          </p>
        </article>
      </div>
    </section>
  );
}

export default AboutSection;
