import { ArrowUpRight, ShoppingBag, Layers, Smartphone, Bike, MapPin, Server, Megaphone } from "lucide-react";
import Section from "./Section";

const projects = [
  {
    icon: MapPin,
    tag: "Hospitality · Website",
    title: "Glamping Balebungah Website",
    desc: "Official website for Glamping Balebungah in Samigaluh, Kulon Progo. Built to present the destination, accommodation options, facilities and gallery, with booking and contact paths that help visitors plan their stay.",
    stack: ["Website Development", "Responsive Design", "Booking Experience", "SEO"],
    href: "https://glampingbalebungah.com/",
  },
  {
    icon: Megaphone,
    tag: "Digital Marketing · Paid Ads",
    title: "Digital Advertising Campaigns",
    desc: "Managed Meta Ads campaigns for Glamping Balebungah, from audience and campaign planning to budget control, optimisation and performance reporting. The exported campaign data records 368 messaging conversations across 12 messaging campaigns, with Rp1.52M total spend. Best cost per conversation: Rp2,457 (V11); highest conversations in one campaign: 71 (V9).",
    metrics: ["368 conversations", "12 messaging campaigns", "Rp1.52M ad spend", "Rp2,457 best cost / conversation"],
    stack: ["Meta Ads", "Instagram Ads", "Lead Generation", "Campaign Optimisation"],
  },
  {
    icon: ShoppingBag,
    tag: "Retail · Web",
    title: "Eiger Sleman",
    desc: "Product catalog & landing experience built to support an Eiger retail store — clean UI, fast browsing and mobile-first layout.",
    stack: ["React", "Tailwind", "Retail UX"],
    href: "https://eigersleman.netlify.app",
  },
  {
    icon: Layers,
    tag: "E-commerce · Web",
    title: "Zona Carpet",
    desc: "Online showcase for a carpet business — categorized catalog, product detail pages and contact-driven conversion.",
    stack: ["React", "Tailwind", "Catalog"],
    href: "https://zonacarpet.netlify.app",
  },
  {
    icon: Smartphone,
    tag: "Tooling · Web",
    title: "HPP Manager by Sandy",
    desc: "Cost-of-goods (HPP) calculator helping small businesses price products accurately and track margins.",
    stack: ["React", "Forms", "Business Logic"],
    href: "https://hppmanagerbysandy.netlify.app",
  },
  {
    icon: Bike,
    tag: "SaaS · Web",
    title: "Motorcycle Rental Tracker",
    desc: "Rental management dashboard — track bookings, customers and rental status in one place.",
    stack: ["React", "Dashboard", "CRUD"],
    href: "https://motorcyclerentaltracker.netlify.app",
  },
  {
    icon: MapPin,
    tag: "IoT · Real-time",
    title: "IoT Cat Tracker",
    desc: "Real-time GPS tracking system using ESP32, MQTT and Node-RED dashboards to visualize movement and history.",
    stack: ["ESP32", "MQTT", "Node-RED"],
  },
  {
    icon: Server,
    tag: "Backend · API",
    title: "Internal Backend Systems",
    desc: "Internal business systems built with PHP/Symfony and MySQL, exposing REST APIs deployed on AWS.",
    stack: ["PHP", "Symfony", "MySQL", "AWS"],
  },
];

const Projects = () => (
  <Section
    id="projects"
    eyebrow="Projects"
    title={<>Live work I've <span className="text-gradient-maroon">shipped</span>.</>}
    description="Beyond my retail role, I build real, deployed web tools — from catalogs and dashboards to IoT systems."
    className="bg-gradient-soft"
  >
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map(({ icon: Icon, tag, title, desc, stack, href, metrics }) => {
        const Wrap: any = href ? "a" : "article";
        const props = href ? { href, target: "_blank", rel: "noreferrer" } : {};
        return (
          <Wrap
            key={title}
            {...props}
            className="group relative p-7 rounded-3xl bg-card border border-border hover:-translate-y-2 hover:shadow-elegant transition-smooth flex flex-col"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-2xl bg-gradient-maroon text-primary-foreground flex items-center justify-center shadow-elegant">
                <Icon className="w-5 h-5" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-smooth" />
            </div>
            <span className="mt-6 text-xs font-semibold tracking-wider uppercase text-primary">
              {tag}
            </span>
            <h3 className="mt-2 font-display text-xl font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{desc}</p>
            {metrics && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                {metrics.map((metric) => (
                  <span key={metric} className="rounded-xl bg-accent/70 px-3 py-2 text-xs font-semibold text-accent-foreground">
                    {metric}
                  </span>
                ))}
              </div>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((s) => (
                <span key={s} className="px-2.5 py-1 rounded-md bg-accent text-accent-foreground text-xs font-medium">
                  {s}
                </span>
              ))}
            </div>
            {href && (
              <span className="mt-4 text-xs font-medium text-primary truncate">
                {href.replace("https://", "")}
              </span>
            )}
          </Wrap>
        );
      })}
    </div>
  </Section>
);

export default Projects;
