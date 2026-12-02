
import {
  ArrowUpRight,
  Code2,
  Database,
  Rocket,
  Layers3,
  CheckCircle2,
} from "lucide-react";

const stats = [
  {
    number: "03+",
    label: "Years of Experience",
  },
  {
    number: "20+",
    label: "Projects Completed",
  },
  {
    number: "10+",
    label: "Technologies",
  },
];

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing maintainable, reusable and efficient code following modern development practices.",
  },
  {
    icon: Database,
    title: "Backend Development",
    description:
      "Building scalable APIs, database architecture and reliable backend systems.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description:
      "Turning complex problems into simple, practical and effective solutions.",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-y border-white/[0.06] bg-[#0d0d12] py-24 sm:py-28"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
            Get to know me
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            About <span className="text-purple-500">Me</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-500">
            A little introduction about who I am, what I do,
            and what drives my passion for development.
          </p>
        </div>

        {/* About Content */}
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left Image */}
          <div className="relative mx-auto w-full max-w-lg">

            <div className="absolute inset-5 rounded-2xl bg-purple-600/20 blur-[90px]" />

            <div className="relative rounded-2xl border border-white/10 bg-[#15151b] p-3">

              <img
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85"
                alt="Developer working on a computer"
                className="h-[350px] w-full rounded-xl object-cover sm:h-[420px]"
              />

              {/* Image Badge */}
              <div className="absolute -bottom-5 -right-3 rounded-xl border border-white/10 bg-[#19191f] p-4 shadow-2xl sm:-right-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-purple-500/10 p-3">
                    <Code2 className="text-purple-400" size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Developer
                    </h3>
                    <p className="text-xs text-zinc-500">
                      Passionate Creator
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Content */}
          <div>

            <p className="text-sm font-semibold text-purple-400">
              Who I Am
            </p>

            <h3 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
              Passionate Developer Creating
              <span className="text-purple-500">
                {" "}Modern Digital Solutions.
              </span>
            </h3>

            <p className="mt-6 text-sm leading-8 text-zinc-400">
              Hello! I'm Suvo Datta, a Full-Stack Developer
              passionate about building modern, scalable and
              user-friendly web applications.
            </p>

            <p className="mt-4 text-sm leading-8 text-zinc-400">
              I enjoy working with frontend technologies,
              backend architecture, databases and modern
              development tools. My goal is to create digital
              products that provide meaningful solutions
              to real-world problems.
            </p>

            {/* Personal Information */}
            <div className="mt-7 grid gap-4 sm:grid-cols-2">

              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <CheckCircle2 size={17} className="text-purple-400" />
                Full-Stack Development
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <CheckCircle2 size={17} className="text-purple-400" />
                API Development
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <CheckCircle2 size={17} className="text-purple-400" />
                Database Design
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <CheckCircle2 size={17} className="text-purple-400" />
                Responsive Web Design
              </div>

            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
            >
              Let's Work Together

              <ArrowUpRight
                size={17}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

          </div>
        </div>

        {/* Statistics */}
        <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-3">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.08] bg-[#15151b] p-7 text-center transition hover:border-purple-500/40"
            >
              <h3 className="text-3xl font-bold text-purple-400 sm:text-4xl">
                {stat.number}
              </h3>

              <p className="mt-3 text-sm text-zinc-500">
                {stat.label}
              </p>
            </div>
          ))}

        </div>

        {/* Highlight Cards */}
        <div className="mt-20">

          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple-400">
              What I bring
            </p>

            <h3 className="mt-3 text-2xl font-bold text-white">
              My Development <span className="text-purple-500">Approach</span>
            </h3>
          </div>

          <div className="grid gap-5 md:grid-cols-3">

            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-white/[0.08] bg-[#15151b] p-6 transition duration-300 hover:-translate-y-1 hover:border-purple-500/40"
                >
                  <div className="inline-flex rounded-lg bg-purple-500/10 p-3">
                    <Icon size={24} className="text-purple-400" />
                  </div>

                  <h4 className="mt-5 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-3 text-sm leading-7 text-zinc-500">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
