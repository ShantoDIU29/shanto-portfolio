
import {
  Github,
  Linkedin,
  Download,
  ArrowRight,
} from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-24 px-6"
    >
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-purple-400 font-semibold mb-4">
            WELCOME TO MY PORTFOLIO
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm
            <span className="text-purple-500"> Shanto Roy</span>
          </h1>

          <h2 className="text-xl md:text-2xl text-gray-300 mt-5">
            Full-Stack Web Developer
          </h2>

          <p className="text-gray-400 mt-6 leading-8 max-w-xl">
            I am a Computer Science and Engineering graduate
            passionate about building modern, responsive and
            user-friendly web applications. I enjoy solving
            problems and learning new technologies.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="/Shanto-Roy-CV.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 border border-white/20 hover:border-purple-500 rounded-lg transition"
            >
              <Download size={18} />
              Download CV
            </a>

          </div>

          {/* Social Links */}
          <div className="flex gap-5 mt-10">

            <a
              href="https://github.com/ShantoDIU29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              <Github size={27} />
            </a>

            <a
              href="https://linkedin.com/in/shanto-roy-435007329"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              <Linkedin size={27} />
            </a>

          </div>
        </div>

        {/* Right Profile Image */}
        <div className="flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-br from-purple-500 to-blue-500 shadow-2xl shadow-purple-500/20">

            <img
              src="/profile.jpg"
              alt="Shanto Roy"
              className="w-full h-full rounded-full object-cover border-4 border-[#09090b]"
            />

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
