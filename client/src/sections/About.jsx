import { Award, ArrowUpRight, GraduationCap } from "lucide-react";

const highlights = [
  {
    number: "380+",
    title: "Problems solved",
  },
  {
    number: "3",
    title: "Featured projects",
  },
  {
    number: "3.96 / 4.00",
    title: "CGPA",
  },
  {
    number: "2026",
    title: "Graduation year",
  },
];

const milestones = [
  {
    type: "Education",
    title: "BSc in Computer Science & Engineering",
    detail: "Dhaka International University · 2022–2026 · CGPA: 3.96 / 4.00",
  },
  {
    type: "Certification",
    title: "AI+ Prompt Engineer Level 1",
    detail: "AI CERTs™ · Netcom Learning-365",
    href: "https://drive.google.com/file/d/14yTeRoMcHzXZaA3fXgrttaAkw1mN1Bba/view",
  },
  {
    type: "Certification",
    title: "AI-Powered Full Stack Development with Python & Django",
    href: "https://drive.google.com/file/d/1WSl_5X5aqRFBzhQknD5TiEFCY6K0iCvp/view",
  },
];

const About = () => (
  <section id="about" className="section-padding">
    <div className="section-container">
      <div className="mb-12 max-w-3xl">
        <p className="section-kicker mb-4">ABOUT</p>
        <h2 className="section-title">
          Building skills through <span className="text-primary">practice.</span>
        </h2>
        <p className="mt-5 text-base leading-7 text-muted">
          I am a Computer Science and Engineering graduate from Dhaka
          International University. I am interested in software development,
          problem solving, and building practical web applications.
        </p>
        <p className="mt-4 text-base leading-7 text-muted">
          My technical interests include JavaScript, React, Node.js, Express.js,
          MongoDB, and Artificial Intelligence. I enjoy learning new technologies
          and applying them to practical projects.
        </p>
        <p className="mt-4 text-base leading-7 text-muted">
          My career goal is to become a skilled Full-Stack Web Developer and
          contribute to building useful software solutions.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14">
        <div>
          <h3 className="text-xl font-bold text-copy">Education &amp; learning</h3>
          <ol className="mt-6 space-y-4">
            {milestones.map((milestone) => {
              const Icon =
                milestone.type === "Education" ? GraduationCap : Award;
              return (
                <li
                  key={milestone.title}
                  className="surface-card flex gap-4 p-5"
                >
                  {milestone.type === "Education" ? (
                    <img
                      src="/education/diu-convocation.png"
                      alt="Shanto Roy at the Dhaka International University convocation"
                      width="768"
                      height="961"
                      loading="lazy"
                      decoding="async"
                      className="h-24 w-20 shrink-0 self-start rounded-xl object-cover sm:h-32 sm:w-24"
                    />
                  ) : (
                    <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {milestone.type}
                    </p>
                    <h4 className="mt-1 font-semibold leading-6 text-copy">
                      {milestone.title}
                    </h4>
                    {milestone.detail && (
                      <p className="mt-1 text-sm leading-6 text-muted">
                        {milestone.detail}
                      </p>
                    )}
                    {milestone.href && (
                      <a
                        className="primary-button compact-button mt-2 w-fit"
                        href={milestone.href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Verify ${milestone.title} certificate (opens in a new tab)`}
                      >
                        Verify
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
          <a
            href="/Shanto-Roy-CV.pdf"
            download
            className="secondary-button mt-6"
          >
            Download CV
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div>
          <h3 className="text-xl font-bold text-copy">At a glance</h3>
          <div className="mt-6 grid grid-cols-2 gap-4">
            {highlights.map((item) => (
              <article key={item.title} className="surface-card p-5 sm:p-6">
                <p className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl">
                  {item.number}
                </p>
                <h4 className="mt-3 text-sm font-semibold leading-5 text-copy">
                  {item.title}
                </h4>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
