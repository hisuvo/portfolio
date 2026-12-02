
import {
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
  MessageCircle,
  Clock,
  GitBranch,
  BoxesLinked,
} from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Address",
    value: "suvodatta797@gmail.com",
    link: "mailto:your.email@example.com",
  },
  {
    icon: MapPin,
    title: "Location",
    value: "Bangladesh",
    link: "https://maps.google.com/?q=Bangladesh",
  },
  {
    icon: Clock,
    title: "Availability",
    value: "Open to opportunities",
    link: null,
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#08080b] px-5 py-24 text-white sm:px-8 lg:px-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-purple-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm font-medium text-purple-300">
            <MessageCircle size={16} />
            Get In Touch
          </span>

          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Let's Work <span className="text-purple-400">Together</span>
          </h2>

          <p className="mt-5 text-base leading-7 text-gray-400 sm:text-lg">
            Have a project idea, an opportunity, or just want to say hello?
            I'd love to hear from you.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid gap-8 lg:grid-cols-5">
          {/* Left Side */}
          <div className="lg:col-span-2">
            <div className="h-full rounded-2xl border border-white/10 bg-[#111116] p-7 sm:p-9">
              <h3 className="text-2xl font-bold">
                Let's start a <span className="text-purple-400">conversation.</span>
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                I'm interested in freelance opportunities, collaborations,
                and challenging software development projects.
              </p>

              {/* Contact Details */}
              <div className="mt-10 space-y-7">
                {contactInfo.map((item) => {
                  const Icon = item.icon;

                  const content = (
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
                        <Icon size={21} />
                      </div>

                      <div>
                        <p className="text-xs text-gray-500">{item.title}</p>
                        <p className="mt-1 text-sm font-medium text-gray-200">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );

                  return item.link ? (
                    <a
                      key={item.title}
                      href={item.link}
                      target={item.link.startsWith("http") ? "_blank" : undefined}
                      rel={
                        item.link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="block transition hover:translate-x-1"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={item.title}>{content}</div>
                  );
                })}
              </div>

              {/* Social Links */}
              <div className="mt-12 border-t border-white/10 pt-8">
                <p className="mb-5 text-sm font-semibold text-gray-300">
                  Connect with me
                </p>

                <div className="flex gap-3">
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-400"
                  >
                    <GitBranch size={20} />
                  </a>

                  <a
                    href="https://linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-400"
                  >
                    <BoxesLinked size={20} />
                  </a>

                  <a
                    href="mailto:your.email@example.com"
                    aria-label="Send email"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-gray-300 transition hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-400"
                  >
                    <Mail size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-[#111116] p-7 sm:p-9">
              <div className="mb-8">
                <h3 className="text-2xl font-bold">Send Me a Message</h3>
                <p className="mt-2 text-sm text-gray-400">
                  Fill out the form below and I'll get back to you.
                </p>
              </div>

              <form
                action="https://formspree.io/f/YOUR_FORM_ID"
                method="POST"
                className="space-y-6"
              >
                {/* Name and Email */}
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-medium text-gray-300"
                    >
                      Your Name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#08080b] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-medium text-gray-300"
                    >
                      Your Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#08080b] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What is this regarding?"
                    required
                    className="w-full rounded-xl border border-white/10 bg-[#08080b] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    placeholder="Tell me about your project..."
                    required
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#08080b] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-purple-500"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-purple-500 sm:w-auto"
                >
                  Send Message
                  <Send size={17} />
                </button>

                <p className="text-xs leading-5 text-gray-500">
                  Your information will be used only to respond to your
                  inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
