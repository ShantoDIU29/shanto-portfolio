import { ExternalLink } from "lucide-react";

const platforms = [
  {
    name: "LeetCode",
    solved: "60+",
    detail: "Focused on Data Structures & Algorithms.",
    href: "https://leetcode.com/u/Shanto99/",
  },
  {
    name: "Codeforces",
    solved: "82+",
    detail: "Problems solved.",
    href: "https://codeforces.com/profile/ShantoDIU",
  },
  {
    name: "HackerRank",
    solved: "200+",
    detail: "Problems solved.",
    href: "https://www.hackerrank.com/profile/shantosr3559",
  },
  {
    name: "Beecrowd",
    solved: "60+",
    detail: "Problems solved.",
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
  <section
    id="competitive-programming"
    className="section-padding relative overflow-hidden"
  >
    <div className="pointer-events-none absolute -right-40 top-24 h-80 w-80 rounded-full bg-indigo-600/10 blur-[120px]" />

    <div className="section-container relative">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-kicker mb-4">PROBLEM SOLVING</p>
          <h2 className="section-title">
            Competitive <span className="gradient-text">programming.</span>
          </h2>
        </div>
        <p className="max-w-lg leading-7 text-gray-400">
          Regular practice across coding platforms has strengthened my
          problem-solving skills and foundation in data structures and
          algorithms.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {platforms.map((platform) => (
          <article
            key={platform.name}
            className="rounded-2xl border border-white/[0.08] bg-[#11111b]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-[#141421]"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-300">
              {platform.name}
            </p>
            <p className="mt-5 text-4xl font-extrabold tracking-tight text-white">
              {platform.solved}
            </p>
            <p className="mt-2 min-h-12 text-sm leading-6 text-gray-400">
              {platform.detail}
            </p>
            {platform.href && (
              <a
                href={platform.href}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-violet-300"
              >
                View profile
                <ExternalLink size={14} aria-hidden="true" />
                <span className="sr-only">
                  {" "}
                  on {platform.name} (opens in a new tab)
                </span>
              </a>
            )}
          </article>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 sm:p-8">
        <h3 className="text-lg font-bold text-white">
          Strong foundation in
        </h3>
        <div className="mt-5 flex flex-wrap gap-2">
          {foundations.map((topic) => (
            <span
              key={topic}
              className="rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-sm text-gray-300"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default CompetitiveProgramming;
