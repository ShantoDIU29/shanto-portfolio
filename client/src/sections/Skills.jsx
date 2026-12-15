
const Skills = () => {
  const categories = [
    {
      number: "01",
      icon: "⌨",
      title: "Programming Languages",
      description: "Core programming & problem solving",
      skills: ["C", "C++", "Java", "Python", "JavaScript"],
      accent: "violet",
    },
    {
      number: "02",
      icon: "◈",
      title: "Frontend Development",
      description: "Building interactive user interfaces",
      skills: ["HTML", "CSS", "Tailwind CSS", "React"],
      accent: "blue",
    },
    {
      number: "03",
      icon: "⚙",
      title: "Backend Development",
      description: "Server-side logic & API development",
      skills: ["Node.js", "Express.js", "REST API"],
      accent: "emerald",
    },
    {
      number: "04",
      icon: "▤",
      title: "Database",
      description: "Data storage and management",
      skills: ["MongoDB", "MySQL"],
      accent: "orange",
    },
    {
      number: "05",
      icon: "✳",
      title: "AI & Intelligent Tools",
      description: "AI-assisted development workflow",
      skills: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot"],
      accent: "pink",
    },
    {
      number: "06",
      icon: "⌘",
      title: "Tools & Platforms",
      description: "Development & productivity tools",
      skills: ["Git", "GitHub", "VS Code", "MS Office", "Power BI"],
      accent: "cyan",
    },
  ];

  const accentStyles = {
    violet: "text-violet-300 bg-violet-500/10 border-violet-500/20",
    blue: "text-blue-300 bg-blue-500/10 border-blue-500/20",
    emerald: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
    orange: "text-orange-300 bg-orange-500/10 border-orange-500/20",
    pink: "text-pink-300 bg-pink-500/10 border-pink-500/20",
    cyan: "text-cyan-300 bg-cyan-500/10 border-cyan-500/20",
  };

  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-32 -left-40 w-80 h-80 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 -right-40 w-80 h-80 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="section-container relative">

        {/* Section Header */}
        <div className="grid lg:grid-cols-2 gap-8 items-end mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/10 mb-6">
              <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              <span className="text-purple-300 text-xs font-semibold tracking-widest uppercase">
                Technical Expertise
              </span>
            </div>

            <h2 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
              My Tech
              <br />
              <span className="gradient-text">Arsenal.</span>
            </h2>
          </div>

          <div className="lg:pl-12">
            <p className="text-gray-400 leading-8 text-base md:text-lg">
              A collection of technologies, programming languages and
              tools I use to build applications, solve problems and
              explore modern software development.
            </p>
          </div>
        </div>

        {/* Technology Overview */}
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#191528] via-[#11111b] to-[#101827] p-7 md:p-10 mb-8 relative overflow-hidden">
          <div className="absolute -right-20 -top-24 w-72 h-72 rounded-full bg-purple-500/10 blur-[80px]" />

          <div className="relative grid md:grid-cols-[1fr_auto] gap-8 items-center">
            <div>
              <p className="text-gray-500 text-xs tracking-[3px] uppercase mb-3">
                My Development Stack
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                Building ideas into reality.
              </h3>
              <p className="text-gray-400 text-sm leading-7 max-w-xl">
                From frontend interfaces to backend services and
                AI-powered applications, I continuously expand my
                technical knowledge.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 md:max-w-[280px]">
              {["React", "Node.js", "MongoDB", "JavaScript"].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-xl border border-white/10 bg-white/[0.05] text-sm text-gray-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Skills Dashboard */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category) => (
            <div
              key={category.number}
              className="group relative min-h-[255px] rounded-2xl border border-white/[0.09] bg-[#11111b]/90 p-7 overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:border-purple-400/40 hover:shadow-[0_20px_60px_rgba(124,58,237,0.12)]"
            >
              {/* Decorative Number */}
              <span className="absolute -right-1 -top-5 text-[100px] leading-none font-black text-white/[0.025] select-none group-hover:text-purple-400/[0.08] transition duration-500">
                {category.number}
              </span>

              <div className="relative">
                <div className="flex items-center justify-between mb-7">
                  <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center text-2xl ${accentStyles[category.accent]}`}>
                    {category.icon}
                  </div>

                  <span className="text-xs text-gray-600 font-mono">
                    /{category.number}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-purple-300 transition">
                  {category.title}
                </h3>

                <p className="text-gray-500 text-sm mb-6">
                  {category.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs px-3 py-2 rounded-lg bg-white/[0.04] border border-white/[0.07] text-gray-300 transition-all duration-300 hover:bg-purple-500/15 hover:border-purple-400/40 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Highlight */}
              <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-transparent via-purple-500/0 to-transparent group-hover:via-purple-400/80 transition-all duration-500" />
            </div>
          ))}
        </div>

        {/* Bottom Statement */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm">
            Always learning. Always building. Always improving.
          </p>
        </div>

      </div>
    </section>
  );
};

export default Skills;
