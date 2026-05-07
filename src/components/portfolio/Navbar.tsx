import { useEffect, useState } from "react";
import { exportPortfolioPdf } from "@/lib/exportPortfolioPdf";
import { toast } from "@/hooks/use-toast";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-smooth ${
        scrolled ? "bg-background/85 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16">
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          Prima<span className="text-primary">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm">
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
          <button
            onClick={async () => {
              try {
                toast({ title: "Generating slide PDF...", description: "Preparing your portfolio." });
                await exportPortfolioPdf();
              } catch {
                toast({ title: "Export failed", variant: "destructive" });
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary/30 text-primary text-sm font-medium hover:bg-primary/10 transition-smooth"
          >
            ⤓ Portfolio PDF
          </button>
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
            style={{ backgroundColor: "hsl(var(--primary))" }}
          >
            Hit Me Up
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
