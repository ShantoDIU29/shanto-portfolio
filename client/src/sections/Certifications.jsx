import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    name: "AI+ Prompt Engineer Level 1",
    issuer: "Netcom Learning-365",
    href: "https://drive.google.com/file/d/14yTeRoMcHzXZaA3fXgrttaAkw1mN1Bba/view",
  },
  {
    name: "AI-Powered Full Stack Development with Python & Django",
    href: "https://drive.google.com/file/d/1WSl_5X5aqRFBzhQknD5TiEFCY6K0iCvp/view",
  },
];

const Certifications = () => (
  <section id="certifications" className="section-padding relative overflow-hidden">
    <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-violet-600/10 blur-[120px]" />

    <div className="section-container relative">
      <div className="mb-12">
        <p className="section-kicker mb-4">CERTIFICATIONS &amp; ACHIEVEMENTS</p>
        <h2 className="section-title">
          Learning and <span className="gradient-text">growing.</span>
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {certifications.map((certification) => (
          <article
            key={certification.name}
            className="rounded-2xl border border-white/[0.08] bg-[#11111b]/80 p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:bg-[#141421] sm:p-8"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-400/10 text-violet-200">
              <Award size={22} aria-hidden="true" />
            </div>
            <h3 className="mt-6 text-lg font-bold leading-7 text-white">
              {certification.name}
            </h3>
            {certification.issuer && (
              <p className="mt-2 text-sm text-gray-400">
                {certification.issuer}
              </p>
            )}
            <a
              href={certification.href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition-colors hover:text-violet-200"
            >
              View certificate
              <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only">
                {" "}
                for {certification.name} (opens in a new tab)
              </span>
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
