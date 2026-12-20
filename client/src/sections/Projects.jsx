import { ArrowUpRight, Code2, ExternalLink } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "ZapShift",
    subtitle: "Courier delivery management",
    description:
      "A full-stack courier delivery management system built with React, Node.js, Express.js, and MongoDB.",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    href: "https://github.com/ShantoDIU29/courier-delivery-system",
    liveHref: "https://courier-delivery-system.netlify.app/",
    visual: "courier",
    visualLabel: "Delivery dashboard concept",
  },
  {
    number: "02",
    name: "AI Resume Analyzer",
    subtitle: "AI-focused resume analysis",
    description:
      "A resume-analyzer project exploring how AI can support the resume review process. Visit the repository for its current implementation.",
    technologies: ["JavaScript", "AI", "Web application"],
    href: "https://github.com/ShantoDIU29/AI-Resume-Analyzer",
    liveHref: "https://ai-resume-analyzer-new.netlify.app/",
    visual: "resume",
    visualLabel: "Resume analysis concept",
  },
  {
    number: "03",
    name: "Tic Tac Toe",
    subtitle: "Interactive browser game",
    description:
      "A simple, interactive Tic Tac Toe game built with React and modern interface styling.",
    technologies: ["React", "JavaScript", "CSS"],
    href: "https://github.com/ShantoDIU29/tic-tac-toe",
    liveHref: "https://tic-tac-toe-e7c05.web.app/",
    visual: "game",
    visualLabel: "Tic Tac Toe game concept",
  },
];

const ProjectPreview = ({ project }) => (
  <div
    className={`project-visual project-visual--${project.visual} flex items-center`}
    aria-hidden="true"
  >
    <div className="project-window">
      <div className="project-window-bar">
        <span />
        <span />
        <span />
        <strong>{project.visualLabel}</strong>
      </div>

      {project.visual === "courier" && (
        <div className="grid grid-cols-[1.1fr_0.9fr] gap-3 p-4">
          <div className="relative min-h-32 overflow-hidden rounded-lg border border-emerald-300/10 bg-[#12201f] p-3">
            <div className="absolute -left-3 top-8 h-px w-48 rotate-[24deg] bg-emerald-300/30" />
            <div className="absolute left-5 top-16 h-px w-40 -rotate-[28deg] bg-emerald-300/20" />
            <div className="absolute left-[38%] top-[35%] h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_16px_4px_rgba(110,231,183,0.28)]" />
            <div className="absolute right-6 top-8 h-2 w-2 rounded-full bg-violet-300" />
            <span className="relative text-[9px] text-emerald-100/70">LIVE TRACKING</span>
          </div>
          <div className="space-y-2">
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
              <p className="text-[9px] text-gray-500">TODAY&apos;S SHIPMENTS</p>
              <p className="mt-1 text-xl font-bold text-white">Overview</p>
              <div className="mt-2 h-1.5 w-4/5 rounded-full bg-emerald-300/70" />
            </div>
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
              <p className="text-[9px] text-gray-500">DELIVERY STATUS</p>
              <p className="mt-1 text-xs font-medium text-emerald-200">On the way</p>
            </div>
          </div>
        </div>
      )}

      {project.visual === "resume" && (
        <div className="grid grid-cols-[0.8fr_1.2fr] gap-3 p-4">
          <div className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-3">
            <div className="mx-auto mb-3 h-12 w-10 rounded border border-blue-200/20 bg-blue-300/10" />
            <div className="h-1 w-full rounded bg-white/10" />
            <div className="mx-auto mt-2 h-1 w-3/4 rounded bg-white/[0.06]" />
          </div>
          <div className="rounded-lg border border-blue-300/10 bg-blue-300/[0.04] p-3">
            <p className="text-[9px] tracking-wide text-blue-200/70">RESUME REVIEW</p>
            <p className="mt-2 text-sm font-semibold text-white">Analysis overview</p>
            <div className="mt-3 space-y-2">
              <div className="h-1.5 w-full rounded-full bg-blue-300/40" />
              <div className="h-1.5 w-4/5 rounded-full bg-violet-300/40" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
            </div>
            <div className="mt-3 inline-flex rounded-full border border-blue-300/15 px-2 py-1 text-[8px] text-blue-200/80">
              REVIEW SUMMARY
            </div>
          </div>
        </div>
      )}

      {project.visual === "game" && (
        <div className="flex items-center justify-center gap-3 p-5">
          <div className="grid h-24 w-24 grid-cols-3 grid-rows-3 overflow-hidden rounded-lg border border-pink-200/20 bg-white/[0.03]">
            {["X", "O", "", "", "X", "", "O", "", "X"].map((mark, index) => (
              <div
                key={`${mark || "blank"}-${index}`}
                className="flex items-center justify-center border border-white/[0.06] text-sm font-bold text-pink-200"
              >
                {mark}
              </div>
            ))}
          </div>
          <div>
            <p className="text-[9px] tracking-wide text-pink-200/60">YOUR MOVE</p>
            <p className="mt-2 text-lg font-bold text-white">Play a round</p>
            <div className="mt-2 h-1 w-16 rounded-full bg-pink-300/50" />
          </div>
        </div>
      )}
    </div>
  </div>
);

const Projects = () => (
  <section id="projects" className="section-padding relative overflow-hidden">
    <div className="absolute -left-40 top-40 h-80 w-80 rounded-full bg-violet-600/[0.08] blur-[120px]" />

    <div className="section-container relative">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker mb-4">SELECTED WORK</p>
          <h2 className="section-title">
            Projects I&apos;ve <span className="gradient-text">built.</span>
          </h2>
        </div>
        <p className="max-w-lg leading-7 text-gray-400">
          A few projects from my GitHub, from full-stack applications to
          smaller experiments. Visit a live demo or explore the source code.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.number}
            className="group rounded-3xl border border-white/[0.08] bg-[#11111b]/80 p-4 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-[#141421]"
          >
            <ProjectPreview project={project} />

            <div className="px-2 pb-3 pt-6">
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-violet-300">
                  {project.subtitle}
                </p>
                <span className="font-mono text-xs text-gray-600">
                  {project.number}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white">{project.name}</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-gray-400">
                {project.description}
              </p>

              <div className="mt-5 flex min-h-14 flex-wrap content-start gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 text-xs text-gray-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a
                  href={project.liveHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
                >
                  Visit live site
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                </a>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-violet-300"
                >
                  <Code2 size={16} aria-hidden="true" />
                  View source
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only"> for {project.name} (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href="https://github.com/ShantoDIU29?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="secondary-button"
        >
          Explore all repositories
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default Projects;
