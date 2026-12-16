import { Mail, Globe, Code2, ExternalLink } from "lucide-react";

import contactConfig from "../../../config/portfolio/contact";

const socialIcons = {
  LinkedIn: Globe,
  GitHub: Code2,
};

function ContactSection({ theme }) {
  const { category, title, description, email, socialLinks } = contactConfig;

  const isNight = theme === "night";

  const colors = {
    heading: isNight ? "text-white" : "text-[#171717]",
    body: isNight ? "text-white/65" : "text-black/60",
    muted: isNight ? "text-white/40" : "text-black/45",
    accent: isNight ? "text-orange-300" : "text-orange-700",
    divider: isNight ? "border-white/[0.09]" : "border-black/[0.09]",
    hover: isNight ? "hover:bg-white/[0.035]" : "hover:bg-black/[0.025]",
    icon: isNight
      ? "text-white/65 group-hover:text-orange-300"
      : "text-black/55 group-hover:text-orange-700",
  };

  return (
    <section className="mx-auto w-full max-w-3xl">
      {/* Introduction */}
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
            mt-3 max-w-xl font-quicksand font-medium text-[11px] leading-6
            sm:mt-4 sm:text-sm sm:leading-7
            ${colors.body}
          `}
        >
          {description}
        </p>
      </div>

      {/* Email */}
      <div className="mt-8 sm:mt-10">
        <p
          className={`
            mb-2.5 text-[9px] font-quicksand font-medium tracking-[0.16em]
            sm:mb-3 sm:text-[10px]
            ${colors.muted}
          `}
        >
          EMAIL ADDRESS
        </p>

        <a
          href={email.href}
          className={`
            group flex min-w-0 font-quicksand font-medium items-center gap-3
            border-y py-4
            transition-colors duration-200
            ${colors.divider}
            ${colors.hover}
          `}
        >
          <Mail
            size={19}
            className={`shrink-0 transition-colors ${colors.icon}`}
          />

          <span className="min-w-0 flex-1">
            <span
              className={`
                block text-[10px] font-quicksand font-medium
                ${colors.muted}
              `}
            >
              Send me an email
            </span>

            <span
              className={`
                mt-1 block break-all font-quicksand font-medium text-[11px] 
                sm:text-sm
                ${colors.heading}
              `}
            >
              {email.value}
            </span>
          </span>

          <ExternalLink
            size={14}
            className={`
              shrink-0 transition-colors
              ${colors.muted}
              group-hover:text-orange-400
            `}
          />
        </a>
      </div>

      {/* Social Links */}
      <div className="mt-8 sm:mt-10">
        <p
          className={`
            mb-2.5 text-[9px] font-quicksand font-medium tracking-[0.16em]
            sm:mb-3 sm:text-[10px]
            ${colors.muted}
          `}
        >
          FIND ME ONLINE
        </p>

        <div className={`border-t ${colors.divider}`}>
          {socialLinks.map((social) => {
            const Icon = socialIcons[social.label];

            if (!Icon) return null;

            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`
                  group flex min-w-0 items-center gap-3
                  border-b py-4
                  transition-colors duration-200
                  ${colors.divider}
                  ${colors.hover}
                `}
              >
                <Icon
                  size={19}
                  className={`shrink-0 transition-colors ${colors.icon}`}
                />

                <span className="min-w-0 flex-1">
                  <span
                    className={`
                      block text-xs font-quicksand font-medium
                      sm:text-sm
                      ${colors.heading}
                    `}
                  >
                    {social.label}
                  </span>

                  <span
                    className={`
                      mt-1 block truncate font-quicksand font-medium text-[10px]
                      sm:text-xs
                      ${colors.muted}
                    `}
                  >
                    {social.username}
                  </span>
                </span>

                <ExternalLink
                  size={14}
                  className={`
                    shrink-0 transition-colors
                    ${colors.muted}
                    group-hover:text-orange-400
                  `}
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
