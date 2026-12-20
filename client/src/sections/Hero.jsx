import { useEffect, useState } from "react";
import { ArrowDownRight, Download } from "lucide-react";
import { FaFacebookF, FaGithub, FaLinkedin } from "react-icons/fa";

const animatedRoles = [
  "Full-Stack Developer",
  "Backend & API Developer",
  "React Developer",
];
const longestRole = "Backend & API Developer";
const accessibleHeadline =
  "I build responsive web applications with React, Node.js, Express.js, and MongoDB.";

const Hero = () => {
  const [imageFailed, setImageFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [typedRole, setTypedRole] = useState(() =>
    prefersReducedMotion ? animatedRoles[0] : "",
  );

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    let roleIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;
    let timer;

    const typeNextCharacter = () => {
      const currentRole = animatedRoles[roleIndex];
      characterIndex += isDeleting ? -1 : 1;
      setTypedRole(currentRole.slice(0, characterIndex));

      let delay = isDeleting ? 38 : 72;
      if (!isDeleting && characterIndex === currentRole.length) {
        isDeleting = true;
        delay = 1200;
      } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % animatedRoles.length;
        delay = 300;
      }
      timer = window.setTimeout(typeNextCharacter, delay);
    };

    const handleMotionPreferenceChange = (event) => {
      setPrefersReducedMotion(event.matches);
      if (event.matches) {
        window.clearTimeout(timer);
        roleIndex = 0;
        characterIndex = 0;
        isDeleting = false;
        setTypedRole(animatedRoles[0]);
      } else {
        roleIndex = 0;
        characterIndex = 0;
        isDeleting = false;
        setTypedRole("");
        timer = window.setTimeout(typeNextCharacter, 300);
      }
    };

    if (!motionPreference.matches) {
      timer = window.setTimeout(typeNextCharacter, 300);
    }

    motionPreference.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      window.clearTimeout(timer);
      motionPreference.removeEventListener(
        "change",
        handleMotionPreferenceChange,
      );
    };
  }, []);

  return (
    <section
      id="home"
      className="flex min-h-[min(760px,100svh)] items-center pb-14 pt-28 sm:pt-32"
    >
      <div className="section-container grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <div className="mb-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-copy">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available for work
          </div>

          <p className="section-kicker mb-4">SOFTWARE DEVELOPER</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-[-0.05em] text-copy sm:text-5xl lg:text-6xl">
            Hello, I&apos;m <span className="text-primary">Shanto Roy</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-copy sm:text-xl">
            <span className="sr-only">{accessibleHeadline}</span>
            <span className="inline-flex flex-wrap" aria-hidden="true">
              <span>I build as a&nbsp;</span>
              <span className="grid grid-cols-1">
                <span className="invisible col-start-1 row-start-1 min-w-0">
                  {longestRole}
                </span>
                <span className="col-start-1 row-start-1 min-w-0 text-accent">
                  {typedRole}
                  {!prefersReducedMotion && (
                    <span className="ml-0.5 inline-block h-[1em] w-px translate-y-0.5 animate-pulse bg-current motion-reduce:animate-none" />
                  )}
                </span>
              </span>
            </span>
          </p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
            Recent Computer Science and Engineering graduate from Dhaka
            International University, seeking entry-level or internship
            opportunities in software and IT.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="primary-button">
              View Projects
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a
              href="/Shanto-Roy-CV.pdf"
              download
              className="secondary-button"
            >
              <Download size={17} aria-hidden="true" />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="mr-1 text-sm text-muted">Find me on</span>
            <a
              href="https://github.com/ShantoDIU29"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="icon-button"
            >
              <FaGithub size={19} aria-hidden="true" />
            </a>
            <a
              href="https://linkedin.com/in/shanto-roy-435007329"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="icon-button"
            >
              <FaLinkedin size={19} aria-hidden="true" />
            </a>
            <a
              href="https://www.facebook.com/santoroy.99/"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook profile (opens in a new tab)"
              className="icon-button"
            >
              <FaFacebookF size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-float relative mx-auto w-full max-w-[25rem]">
          <div className="absolute -inset-3 rounded-[2rem] bg-primary/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface p-3 shadow-[var(--shadow-card)]">
            {imageFailed ? (
              <div
                className="flex aspect-square items-center justify-center rounded-[1.5rem] bg-surface-raised text-6xl font-extrabold text-primary"
                role="img"
                aria-label="Portrait placeholder for Shanto Roy"
              >
                SR
              </div>
            ) : (
              <img
                src="/profile.jpg"
                alt="Portrait of Shanto Roy"
                width="1254"
                height="1254"
                fetchPriority="high"
                decoding="async"
                onError={() => setImageFailed(true)}
                className="aspect-square w-full rounded-[1.5rem] object-cover"
              />
            )}
          </div>
          <div className="absolute -bottom-5 -left-2 rounded-2xl border border-border bg-surface px-4 py-3 shadow-[var(--shadow-card)] sm:-left-5">
            <p className="text-sm font-bold text-copy">CSE Graduate</p>
            <p className="mt-1 text-xs text-muted">Dhaka International University</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
