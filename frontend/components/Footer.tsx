"use client"

import {
  ArrowUpRight,
  ArrowUp,
  Code2,
  Mail,
  MapPin,
  Heart,
  GitBranch,
  BoxesLinkedIcon,
  FaceAngry,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";

const Footer = () => {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Frontend Development",
    "Backend Development",
    "REST API Development",
    "Database Design",
    "Web Application Development",
  ];

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/",
      icon: GitBranch,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com/",
      icon: BoxesLinkedIcon,
    },
    {
      name: "Facebook",
      href: "https://facebook.com/",
      icon: FaceAngry,
    },
    {
      name: "Twitter",
      href: "https://twitter.com/",
      icon: X,
    },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#08080b] px-5 pt-16 text-white sm:px-8 lg:px-16">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Top Footer */}
        <div className="grid gap-12 border-b border-white/10 pb-14 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand Information */}
          <div className="lg:col-span-1">
            {/* Logo */}
            <a
            href="#home"
            className="text-2xl font-bold tracking-tight text-white"
            >
            suvo<span className="text-[#9b6cff]">.</span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
              Building modern, scalable, and user-friendly web applications
              with clean code and creative solutions.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-400 transition hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-purple-400"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-base font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-400 transition hover:translate-x-1 hover:text-purple-400 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-base font-semibold text-white">
              My Services
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-sm text-gray-400 transition hover:text-purple-400"
                >
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="mb-6 text-base font-semibold text-white">
              Get In Touch
            </h3>

            <div className="space-y-5">

              <a
                href="mailto:your.email@example.com"
                className="group flex items-start gap-3"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                  <Mail size={18} />
                </span>

                <div>
                  <p className="text-xs text-gray-500">Email Me</p>
                  <p className="mt-1 text-sm text-gray-300 transition group-hover:text-purple-400">
                    your.email@example.com
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-400">
                  <MapPin size={18} />
                </span>

                <div>
                  <p className="text-xs text-gray-500">Location</p>
                  <p className="mt-1 text-sm text-gray-300">
                    Bangladesh
                  </p>
                </div>
              </div>

            </div>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-purple-500"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">

          {/* Copyright */}
          <p className="text-sm text-gray-500">
            © {currentYear} Dev.suvo All rights reserved.
          </p>

          {/* Made With Love */}
          <p className="flex items-center gap-2 text-sm text-gray-500">
            Made with
            <Heart size={15} className="fill-purple-500 text-purple-500" />
            using Next.js & Tailwind CSS
          </p>

          {/* Back to Top */}
          <a
            href="#home"
            aria-label="Back to top"
            className="flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-purple-400"
          >
            Back to Top
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/5">
              <ArrowUp size={16} />
            </span>
          </a>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
