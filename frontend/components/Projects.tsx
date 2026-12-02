
import {
  ArrowUpRight,
  ExternalLink,
  FolderCode,
  Code2,
  GitBranch,
} from "lucide-react";

type Project = {
  title: string;
  description: string;
  image: string;
  category: string;
  technologies: string[];
  github: string;
  demo: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    title: "Messify – Mess Management",
    description:
      "A smart mess management platform to manage members, meals, deposits, bazar expenses, and monthly calculations.",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=900",
    category: "Full Stack Application",
    technologies: ["React", "TypeScript", "Go", "PostgreSQL"],
    github: "https://github.com/",
    demo: "https://example.com",
    featured: true,
  },
  {
    title: "Student Management System",
    description:
      "A student management application for organizing student information, courses, attendance, and academic records.",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900",
    category: "Backend Development",
    technologies: ["Go", "Echo", "GORM", "PostgreSQL"],
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    title: "Redis API Service",
    description:
      "A backend API service integrated with Redis caching and Docker to improve application performance.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=900",
    category: "Backend Development",
    technologies: ["Golang", "Redis", "Docker", "PostgreSQL"],
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    title: "E-commerce Dashboard",
    description:
      "A modern dashboard interface for managing products, orders, customers, and business analytics.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900",
    category: "Frontend Development",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    title: "Task Management App",
    description:
      "A task management application with project organization, task tracking, and a clean user interface.",
    image:
      "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=900",
    category: "Full Stack Application",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/",
    demo: "https://example.com",
  },
  {
    title: "SaaS Portfolio Website",
    description:
      "A personal developer portfolio showcasing my skills, projects, experience, and contact information.",
    image:
      "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900",
    category: "Full Stack Development",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Golng", "PostgreSQL", "MongoDB", "Redis", "Docker"],
    github: "https://github.com/",
    demo: "https://example.com",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#08080b] px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute right-0 top-40 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
              <FolderCode size={16} />
              My Portfolio
            </span>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Featured <span className="text-purple-400">Projects</span>
            </h2>

            <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
              A selection of projects where I turn ideas into practical
              applications using modern technologies.
            </p>
          </div>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 px-5 py-3 text-sm font-medium text-gray-300 transition hover:border-purple-500/50 hover:text-purple-300"
          >
            <GitBranch size={18} />
            View GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className={`group overflow-hidden rounded-2xl border border-white/10 bg-[#111116] transition duration-300 hover:-translate-y-2 hover:border-purple-500/40 ${
                project.featured ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              {/* Project Image */}
              <div
                className={`relative overflow-hidden ${
                  project.featured ? "h-64 sm:h-80" : "h-52"
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-black/10 to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-purple-400/30 bg-black/60 px-3 py-1.5 text-xs font-medium text-purple-300 backdrop-blur-md">
                  {project.category}
                </span>

                {project.featured && (
                  <span className="absolute right-5 top-5 rounded-full bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white">
                    Featured
                  </span>
                )}
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-bold text-white transition group-hover:text-purple-300">
                    {project.title}
                  </h3>

                  <FolderCode
                    size={20}
                    className="shrink-0 text-purple-400"
                  />
                </div>

                <p className="min-h-[72px] text-sm leading-6 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-6 flex items-center gap-5 border-t border-white/10 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-300 transition hover:text-purple-300"
                  >
                    <GitBranch size={17} />
                    Source Code
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-purple-400 transition hover:text-purple-300"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
