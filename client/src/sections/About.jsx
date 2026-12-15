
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
      number: "3.75",
      title: "CGPA",
      description: "BSc in Computer Science",
    },
    {
      number: "2026",
      title: "Graduate",
      description: "Recently completed graduation",
    },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="section-container">
        <div className="text-center mb-16">
          <p className="section-kicker mb-4">GET TO KNOW ME</p>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-7">
            A passionate Computer Science graduate who enjoys building
            modern applications and solving real-world problems.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-purple-400 font-semibold mb-3">
              WHO AM I?
            </p>

            <h3 className="text-3xl font-bold mb-6">
              I'm Shanto Roy
            </h3>

            <p className="text-gray-400 leading-8 mb-5">
              I am a Computer Science and Engineering graduate from
              Dhaka International University. I am passionate about
              software development, problem solving and building
              modern web applications.
            </p>

            <p className="text-gray-400 leading-8 mb-5">
              My technical interests include JavaScript, React,
              Node.js, Express.js, MongoDB and Artificial Intelligence.
              I enjoy learning new technologies and applying them
              to practical projects.
            </p>

            <p className="text-gray-400 leading-8 mb-8">
              My career goal is to become a skilled Full-Stack Web
              Developer and contribute to building useful software
              solutions.
            </p>

            <div className="surface-card p-5 mb-8">
              <p className="text-sm text-purple-400 font-semibold mb-2">
                EDUCATION
              </p>
              <h4 className="font-bold text-white">
                BSc in Computer Science & Engineering
              </h4>
              <p className="text-gray-400 text-sm mt-2">
                Dhaka International University
              </p>
              <p className="text-gray-500 text-sm mt-1">
                2022 – 2026 | CGPA: 3.75 / 4.00
              </p>
            </div>

            <a
              href="/Shanto-Roy-CV.pdf"
              download
              className="primary-button"
            >
              Download CV
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="surface-card p-7"
              >
                <h3 className="text-4xl font-extrabold gradient-text mb-4">
                  {item.number}
                </h3>

                <h4 className="text-white font-bold mb-2">
                  {item.title}
                </h4>

                <p className="text-gray-400 text-sm leading-6">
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
