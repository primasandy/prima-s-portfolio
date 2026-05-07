import { ArrowRight, Mail, Download } from "lucide-react";
import portrait from "@/assets/prima-portrait.png";

const Hero = () => {
  return (
    <section id="home" className="relative pt-24 pb-14 sm:pt-28 sm:pb-20 md:pt-36 md:pb-28 overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full bg-accent/40 blur-3xl" />

      <div className="container relative grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-xs font-medium tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Available for opportunities
          </span>
          <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1]">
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

          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full bg-gradient-maroon text-primary-foreground font-medium shadow-elegant hover:scale-[1.02] transition-smooth text-sm sm:text-base"
            >
              Hit Me Up
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-border bg-card text-foreground font-medium hover:border-primary hover:text-primary transition-smooth text-sm sm:text-base"
            >
              <Mail className="w-4 h-4" />
              View Portfolio
            </a>
            <a
              href="/Prima-Primudya-Sandy-CV.pdf"
              download
              className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 rounded-full border border-primary/30 bg-primary/5 text-primary font-medium hover:bg-primary hover:text-primary-foreground transition-smooth text-sm sm:text-base"
            >
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 sm:flex sm:gap-8 text-sm">
            <div>
              <div className="text-xl sm:text-2xl font-display font-bold text-primary">5+</div>
              <div className="text-muted-foreground text-xs sm:text-sm">Years experience</div>
            </div>
            <div className="sm:border-l sm:border-border sm:pl-8">
              <div className="text-xl sm:text-2xl font-display font-bold text-primary">7</div>
              <div className="text-muted-foreground text-xs sm:text-sm">Companies</div>
            </div>
            <div className="sm:border-l sm:border-border sm:pl-8">
              <div className="text-xl sm:text-2xl font-display font-bold text-primary">2</div>
              <div className="text-muted-foreground text-xs sm:text-sm">Cisco certs</div>
            </div>
          </div>
        </div>

        <div className="order-1 md:order-2 relative animate-fade-in">
          <div className="relative mx-auto max-w-[260px] sm:max-w-sm md:max-w-md">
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
