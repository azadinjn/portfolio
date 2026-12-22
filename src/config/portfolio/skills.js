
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
        { name: "HTML", level: "Good knowledge" },
        { name: "CSS", level: "Good knowledge" },
        { name: "JavaScript", level: "Good knowledge" },
        { name: "React", level: "Basic knowledge" },
        { name: "Tailwind CSS", level: "Currently learning" },
      ],
    },

    {
      id: "backend",
      title: "Backend Development",
      description: "Working with server-side development and APIs.",
      skills: [
        { name: "PHP", level: "Basic knowledge" },
        { name: "REST APIs", level: "Currently learning" },
      ],
    },

    {
      id: "database",
      title: "Database",
      description: "Working with relational databases.",
      skills: [
        { name: "MySQL", level: "Basic knowledge" },
      ],
    },

    {
      id: "tools",
      title: "Tools & Workflow",
      description: "Tools and practices used during development.",
      skills: [
        { name: "Git & GitHub", level: "Practicing" },
        { name: "GSAP", level: "Practicing" },
        { name: "Vite", level: "Currently learning" },
        { name: "npm", level: "Currently learning" },
        { name: "Postman", level: "Currently learning" },
        { name: "Jira", level: "Currently learning" },
        { name: "Agile & Scrum", level: "Currently learning" },
      ],
    },
  ],
};

export default skillsConfig;
