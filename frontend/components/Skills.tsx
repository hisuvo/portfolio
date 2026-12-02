
import {
  Code2,
  Server,
  Database,
  Wrench,
  Layers3,
  GitBranch,
  Globe,
  Terminal,
} from "lucide-react";

type Skill = {
  name: string;
  level: number;
};

type SkillCategory = {
  title: string;
  description: string;
  icon: React.ElementType;
  skills: Skill[];
};

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    icon: Code2,
    skills: [
      { name: "React.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "JavaScript", level: 90 },
      { name: "Tailwind CSS", level: 90 },
      { name: "HTML & CSS", level: 95 },
    ],
  },
  {
    title: "Backend Development",
    description: "Developing scalable APIs and backend systems.",
    icon: Server,
    skills: [
      { name: "Golang", level: 85 },
      { name: "Node.js", level: 75 },
      { name: "REST API", level: 90 },
      { name: "Express.js", level: 75 },
    ],
  },
  {
    title: "Database Management",
    description: "Managing structured data and database systems.",
    icon: Database,
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 75 },
      { name: "MongoDB", level: 70 },
      { name: "Redis", level: 75 },
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Using modern tools for development and deployment.",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "Docker", level: 75 },
      { name: "Linux", level: 70 },
      { name: "Postman", level: 85 },
    ],
  },
];

const technologies = [
    { name: "TypeScript", icon: Terminal },
    { name: "Golang", icon: Server },
    { name: "PostgreSQL", icon: Database },
    { name: "MongoDB", icon: Database },
    { name: "Docker", icon: Layers3 },
    { name: "Next.js", icon: Code2 },
    { name: "Git", icon: GitBranch },
    { name: "REST API", icon: Globe },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#08080b] px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            <Code2 size={16} />
            My Expertise
          </span>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Skills & <span className="text-purple-400">Technologies</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            I work with modern technologies to build reliable, scalable,
            and user-friendly applications.
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="group rounded-2xl border border-white/10 bg-[#111116] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 hover:bg-[#15151c] sm:p-8"
              >
                <div className="mb-7 flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-500/20">
                    <Icon size={23} />
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-gray-500">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-300">
                          {skill.name}
                        </span>

                        <span className="text-xs font-medium text-purple-300">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-purple-600 to-violet-400 transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Technology Stack */}
        <div className="mt-20">
          <div className="mb-8 text-center">
            <h3 className="text-2xl font-bold text-white">
              My Technology Stack
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Technologies I use in my development workflow.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((technology) => {
              const Icon = technology.icon;

              return (
                <div
                  key={technology.name}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#111116] px-5 py-3 text-sm text-gray-300 transition duration-300 hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-300"
                >
                  <Icon size={18} className="text-purple-400" />
                  <span className="font-medium">{technology.name}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;
