
import { ExternalLink, FolderCode } from "lucide-react";

import projectsConfig from "../../../config/portfolio/projects";

function ProjectsSection({ theme }) {
  const { category, title, description, projects } = projectsConfig;
  const isNight = theme === "night";

  const styles = {
    heading: isNight ? "text-white" : "text-[#171717]",
    body: isNight ? "text-white/60" : "text-black/60",
    muted: isNight ? "text-white/40" : "text-black/45",
    accent: isNight ? "text-orange-300" : "text-orange-700",

    card: isNight
      ? "border-white/[0.08] bg-white/[0.025] hover:bg-white/[0.045]"
      : "border-black/[0.08] bg-black/[0.015] hover:bg-black/[0.035]",

    tag: isNight
      ? "bg-white/[0.06] text-white/65"
      : "bg-black/[0.05] text-black/65",

    link: isNight
      ? "bg-orange-300/10 text-orange-300 hover:bg-orange-300/20"
      : "bg-orange-700/10 text-orange-700 hover:bg-orange-700/15",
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

      {/* Projects */}
      <div className="mt-7 grid grid-cols-1 gap-4 sm:mt-9 lg:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`
              overflow-hidden rounded-sm border
              transition-colors duration-300
              ${styles.card}
            `}
          >
            {/* Image */}
            {project.image && (
              <div className="aspect-[16/9] m-2 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.name} preview`}
                  className=" object-cover"
                  loading="lazy"
                />
              </div>
            )}

            <div className="p-4 sm:p-5">
              {/* Project heading */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p
                    className={`
                      font-quicksand text-[9px] font-semibold
                      tracking-[0.18em] ${styles.muted}
                    `}
                  >
                    PROJECT 0{index + 1}
                  </p>

                  <h3
                    className={`
                      mt-1 font-quicksand text-lg font-semibold
                      ${styles.heading}
                    `}
                  >
                    {project.name}
                  </h3>

                  <p
                    className={`
                      mt-0.5 font-quicksand text-xs font-medium
                      ${styles.accent}
                    `}
                  >
                    {project.subtitle}
                  </p>
                </div>

                <FolderCode
                  size={20}
                  className={`shrink-0 ${styles.muted}`}
                />
              </div>

              {/* Description */}
              <p
                className={`
                  mt-4 font-quicksand text-[11px]
                  font-medium leading-6 sm:text-xs
                  sm:leading-7 ${styles.body}
                `}
              >
                {project.description}
              </p>

              {/* Technologies */}
              {project.technologies.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className={`
                        rounded-sm px-2 py-1
                        font-quicksand text-[9px]
                        font-medium ${styles.tag}
                      `}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              )}

              {/* Links */}
              {project.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`
                        inline-flex items-center gap-2
                        rounded-sm px-3 py-2
                        font-quicksand text-[10px]
                        font-semibold transition-colors
                        ${styles.link}
                      `}
                    >
                      {link.label}
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
