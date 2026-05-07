import { ArrowRight, Mail, Download, FileText } from "lucide-react";
import { useState } from "react";
import portrait from "@/assets/prima-portrait.png";
import { exportPortfolioPdf } from "@/lib/exportPortfolioPdf";
import { toast } from "@/hooks/use-toast";

const Hero = () => {
  const [exporting, setExporting] = useState(false);
  const handleExport = async () => {
    try {
      setExporting(true);
      toast({ title: "Generating portfolio PDF...", description: "Slide-style export in progress." });
      await exportPortfolioPdf();
      toast({ title: "Portfolio PDF ready", description: "Your slide-style portfolio has been downloaded." });
    } catch (e) {
      toast({ title: "Export failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setExporting(false);
    }
  };
  return (
    <section id="home" className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-accent/40 blur-3xl" />

      <div className="container relative grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-medium tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Available for opportunities
          </span>
          <h1 className="mt-6 text-4xl md:text-6xl font-bold leading-[1.05]">
            Hi, I'm <span className="text-gradient-maroon">Prima Primudya Sandy</span>
          </h1>
          <p className="mt-5 text-base md:text-lg font-medium text-foreground/80">
            Retail Professional · Customer Experience · IT & Web Developer
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed max-w-xl">
            5+ years delivering excellent customer service, ERP/POS operations
            and team performance in retail — backed by a strong technical
            background in IT support, web and IoT development.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 pdf-hide">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-maroon text-primary-foreground font-medium shadow-elegant hover:scale-[1.02] transition-smooth"
            >
              Hit Me Up
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border bg-card text-foreground font-medium hover:border-primary hover:text-primary transition-smooth"
            >
              <Mail className="w-4 h-4" />
              View Portfolio
            </a>
            <a
              href="/Prima-Primudya-Sandy-CV.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 bg-primary/5 text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
            <button
              onClick={handleExport}
              disabled={exporting}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-smooth disabled:opacity-60"
            >
              <FileText className="w-4 h-4" />
              {exporting ? "Exporting..." : "Export Portfolio PDF"}
            </button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground max-w-xl pdf-hide">
            Need a slide-style portfolio? Click <span className="font-semibold text-foreground">Export Portfolio PDF</span> — generates a clean, presentation-ready file (PPT-like layout) you can share with HR.
          </p>

          <div className="mt-10 flex gap-8 text-sm">
            <div>
              <div className="text-2xl font-display font-bold text-primary">5+</div>
              <div className="text-muted-foreground">Years experience</div>
            </div>
            <div className="border-l border-border pl-8">
              <div className="text-2xl font-display font-bold text-primary">7</div>
              <div className="text-muted-foreground">Companies</div>
            </div>
            <div className="border-l border-border pl-8">
              <div className="text-2xl font-display font-bold text-primary">2</div>
              <div className="text-muted-foreground">Cisco certs</div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 relative animate-fade-in">
          <div className="relative mx-auto max-w-sm md:max-w-md">
            <div className="absolute inset-0 -z-10 bg-gradient-maroon rounded-[2.5rem] rotate-3 opacity-90" />
            <div className="absolute inset-0 -z-10 bg-accent rounded-[2.5rem] -rotate-3" />
            <div className="relative bg-gradient-soft rounded-[2.5rem] overflow-hidden shadow-portrait">
              <img
                src={portrait}
                alt="Portrait of Prima Primudya Sandy"
                className="w-full h-auto object-cover animate-float"
                loading="eager"
              />
            </div>
            {/* Floating badges */}
            <div className="absolute -left-4 top-12 bg-card rounded-2xl shadow-card px-4 py-3 hidden sm:block">
              <div className="text-xs text-muted-foreground">Specialty</div>
              <div className="font-semibold text-sm">Retail + IT</div>
            </div>
            <div className="absolute -right-4 bottom-16 bg-card rounded-2xl shadow-card px-4 py-3 hidden sm:block">
              <div className="text-xs text-muted-foreground">Based in</div>
              <div className="font-semibold text-sm">Yogyakarta, ID</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
