import { Download, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-24 px-6">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center">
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
            I am a Computer Science and Engineering graduate passionate about
            building modern, responsive and user-friendly web applications. I
            enjoy solving problems and learning new technologies.
          </p>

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

          <div className="flex gap-5 mt-10">
            <a
              href="https://github.com/ShantoDIU29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-purple-400 transition"
            >
             <svg
  xmlns="http://www.w3.org/2000/svg"
  width="27"
  height="27"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round"
>
  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
</svg>
            </a>

            <a
              href="https://linkedin.com/in/shanto-roy-435007329"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="27"
                height="27"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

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
