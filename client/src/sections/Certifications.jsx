import { ExternalLink } from "lucide-react";

const certifications = [
  {
    name: "AI+ Prompt Engineer Level 1",
    issuer: "AI CERTs™ · Netcom Learning-365",
    image: {
      src: "/certifications/ai-prompt-engineer.png",
      width: 745,
      height: 520,
    },
    href: "https://drive.google.com/file/d/14yTeRoMcHzXZaA3fXgrttaAkw1mN1Bba/view",
  },
  {
    name: "AI-Powered Full Stack Development with Python & Django",
    issuer: "Ostad",
    image: {
      src: "/certifications/python-django-full-stack.png",
      width: 804,
      height: 572,
    },
    href: "https://drive.google.com/file/d/1WSl_5X5aqRFBzhQknD5TiEFCY6K0iCvp/view",
  },
  {
    name: "Corporate Presentation Skills",
    issuer: "GP Academy",
    image: {
      src: "/certifications/corporate-presentation-skills.png",
      width: 790,
      height: 566,
    },
    href: "https://drive.google.com/file/d/1LPmwRdq3tQx_KJrPlAJ9llCP6vzF-aCW/view?usp=sharing",
  },
  {
    name: "LinkedIn 101",
    issuer: "GP Academy",
    image: {
      src: "/certifications/linkedin-101.png",
      width: 788,
      height: 561,
    },
    href: "https://drive.google.com/file/d/1YxNZTLYHTFCzKnump5egzt33WUfCQ48a/view?usp=sharing",
  },
  {
    name: "Career Launchpad",
    issuer: "GP Academy",
    image: {
      src: "/certifications/career-launchpad.png",
      width: 794,
      height: 570,
    },
    href: "https://drive.google.com/file/d/1nSx5d9qIcvQk_APoLcSENOzCh0eu-JpC/view?usp=sharing",
  },
  {
    name: "Art of Communication",
    issuer: "GP Academy",
    image: {
      src: "/certifications/art-of-communication.png",
      width: 798,
      height: 565,
    },
    href: "https://drive.google.com/file/d/17Vkdno9gn3WwoGRHUNOh4yCpevOnhF5G/view?usp=sharing",
  },
  {
    name: "Acing Aptitude Tests",
    issuer: "GP Academy",
    image: {
      src: "/certifications/acing-aptitude-tests.png",
      width: 791,
      height: 565,
    },
    href: "https://drive.google.com/file/d/13koij1auwvV_jfVXLr9xdwcm9y0WIT0P/view?usp=sharing",
  },
  {
    name: "Smart CV",
    issuer: "GP Academy",
    image: {
      src: "/certifications/smart-cv.png",
      width: 788,
      height: 561,
    },
    href: "https://drive.google.com/file/d/1pv-BxFHfQ-Mr8PtkAMeRr7boiV_h-XtX/view?usp=sharing",
  },
  {
    name: "Excel Essentials for Workplace Productivity",
    issuer: "Passport to Earning Bangladesh",
    image: {
      src: "/certifications/excel-essentials-workplace-productivity.png",
      width: 787,
      height: 574,
    },
    href: "https://drive.google.com/file/d/1wBQ7aKump5Uj1dq6K5fSefoI6vFDb3xk/view?usp=sharing",
  },
];

const Certifications = () => (
  <section id="certifications" className="section-padding">
    <div className="section-container">
      <div className="mb-9">
        <p className="section-kicker mb-4">CERTIFICATIONS &amp; ACHIEVEMENTS</p>
        <h2 className="section-title">
          Learning and <span className="text-primary">growing.</span>
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {certifications.map((certification) => (
          <article
            key={certification.name}
            className="surface-card flex h-full flex-col p-6 sm:p-7"
          >
            <img
              src={certification.image.src}
              alt={`${certification.name} certificate`}
              width={certification.image.width}
              height={certification.image.height}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full rounded-xl border border-border bg-white object-contain p-1"
            />
            <h3 className="mt-5 text-lg font-bold leading-7 text-copy">
              {certification.name}
            </h3>
            <p className="mt-2 text-sm text-muted">{certification.issuer}</p>
            <a
              href={certification.href}
              target="_blank"
              rel="noreferrer"
              className="primary-button compact-button mt-auto w-fit"
              aria-label={`Verify ${certification.name} certificate (opens in a new tab)`}
            >
              Verify
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Certifications;
