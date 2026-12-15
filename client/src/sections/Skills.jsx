import { useState } from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  PanelsTopLeft,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";

const categories = [
  {
    number: "01",
    icon: Code2,
    title: "Programming Languages",
    description: "Core programming and problem solving.",
    skills: ["C", "C++", "Java", "Python", "JavaScript"],
    accent: "violet",
    filter: "languages",
  },
  {
    number: "02",
    icon: PanelsTopLeft,
    title: "Frontend Development",
    description: "Building clear, responsive user interfaces.",
    skills: ["HTML", "CSS", "Tailwind CSS", "React"],
    accent: "blue",
    filter: "frontend",
  },
  {
    number: "03",
    icon: Server,
    title: "Backend Development",
    description: "Server-side logic and API development.",
    skills: ["Node.js", "Express.js", "REST API"],
    accent: "emerald",
    filter: "backend",
  },
  {
    number: "04",
    icon: Database,
    title: "Databases",
    description: "Working with relational and document data.",
    skills: ["MongoDB", "MySQL"],
    accent: "orange",
    filter: "backend",
  },
  {
    number: "05",
    icon: BrainCircuit,
    title: "AI & Intelligent Tools",
    description: "AI tools used in learning and development.",
    skills: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot"],
    accent: "pink",
    filter: "tools",
  },
  {
    number: "06",
    icon: Wrench,
    title: "Tools & Platforms",
    description: "Everyday tools for building and collaboration.",
    skills: ["Git", "GitHub", "VS Code", "MS Office", "Power BI"],
    accent: "cyan",
    filter: "tools",
  },
];

const filters = [
  { id: "all", label: "All skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & data" },
  { id: "languages", label: "Languages" },
  { id: "tools", label: "Tools" },
];

const accentStyles = {
  violet: "border-violet-400/20 bg-violet-400/10 text-violet-200",
  blue: "border-sky-400/20 bg-sky-400/10 text-sky-200",
  emerald: "border-emerald-400/20 bg-emerald-400/10 text-emerald-200",
  orange: "border-orange-400/20 bg-orange-400/10 text-orange-200",
  pink: "border-pink-400/20 bg-pink-400/10 text-pink-200",
  cyan: "border-cyan-400/20 bg-cyan-400/10 text-cyan-200",
};

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((category) => category.filter === activeFilter);

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute -left-40 top-32 h-80 w-80 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="section-container relative">
        <div className="mb-12 grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-400/[0.08] px-4 py-2">
              <Sparkles
                size={14}
                className="text-purple-300"
                aria-hidden="true"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-purple-200">
                Technical expertise
              </span>
            </div>

            <h2 className="section-title">
              My technical <span className="gradient-text">toolkit.</span>
            </h2>
          </div>

          <div className="lg:pl-10">
            <p className="max-w-xl leading-7 text-gray-400">
              A practical mix of languages, frameworks, and tools I use to
              build applications and keep learning.
            </p>
            <div className="mt-5 flex flex-wrap gap-3 text-xs text-gray-400">
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2">
                6 focus areas
              </span>
              <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2">
                {categories.reduce(
                  (total, category) => total + category.skills.length,
                  0,
                )}{" "}
                technologies
              </span>
            </div>
          </div>
        </div>

        <div className="relative mb-9 overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-[#1a1530] via-[#131321] to-[#101522] p-6 sm:p-8 md:p-10">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-violet-500/10 blur-[90px]" />
          <div className="relative grid items-center gap-7 md:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                My development stack
              </p>
              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Turning ideas into useful products.
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-6 text-gray-400">
                From interface to API and data, I enjoy understanding how the
                pieces of a web application work together.
              </p>
            </div>

            <div
              className="flex flex-wrap gap-2 md:max-w-[260px] md:justify-end"
              aria-label="Featured technologies"
            >
              {["React", "Node.js", "MongoDB", "JavaScript"].map((item) => (
                <span
                  key={item}
                  className="rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2 text-sm text-gray-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold text-white">Browse by area</p>
            <p
              className="mt-1 text-sm text-gray-500"
              aria-live="polite"
              aria-atomic="true"
            >
              Showing {visibleCategories.length}{" "}
              {visibleCategories.length === 1 ? "category" : "categories"}
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filter skill categories"
          >
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              const categoryCount =
                filter.id === "all"
                  ? categories.length
                  : categories.filter(
                      (category) => category.filter === filter.id,
                    ).length;

              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition duration-200 ${
                    isActive
                      ? "border-violet-300/40 bg-violet-400/15 text-white shadow-[0_0_24px_rgba(139,92,246,0.12)]"
                      : "border-white/[0.08] bg-white/[0.025] text-gray-400 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {filter.label}
                  <span
                    className={`text-xs ${
                      isActive ? "text-violet-200" : "text-gray-600"
                    }`}
                  >
                    {categoryCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                key={category.number}
                className="group relative isolate min-h-[250px] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#11111b]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-[#141421] hover:shadow-[0_20px_55px_rgba(124,58,237,0.12)] sm:p-7"
              >
                <div className="pointer-events-none absolute -right-12 -top-14 -z-10 h-36 w-36 rounded-full bg-violet-400/[0.04] blur-3xl transition duration-300 group-hover:bg-violet-400/[0.12]" />

                <div className="mb-7 flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${accentStyles[category.accent]}`}
                  >
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tracking-wider text-gray-600">
                    AREA / {category.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white transition-colors group-hover:text-violet-200">
                  {category.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {category.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/[0.07] bg-white/[0.035] px-3 py-2 text-xs font-medium text-gray-300 transition-colors group-hover:border-white/[0.11]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-gray-500">
          Always learning. Always building. Always improving.
        </p>
      </div>
    </section>
  );
};

export default Skills;
