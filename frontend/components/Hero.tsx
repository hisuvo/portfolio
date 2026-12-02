
import {
  ArrowDown,
  ArrowUpRight,
  GitBranchPlus,
  LinkInterlockedIcon,
  X,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#08080b] pt-32 pb-20 sm:pt-36 lg:pt-40"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-12">

        {/* Left Content */}
        <div className="relative z-10">

          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-purple-400" />
            <span className="text-xs font-medium tracking-wide text-purple-300">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Building{" "}
            <span className="text-purple-500">
              Digital Products
            </span>{" "}
            That Make an Impact.
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
            I'm a Full-Stack Developer passionate about creating
            modern web applications, scalable backend systems,
            and beautiful digital experiences that solve real-world problems.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-purple-500"
            >
              View My Work
              <ArrowUpRight
                size={18}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-purple-500 hover:text-purple-400"
            >
              Contact Me
            </a>

          </div>

          {/* Social Links */}
          <div className="mt-10 flex items-center gap-5">

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-zinc-500 transition hover:text-purple-400"
            >
              <GitBranchPlus size={21} />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-zinc-500 transition hover:text-purple-400"
            >
              <LinkInterlockedIcon size={21} />
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Twitter"
              className="text-zinc-500 transition hover:text-purple-400"
            >
              <X size={21} />
            </a>

            <span className="h-px w-12 bg-white/20" />

            <span className="text-xs text-zinc-500">
              Let's build something great
            </span>

          </div>
        </div>

        {/* Right Profile Image */}
        <div className="relative mx-auto w-full max-w-lg">

          {/* Glow */}
          <div className="absolute inset-5 rounded-full bg-purple-600/20 blur-[90px]" />

          {/* Image Card */}
          <div className="relative rounded-2xl border border-white/10 bg-[#111116] p-3 shadow-2xl">

            <img
              src="./images/professional2.png"
              alt="Developer profile"
              className="h-[400px] w-full rounded-xl object-cover object-center"
            />

            {/* Image Overlay */}
            <div className="absolute bottom-7 left-7 right-7 rounded-xl border border-white/10 bg-black/75 p-4 backdrop-blur-xl">
              <p className="text-xs text-zinc-400">
                Currently working on
              </p>
              <h3 className="mt-1 font-semibold text-white">
                Building meaningful products ✦
              </h3>
            </div>

          </div>

          {/* Experience Card */}
          <div className="absolute -left-5 top-12 rounded-xl border border-white/10 bg-[#15151b] px-5 py-4 shadow-xl">
            <p className="text-xs text-zinc-500">
              Experience
            </p>
            <h3 className="mt-1 text-2xl font-bold text-white">
              2+
              <span className="ml-1 text-xs font-normal text-zinc-400">
                Years
              </span>
            </h3>
          </div>

          {/* Projects Card */}
          <div className="absolute -right-4 bottom-20 rounded-xl border border-white/10 bg-[#15151b] px-5 py-4 shadow-xl">
            <p className="text-xs text-zinc-500">
              Completed Projects
            </p>
            <h3 className="mt-1 text-2xl font-bold text-white">
              20<span className="text-purple-500">+</span>
            </h3>
          </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="mx-auto mt-20 hidden max-w-7xl items-center gap-3 px-12 text-xs text-zinc-500 md:flex">
        <ArrowDown size={15} />
        Scroll to explore
      </div>

    </section>
  );
};

export default Hero;
