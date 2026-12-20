import { ExternalLink } from "lucide-react";

const platforms = [
  {
    name: "LeetCode",
    solved: "60+",
    href: "https://leetcode.com/u/Shanto99/",
  },
  {
    name: "Codeforces",
    solved: "82+",
    href: "https://codeforces.com/profile/ShantoDIU",
  },
  {
    name: "HackerRank",
    solved: "200+",
    href: "https://www.hackerrank.com/profile/shantosr3559",
  },
  {
    name: "Beecrowd",
    solved: "60+",
    href: "https://judge.beecrowd.com/en/profile/1097242",
  },
];

const foundations = [
  "Arrays",
  "Linked Lists",
  "Trees",
  "Graphs",
  "Dynamic Programming",
  "Sorting & Searching",
];

const CompetitiveProgramming = () => (
  <section id="competitive-programming" className="section-padding">
    <div className="section-container">
      <div className="mb-9 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker mb-4">PROBLEM SOLVING</p>
          <h2 className="section-title">
            Competitive <span className="text-primary">programming.</span>
          </h2>
        </div>
        <p className="text-sm leading-6 text-muted">
          Practice across four coding platforms
        </p>
      </div>

      <div className="surface-card mb-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 p-6 sm:p-8">
        <span className="text-4xl font-extrabold tracking-tight text-primary">
          380+
        </span>
        <span className="text-base font-semibold text-copy">
          problems solved
        </span>
        <span className="w-full text-sm text-muted sm:w-auto">
          Data structures and algorithms
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {platforms.map((platform) => (
          <article key={platform.name} className="surface-card flex flex-col p-5">
            <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-copy">
              {platform.name}
            </h3>
            <p className="mt-4 text-3xl font-extrabold text-primary">
              {platform.solved}
            </p>
            <p className="mt-1 text-sm text-muted">problems solved</p>
            <a
              href={platform.href}
              target="_blank"
              rel="noreferrer"
              className="secondary-button mt-4 w-fit text-sm"
            >
              View profile
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only">
                {" "}
                for {platform.name} (opens in a new tab)
              </span>
            </a>
          </article>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="text-base font-bold text-copy">Strong foundation in</h3>
        <ul className="mt-4 flex flex-wrap gap-2">
          {foundations.map((topic) => (
            <li
              key={topic}
              className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-muted"
            >
              {topic}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default CompetitiveProgramming;
