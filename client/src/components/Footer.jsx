import { ArrowUp } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border">
    <div className="section-container flex flex-col gap-4 py-7 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
      <p>
        <span className="font-semibold text-copy">Shanto Roy</span>
        <span className="mx-2 text-muted">/</span>
        © {new Date().getFullYear()} All rights reserved.
      </p>
      <a
        href="#home"
        className="secondary-button text-sm"
      >
        Back to top
        <ArrowUp size={15} aria-hidden="true" />
      </a>
    </div>
  </footer>
);

export default Footer;
