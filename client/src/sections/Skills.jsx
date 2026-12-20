import { useState } from "react";
import {
  BrainCircuit,
  Code2,
  Database,
  PanelsTopLeft,
  Server,
  Wrench,
} from "lucide-react";

const categories = [
  {
    icon: Code2,
    title: "Programming languages",
    skills: ["C", "C++", "Python", "JavaScript", "TypeScript"],
    group: "languages",
  },
  {
    icon: PanelsTopLeft,
    title: "Frontend development",
    skills: ["HTML", "CSS", "Tailwind CSS", "React"],
    group: "development",
  },
  {
    icon: Server,
    title: "Backend development",
    skills: ["Node.js", "Express.js", "REST API"],
    group: "development",
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
    group: "development",
  },
  {
    icon: BrainCircuit,
    title: "AI tools",
    skills: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot"],
    group: "tools",
  },
  {
    icon: Wrench,
    title: "Tools & platforms",
    skills: ["Git", "GitHub", "VS Code", "MS Office", "Power BI"],
    group: "tools",
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "development", label: "Development" },
  { id: "languages", label: "Languages" },
  { id: "tools", label: "Tools" },
];

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const visibleCategories =
    activeFilter === "all"
      ? categories
      : categories.filter((category) => category.group === activeFilter);

  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker mb-4">SKILLS</p>
            <h2 className="section-title">
              My technical <span className="text-primary">toolkit.</span>
            </h2>
          </div>
          <p className="max-w-xl text-base leading-7 text-muted">
            Languages, frameworks, and tools I use to build applications and
            keep learning.
          </p>
        </div>

        <div
          className="mb-7 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter skill categories"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className="filter-button px-4 text-sm font-semibold transition-colors"
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {visibleCategories.length} skill categories
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCategories.map((category) => {
            const Icon = category.icon;
            return (
              <article key={category.title} className="surface-card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-lg font-bold text-copy">
                  {category.title}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm text-copy"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
