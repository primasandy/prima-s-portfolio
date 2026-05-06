import { ArrowUpRight, MapPin, Server, Network } from "lucide-react";
import Section from "./Section";

const projects = [
  {
    icon: MapPin,
    tag: "IoT · Real-time",
    title: "IoT Cat Tracker",
    desc: "Real-time GPS tracking system using ESP32, MQTT and Node-RED dashboards to visualize movement and history.",
    stack: ["ESP32", "MQTT", "Node-RED", "GPS"],
  },
  {
    icon: Server,
    tag: "Backend · API",
    title: "Backend Systems & API Development",
    desc: "Internal business systems built with PHP/Symfony and MySQL, exposing REST APIs deployed on AWS.",
    stack: ["PHP", "Symfony", "MySQL", "AWS"],
  },
  {
    icon: Network,
    tag: "Infra · IT",
    title: "IT Infrastructure & Troubleshooting",
    desc: "End-to-end IT support — installation, network configuration and diagnostics across multiple environments.",
    stack: ["Networking", "Hardware", "Diagnostics"],
  },
];

const Projects = () => (
  <Section
    id="projects"
    eyebrow="Projects"
    title={<>Selected <span className="text-gradient-maroon">work</span>.</>}
    description="A snapshot of projects spanning IoT, backend engineering and IT infrastructure."
    className="bg-gradient-soft"
  >
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map(({ icon: Icon, tag, title, desc, stack }) => (
        <article
          key={title}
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
          <div className="mt-5 flex flex-wrap gap-2">
            {stack.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-md bg-accent text-accent-foreground text-xs font-medium">
                {s}
              </span>
            ))}
          </div>
        </article>
      ))}
    </div>
  </Section>
);

export default Projects;
