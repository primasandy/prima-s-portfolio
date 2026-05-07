import { Mail, Phone, Github, Linkedin, Instagram, MapPin } from "lucide-react";

const Contact = () => (
  <section id="contact" className="py-16 sm:py-20 md:py-28">
    <div className="container">
      <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem] bg-gradient-maroon text-primary-foreground p-6 sm:p-10 md:p-16 shadow-elegant">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-primary-foreground/10 blur-3xl" />
        <div className="relative grid md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase opacity-80">
              Let's Connect
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl md:text-5xl font-bold leading-tight">
              Have a project or role in mind?
            </h2>
            <p className="mt-4 opacity-85 leading-relaxed max-w-md">
              I'm open to opportunities in IoT, backend development and IT roles.
              Reach out — I respond promptly.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:primaprimus86@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary-foreground text-primary font-medium hover:scale-[1.02] transition-smooth"
              >
                <Mail className="w-4 h-4" />
                Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/primasandy86"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-smooth"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
            </div>
          </div>

          <ul className="space-y-4 text-sm">
            {[
              { icon: Mail, label: "Email", value: "primaprimus86@gmail.com", href: "mailto:primaprimus86@gmail.com" },
              { icon: Phone, label: "Phone", value: "+62 821 3939 6599", href: "tel:+6282139396599" },
              { icon: MapPin, label: "Location", value: "Yogyakarta, Indonesia" },
              { icon: Github, label: "GitHub", value: "github.com/primasandy", href: "https://github.com/primasandy" },
              { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/primasandy86", href: "https://www.linkedin.com/in/primasandy86" },
              { icon: Instagram, label: "Instagram", value: "@z1nxbaby__", href: "https://www.instagram.com/z1nxbaby__/" },
            ].map(({ icon: Icon, label, value, href }) => {
              const Tag: any = href ? "a" : "div";
              const props = href ? { href, target: href.startsWith("http") ? "_blank" : undefined, rel: "noreferrer" } : {};
              return (
                <li key={label}>
                  <Tag
                    {...props}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/15 hover:bg-primary-foreground/15 transition-smooth"
                  >
                    <span className="w-10 h-10 rounded-xl bg-primary-foreground/15 flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className="text-xs uppercase tracking-wider opacity-70">{label}</span>
                      <span className="font-medium">{value}</span>
                    </span>
                  </Tag>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <footer className="mt-12 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Prima Primudya Sandy. Crafted with care.
      </footer>
    </div>
  </section>
);

export default Contact;
