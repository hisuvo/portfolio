
import {
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
  MapPin,
  ArrowUpRight,
  Code2,
  Building2,
} from "lucide-react";

type ExperienceItem = {
  role: string;
  company: string;
  employmentType: string;
  duration: string;
  location: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
};

const experiences: ExperienceItem[] = [
  {
    role: "Backend Developer",
    company: "Your Company Name",
    employmentType: "Full-time",
    duration: "2025 - Present",
    location: "Remote",
    description:
      "Working on scalable backend applications and RESTful APIs using modern backend technologies.",
    responsibilities: [
      "Develop and maintain RESTful APIs using Golang and Echo.",
      "Design database structures using PostgreSQL and GORM.",
      "Implement authentication, authorization, and middleware.",
      "Improve application performance using Redis and Docker.",
    ],
    technologies: ["Go", "Echo", "GORM", "PostgreSQL", "Redis", "Docker"],
    current: true,
  },
  {
    role: "Frontend Developer",
    company: "Your Previous Company",
    employmentType: "Internship",
    duration: "2024 - 2025",
    location: "On-site / Remote",
    description:
      "Developed responsive and user-friendly interfaces for web applications.",
    responsibilities: [
      "Built reusable UI components using React.js.",
      "Created responsive layouts with Tailwind CSS.",
      "Integrated frontend applications with REST APIs.",
      "Worked with Git and GitHub for version control.",
    ],
    technologies: ["React.js", "TypeScript", "Tailwind CSS", "JavaScript"],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#08080b] px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute left-0 top-40 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            <BriefcaseBusiness size={16} />
            My Journey
          </span>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Experience & <span className="text-purple-400">Career</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            My professional journey, development experience, and continuous
            learning as a software developer.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute bottom-0 left-[15px] top-2 w-px bg-gradient-to-b from-purple-500 via-purple-500/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <div
                key={`${experience.company}-${index}`}
                className={`relative flex flex-col gap-6 pl-12 md:flex-row md:items-start md:gap-12 md:pl-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[7px] top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-purple-400 bg-[#08080b] shadow-[0_0_15px_rgba(168,85,247,0.6)] md:left-1/2 md:-translate-x-1/2" />

                {/* Experience Card */}
                <div className="w-full md:w-[calc(50%-3rem)]">
                  <div className="group rounded-2xl border border-white/10 bg-[#111116] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40 sm:p-8">
                    {/* Top Information */}
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-300">
                        <CalendarDays size={14} />
                        {experience.duration}
                      </span>

                      {experience.current && (
                        <span className="rounded-full border border-green-500/20 bg-green-500/10 px-3 py-1.5 text-xs font-medium text-green-400">
                          Currently Working
                        </span>
                      )}
                    </div>

                    {/* Role */}
                    <h3 className="text-xl font-bold text-white transition group-hover:text-purple-300 sm:text-2xl">
                      {experience.role}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-400">
                      <span className="inline-flex items-center gap-2">
                        <Building2 size={15} className="text-purple-400" />
                        {experience.company}
                      </span>

                      <span className="inline-flex items-center gap-2">
                        <MapPin size={15} className="text-purple-400" />
                        {experience.location}
                      </span>
                    </div>

                    <div className="mt-4 inline-block rounded-md border border-white/10 px-3 py-1 text-xs text-gray-400">
                      {experience.employmentType}
                    </div>

                    {/* Description */}
                    <p className="mt-5 text-sm leading-7 text-gray-400">
                      {experience.description}
                    </p>

                    {/* Responsibilities */}
                    <div className="mt-6">
                      <h4 className="mb-4 text-sm font-semibold text-gray-200">
                        Key Responsibilities
                      </h4>

                      <ul className="space-y-3">
                        {experience.responsibilities.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-sm leading-6 text-gray-400"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple-400" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div className="mt-6 border-t border-white/10 pt-5">
                      <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Technologies Used
                      </h4>

                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-md border border-purple-500/15 bg-purple-500/5 px-3 py-1.5 text-xs text-purple-300"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Empty Timeline Column */}
                <div className="hidden w-[calc(50%-3rem)] md:block" />
              </div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-24">
          <div className="mb-10 text-center">
            <span className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-purple-300">
              <GraduationCap size={18} />
              Academic Background
            </span>

            <h3 className="text-2xl font-bold sm:text-3xl">
              My <span className="text-purple-400">Education</span>
            </h3>
          </div>

          <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#111116] p-6 transition hover:border-purple-500/40 sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-purple-500/10 text-purple-400">
                <GraduationCap size={28} />
              </div>

              <div className="flex-1">
                <span className="text-sm font-medium text-purple-300">
                  Bachelor's Degree
                </span>

                <h4 className="mt-2 text-xl font-bold text-white">
                  B.Sc. in Mathematics
                </h4>

                <p className="mt-2 text-sm text-gray-400">
                  Your University Name
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays size={15} />
                    Your Graduation Year
                  </span>

                  <span className="inline-flex items-center gap-2">
                    <MapPin size={15} />
                    Bangladesh
                  </span>
                </div>
              </div>

              <ArrowUpRight
                size={20}
                className="hidden text-purple-400 sm:block"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
