import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  Mail,
  MapPin,
} from "lucide-react";

const contactEmail = "shantosr3559@gmail.com";
const emailHref = `mailto:${contactEmail}?subject=Portfolio%20inquiry`;

const Contact = () => (
  <section id="contact" className="section-padding">
    <div className="section-container">
      <div className="relative overflow-hidden rounded-[28px] border border-violet-300/15 bg-gradient-to-br from-[#1a1530] via-[#131321] to-[#101522] px-6 py-12 sm:px-10 md:px-14 md:py-16">
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-500/15 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="section-kicker mb-4">LET&apos;S CONNECT</p>
            <h2 className="max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Have an idea?
              <br />
              <span className="gradient-text">Let&apos;s talk.</span>
            </h2>
            <p className="mt-6 max-w-xl leading-7 text-gray-400">
              Interested in working together or just want to say hello? Send
              me an email or connect through LinkedIn.
            </p>

            <a
              href={emailHref}
              className="primary-button mt-8"
            >
              <Mail size={17} aria-hidden="true" />
              Send an email
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href="https://github.com/ShantoDIU29"
              target="_blank"
              rel="noreferrer"
              className="project-contact-link flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-200">
                <Code2 size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-gray-500">GITHUB</span>
                <span className="mt-1 block truncate text-sm font-semibold text-white">
                  ShantoDIU29
                </span>
              </span>
              <ArrowUpRight size={17} className="text-gray-500" aria-hidden="true" />
            </a>

            <a
              href="https://linkedin.com/in/shanto-roy-435007329"
              target="_blank"
              rel="noreferrer"
              className="project-contact-link flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-200">
                <ExternalLink size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-gray-500">LINKEDIN</span>
                <span className="mt-1 block truncate text-sm font-semibold text-white">
                  Connect professionally
                </span>
              </span>
              <ArrowUpRight size={17} className="text-gray-500" aria-hidden="true" />
            </a>

            <a
              href={emailHref}
              className="project-contact-link flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-200">
                <Mail size={20} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xs text-gray-500">EMAIL</span>
                <span className="mt-1 block break-all text-sm font-semibold text-white">
                  {contactEmail}
                </span>
              </span>
              <ArrowUpRight size={17} className="shrink-0 text-gray-500" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 sm:col-span-2 lg:col-span-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-200">
                <MapPin size={20} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-xs text-gray-500">BASED IN</span>
                <span className="mt-1 block text-sm font-semibold text-white">
                  Dhaka, Bangladesh
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
