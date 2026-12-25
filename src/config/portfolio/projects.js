
const projectsConfig = {
  category: "MY WORK",
  title: "Projects",
  description:
    "A selection of web applications and projects built to explore technologies and solve practical problems.",

  projects: [
    {
      id: "syf",
      name: "SYF",
      subtitle: "File Transfer Application",
      description:
        "A file-sharing application that allows users to upload, share, and download files without creating an account. It includes sharing codes, QR codes, password protection, and expiration options.",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Rest API",
        "PHP",
        "MySQL",
      ],
      image: "/projects/syf.webp",
      links: [
        {
          label: "Live Demo",
          url: "https://syf.site.je/",
        },
      ],
    },

    {
      id: "bunza",
      name: "BUNZA",
      subtitle: "Snack Website Template",
      description:
        "A configurable snack website template featuring product browsing, a shopping cart, and an order confirmation flow through WhatsApp.",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "GSAP",
        
      ],
      image: "/projects/bunza.webp",
      links: [
        {
          label: "Live Demo",
          url: "https://bunza.vercel.app/",
        },
      ],
    },

    {
      id: "today-weather",
      name: "Today Weather",
      subtitle: "Weather Application",
      description:
        "A web project focused on displaying weather information.",
      technologies: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Rest API",
        "Postman"
      ],
      image: "/projects/todayWeather.webp",
      links: [
        {
          label: "Live Demo",
          url: "https://today-weather-pi.vercel.app/",
        },
      ],
    },
  ],
};

export default projectsConfig;
