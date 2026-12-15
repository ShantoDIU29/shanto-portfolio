import { ArrowUp } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-white/[0.07]">
    <div className="section-container flex flex-col gap-4 py-7 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
      <p>
        <span className="font-semibold text-gray-300">Shanto Roy</span>
        <span className="mx-2 text-gray-700">/</span>
        © {new Date().getFullYear()} All rights reserved.
      </p>
      <a
        href="#home"
        className="inline-flex items-center gap-2 transition-colors hover:text-white"
      >
        Back to top
        <ArrowUp size={15} aria-hidden="true" />
      </a>
    </div>
  </footer>
);

export default Footer;
