
const skillsConfig = {
  category: "WHAT I WORK WITH",
  title: "Skills & Technologies",
  description:
    "Technologies and tools I use, practice, and explore while developing web applications.",

  groups: [
    {
      id: "frontend",
      title: "Frontend Development",
      description: "Building user interfaces and responsive web experiences.",
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript" },
        { name: "React" },
        { name: "Tailwind CSS" },
      ],
    },

    {
      id: "backend",
      title: "Backend Development",
      description: "Working with server-side development and APIs.",
      skills: [
        { name: "PHP" },
        { name: "REST APIs" },
      ],
    },

    {
      id: "database",
      title: "Database",
      description: "Working with relational databases.",
      skills: [
        { name: "MySQL" },
      ],
    },

    {
      id: "tools",
      title: "Tools & Workflow",
      description: "Tools and practices used during development.",
      skills: [
        { name: "Git & GitHub" },
        { name: "GSAP" },
        { name: "Vite" },
        { name: "npm" },
        { name: "Postman" },
        { name: "Jira" },
        { name: "Agile & Scrum" },
      ],
    },
  ],
};

export default skillsConfig;
