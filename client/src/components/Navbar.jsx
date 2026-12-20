import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { createPortal } from "react-dom";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Competitive", href: "#competitive-programming" },
  { name: "Certifications", href: "#certifications" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const getInitialTheme = () => {
  const savedTheme = window.localStorage.getItem("portfolio-theme");
  if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState(getInitialTheme);
  const menuButtonRef = useRef(null);
  const drawerRef = useRef(null);
  const restoreFocusRef = useRef(true);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#09090f" : "#f5f7fb");
  }, [theme]);

  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    drawerRef.current?.querySelector("a")?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        return;
      }

      if (event.key !== "Tab" || !drawerRef.current) return;
      const focusableElements = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };

    const handleResize = () => {
      if (window.matchMedia("(min-width: 1280px)").matches) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
      if (restoreFocusRef.current) menuButton?.focus();
      restoreFocusRef.current = true;
    };
  }, [isOpen]);

  const closeDrawer = (shouldRestoreFocus = true) => {
    restoreFocusRef.current = shouldRestoreFocus;
    setIsOpen(false);
  };

  const ThemeButton = (
    <button
      type="button"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="icon-button"
    >
      {theme === "dark" ? (
        <Sun size={18} aria-hidden="true" />
      ) : (
        <Moon size={18} aria-hidden="true" />
      )}
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-page/95 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6"
      >
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 text-xl font-extrabold tracking-tight text-copy"
          aria-label="Shanto Roy, home"
        >
          <img
            src="/profile.jpg"
            alt=""
            width="40"
            height="40"
            className="h-10 w-10 rounded-full border border-border object-cover"
          />
          <span>Shanto<span className="text-primary">.</span></span>
        </a>

        <div className="hidden items-center gap-3 xl:flex 2xl:gap-5">
          {navLinks.map((link) => {
            const sectionId = link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={
                  activeSection === sectionId ? "location" : undefined
                }
                className={`min-h-11 content-center text-sm font-medium transition-colors ${
                  activeSection === sectionId
                    ? "text-primary"
                    : "text-muted hover:text-copy"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {ThemeButton}
          <a
            href="#contact"
            className="primary-button hidden xl:inline-flex"
          >
            Hire Me
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="icon-button xl:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            {isOpen ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {isOpen &&
        createPortal(
          <div className="fixed inset-x-0 bottom-0 top-16 z-40 xl:hidden">
            <button
              type="button"
              aria-label="Close navigation menu"
              className="absolute inset-0 h-full w-full bg-black/50"
              onClick={() => closeDrawer()}
            />
            <div
              ref={drawerRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-labelledby="mobile-navigation-title"
              className="mobile-drawer-panel relative z-10 ml-auto mr-3 mt-3 max-h-[calc(100dvh-5rem)] w-[calc(100%-1.5rem)] max-w-sm overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-2xl"
            >
              <h2 id="mobile-navigation-title" className="sr-only">
                Navigation menu
              </h2>
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {navLinks.map((link) => {
                  const sectionId = link.href.slice(1);
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      aria-current={
                        activeSection === sectionId ? "location" : undefined
                      }
                      onClick={() => closeDrawer(false)}
                      className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium ${
                        activeSection === sectionId
                          ? "bg-primary/10 text-primary"
                          : "text-muted hover:bg-surface-raised hover:text-copy"
                      }`}
                    >
                      {link.name}
                    </a>
                  );
                })}
                <a
                  href="#contact"
                  onClick={() => closeDrawer(false)}
                  className="primary-button mt-3"
                >
                  Hire Me
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </nav>
            </div>
          </div>,
          document.body,
        )}
    </header>
  );
};

export default Navbar;
