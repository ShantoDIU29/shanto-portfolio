
const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Java", "Python", "JavaScript"],
    },
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "Tailwind CSS", "React"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js"],
    },
    {
      title: "Database",
      skills: ["MongoDB", "MySQL"],
    },
    {
      title: "AI Tools",
      skills: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "VS Code", "MS Office", "Power BI"],
    },
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-[#09090b]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-purple-400 font-semibold mb-3">
            MY TECHNICAL EXPERTISE
          </p>

          <h2 className="text-3xl md:text-5xl font-bold">
            My <span className="text-purple-500">Skills</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Technologies and tools I use to build applications
            and solve real-world problems.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-[#18181f] border border-white/10 rounded-xl p-6 hover:border-purple-500/50 transition"
            >
              <h3 className="text-xl font-bold text-white mb-6">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 text-sm rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
