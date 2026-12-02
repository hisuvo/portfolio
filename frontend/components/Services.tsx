
import {
  Code2,
  Server,
  Database,
  Smartphone,
  LayoutDashboard,
  Rocket,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Code2,
    title: "Frontend Development",
    description:
      "Building modern, responsive, and interactive web interfaces with clean and reusable components.",
    features: [
      "React.js Development",
      "TypeScript Integration",
      "Responsive UI Design",
      "Tailwind CSS",
    ],
  },
  {
    number: "02",
    icon: Server,
    title: "Backend Development",
    description:
      "Developing secure, scalable, and maintainable backend applications and RESTful APIs.",
    features: [
      "Golang Development",
      "REST API Development",
      "Authentication & Authorization",
      "API Integration",
    ],
  },
  {
    number: "03",
    icon: Database,
    title: "Database Management",
    description:
      "Designing efficient database structures and managing application data reliably.",
    features: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis Caching",
    ],
  },
  {
    number: "04",
    icon: Smartphone,
    title: "Responsive Web Design",
    description:
      "Creating user-friendly experiences that work smoothly across desktop, tablet, and mobile devices.",
    features: [
      "Mobile-first Design",
      "Cross-browser Layouts",
      "Reusable Components",
      "UI Optimization",
    ],
  },
  {
    number: "05",
    icon: LayoutDashboard,
    title: "Dashboard Development",
    description:
      "Building intuitive dashboards to manage business operations, users, and application data.",
    features: [
      "Admin Dashboards",
      "Role-based Interfaces",
      "Data Visualization",
      "CRUD Operations",
    ],
  },
  {
    number: "06",
    icon: Rocket,
    title: "Deployment & Optimization",
    description:
      "Preparing applications for deployment with containerization and performance improvements.",
    features: [
      "Docker Integration",
      "Redis Optimization",
      "Performance Improvements",
      "Application Deployment",
    ],
  },
];

const Services = () => {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#08080b] px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-0 top-20 h-80 w-80 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            <Code2 size={16} />
            What I Offer
          </span>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            My <span className="text-purple-400">Services</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            I help turn ideas into reliable digital products through modern
            frontend development, backend engineering, and database solutions.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.number}
                className="group relative rounded-2xl border border-white/10 bg-[#111116] p-7 transition duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:bg-[#15151c]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400 transition group-hover:bg-purple-500/20">
                    <Icon size={26} />
                  </div>

                  <span className="text-3xl font-bold text-white/10 transition group-hover:text-purple-400/30">
                    {service.number}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white transition group-hover:text-purple-300">
                  {service.title}
                </h3>

                <p className="mt-4 min-h-[72px] text-sm leading-7 text-gray-400">
                  {service.description}
                </p>

                <div className="my-6 h-px bg-white/10" />

                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-gray-400"
                    >
                      <CheckCircle2
                        size={16}
                        className="shrink-0 text-purple-400"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-purple-400 transition hover:text-purple-300"
                >
                  Discuss a Project
                  <ArrowUpRight
                    size={17}
                    className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
