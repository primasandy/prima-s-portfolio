import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#software", label: "Software" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
        scrolled || open ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16">
        <a href="#home" onClick={() => setOpen(false)} className="font-display text-lg font-bold tracking-tight">
          Prima<span className="text-primary">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-muted-foreground hover:text-primary transition-smooth"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-3">
          <a
            href="/Prima-Primudya-Sandy-CV.pdf"
            download
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-smooth"
          >
            ↓ CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-glow transition-smooth"
          >
            Hit Me Up
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card text-foreground hover:text-primary hover:border-primary/40 transition-smooth"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out border-t border-border ${
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0 border-transparent"
        }`}
      >
        <div className="container py-6 flex flex-col gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="px-3 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent hover:text-primary transition-smooth"
            >
              {l.label}
            </a>
          ))}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href="/Prima-Primudya-Sandy-CV.pdf"
              download
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-smooth"
            >
              <Download className="w-4 h-4" /> CV
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center px-4 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-glow transition-smooth"
            >
              Hit Me Up
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
