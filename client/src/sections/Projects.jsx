import { ArrowUpRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

// Place project screenshots under client/public/projects and update these image paths.
const projects = [
  {
    name: "ZapShift",
    subtitle: "Courier delivery management",
    description:
      "A full-stack courier delivery management system built with React, Node.js, Express.js, and MongoDB.",
    built: "Courier delivery management system.",
    learned: "[ADD WHAT I LEARNED]",
    technologies: ["React", "Node.js", "Express.js", "MongoDB"],
    href: "https://github.com/ShantoDIU29/courier-delivery-system",
    liveHref: "https://courier-delivery-system.netlify.app/",
    screenshot: {
      src: "/projects/zapshift.png",
      width: 1325,
      height: 672,
    },
  },
  {
    name: "AI Resume Analyzer",
    subtitle: "AI-focused resume analysis",
    description:
      "A resume-analyzer project exploring how AI can support the resume review process. Visit the repository for its current implementation.",
    built: "A resume analyzer exploring AI-supported resume review.",
    learned: "[ADD WHAT I LEARNED]",
    technologies: ["JavaScript", "AI", "Web application"],
    href: "https://github.com/ShantoDIU29/AI-Resume-Analyzer",
    liveHref: "https://ai-resume-analyzer-new.netlify.app/",
    screenshot: {
      src: "/projects/ai-resume-analyzer.png",
      width: 1743,
      height: 654,
    },
  },
  {
    name: "Tic Tac Toe",
    subtitle: "Interactive browser game",
    description:
      "A simple, interactive Tic Tac Toe game built with React and modern interface styling.",
    built: "An interactive Tic Tac Toe browser game.",
    learned: "[ADD WHAT I LEARNED]",
    technologies: ["React", "JavaScript", "CSS"],
    href: "https://github.com/ShantoDIU29/tic-tac-toe",
    liveHref: "https://tic-tac-toe-e7c05.web.app/",
    screenshot: {
      src: "/projects/tic-tac-toe.png",
      width: 246,
      height: 306,
    },
  },
];

const ProjectScreenshot = ({ project }) => (
  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-border bg-surface-raised">
    {project.screenshot ? (
      <img
        src={project.screenshot.src}
        alt={`${project.name} project screenshot`}
        width={project.screenshot.width}
        height={project.screenshot.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full bg-[#f1f3f8] object-contain"
      />
    ) : (
      <div
        role="img"
        aria-label={`${project.name} screenshot placeholder`}
        className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center"
      >
        <span className="text-sm font-semibold text-muted">[ADD SCREENSHOT]</span>
        <span className="text-xs text-muted">
          Add an image in public/projects and set this project&apos;s screenshot path.
        </span>
      </div>
    )}
  </div>
);

const Projects = () => (
  <section id="projects" className="section-padding">
    <div className="section-container">
      <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker mb-4">SELECTED WORK</p>
          <h2 className="section-title">
            Projects I&apos;ve <span className="text-primary">built.</span>
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-6 text-muted">
          Three projects with live demos and source repositories.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <article key={project.name} className="surface-card flex h-full flex-col p-4 sm:p-5">
            <ProjectScreenshot project={project} />

            <div className="flex flex-1 flex-col px-1 pb-1 pt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {project.subtitle}
              </p>
              <h3 className="mt-2 text-xl font-bold text-copy">{project.name}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                {project.description}
              </p>

              <dl className="mt-4 space-y-2 text-sm leading-6">
                <div>
                  <dt className="inline font-semibold text-copy">Built: </dt>
                  <dd className="inline text-muted">{project.built}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-copy">Learned: </dt>
                  <dd className="inline text-muted">{project.learned}</dd>
                </div>
              </dl>

              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li
                    key={technology}
                    className="rounded-md border border-border bg-surface-raised px-2.5 py-1.5 text-xs font-medium text-copy"
                  >
                    {technology}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <a
                  href={project.liveHref}
                  target="_blank"
                  rel="noreferrer"
                  className="primary-button text-xs sm:text-sm"
                >
                  Live Demo
                  <ExternalLink size={14} aria-hidden="true" />
                  <span className="sr-only">
                    {" "}
                    for {project.name} (opens in a new tab)
                  </span>
                </a>
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="secondary-button text-xs sm:text-sm"
                >
                  <FaGithub size={15} aria-hidden="true" />
                  Source
                  <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only">
                    {" "}
                    for {project.name} (opens in a new tab)
                  </span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
