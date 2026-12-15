import { Download, ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-28 pb-16"
    >
      <div className="section-container grid md:grid-cols-2 gap-14 items-center">

        {/* Left Content */}
        <div className="order-2 md:order-1">

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/20 bg-purple-500/10 text-purple-300 text-sm font-medium mb-7">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            WELCOME TO MY PORTFOLIO
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Hi, I'm
            <br />
            <span className="gradient-text">Shanto Roy</span>
          </h1>

          <h2 className="text-xl sm:text-2xl font-semibold text-gray-300 mt-6">
            Full-Stack Web Developer
          </h2>

          <p className="text-gray-400 leading-8 mt-6 max-w-xl">
            I am a Computer Science and Engineering graduate passionate
            about building modern, responsive and user-friendly web
            applications. I enjoy solving problems, exploring new
            technologies and turning ideas into practical solutions.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="primary-button"
            >
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="/Shanto-Roy-CV.pdf"
              download
              className="secondary-button"
            >
              <Download size={18} />
              Download CV
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-10">
            <span className="text-sm text-gray-500">
              Find me on
            </span>

            <a
              href="https://github.com/ShantoDIU29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-purple-500 hover:bg-purple-500/10 transition"
            >
             <svg
  xmlns="http://www.w3.org/2000/svg"
  width="20"
  height="20"
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
>
  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.53v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.04-1.14 3.04-1.14.61 1.53.23 2.67.12 2.95.71.78 1.14 1.78 1.14 3 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08V22c0 .29.2.63.77.53A11.1 11.1 0 0 0 12 .9Z" />
</svg>
            </a>

            <a
              href="https://linkedin.com/in/shanto-roy-435007329"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-xl border border-white/10 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:border-blue-500 hover:bg-blue-500/10 transition"
            >
             <svg
  xmlns="http://www.w3.org/2000/svg"
  width="20"
  height="20"
  viewBox="0 0 24 24"
  fill="currentColor"
  aria-hidden="true"
>
  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
</svg>
            </a>
          </div>
        </div>

        {/* Right Profile Image */}
        <div className="order-1 md:order-2 flex justify-center">
          <div className="relative">

            <div className="absolute -inset-6 rounded-full bg-purple-600/20 blur-3xl"></div>

            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[390px] lg:h-[390px] rounded-full p-1 bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500 shadow-2xl shadow-purple-500/20">
              <div className="w-full h-full rounded-full overflow-hidden border-8 border-[#09090f] bg-[#171725]">
                <img
                  src="/profile.jpg"
                  alt="Shanto Roy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="absolute -bottom-4 -right-2 sm:right-0 px-5 py-3 rounded-xl border border-white/10 bg-[#171725]/95 backdrop-blur-xl shadow-xl">
              <p className="text-sm font-semibold text-white">
                CSE Graduate
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Class of 2026
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
