
const About = () => {
  const highlights = [
    {
      number: "150+",
      title: "Coding Problems",
      description: "Solved programming problems",
    },
    {
      number: "4+",
      title: "Projects",
      description: "Built practical applications",
    },
    {
      number: "2026",
      title: "Graduate",
      description: "BSc in Computer Science",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-6 bg-[#0f0f13]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-purple-400 font-semibold mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-3xl md:text-5xl font-bold">
            About <span className="text-purple-500">Me</span>
          </h2>

          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            A little introduction about my background,
            education and passion for technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-5">
              I'm Shanto Roy
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I am a Computer Science and Engineering graduate
              from Dhaka International University. I am passionate
              about software development, problem solving and
              building modern web applications.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              I have experience working with JavaScript, React,
              Node.js, Express.js and MongoDB. I also enjoy
              exploring Artificial Intelligence and integrating
              AI tools into practical applications.
            </p>

            <p className="text-gray-400 leading-8">
              My goal is to continuously improve my technical
              skills and contribute to meaningful software
              projects as a Full-Stack Web Developer.
            </p>

            <a
              href="/Shanto-Roy-CV.pdf"
              download
              className="inline-block mt-8 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition"
            >
              Download My CV
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="bg-[#18181f] border border-white/10 rounded-xl p-6 hover:border-purple-500/50 transition"
              >
                <h3 className="text-3xl font-bold text-purple-400 mb-3">
                  {item.number}
                </h3>

                <h4 className="text-white font-semibold mb-2">
                  {item.title}
                </h4>

                <p className="text-sm text-gray-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
