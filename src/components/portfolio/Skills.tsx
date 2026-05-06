import { Cpu, Database, Network, Megaphone, HeartHandshake, Lightbulb } from "lucide-react";
import Section from "./Section";

const skills = [
  { icon: Cpu, title: "IoT Development", tags: ["ESP32", "MQTT", "Node-RED", "Sensors"] },
  { icon: Database, title: "Backend Development", tags: ["PHP", "Symfony", "MySQL", "REST API"] },
  { icon: Network, title: "IT Support & Networking", tags: ["CCNA", "Hardware", "Troubleshooting"] },
  { icon: Megaphone, title: "Digital Marketing", tags: ["Content", "Campaigns", "Analytics"] },
  { icon: HeartHandshake, title: "Customer Service", tags: ["Negotiation", "ERP/POS", "Retail"] },
  { icon: Lightbulb, title: "Problem Solving", tags: ["Analytical", "Diagnosis", "Process"] },
];

const Skills = () => (
  <Section
    id="skills"
    eyebrow="Skills"
    title={<>Tools and abilities I bring to <span className="text-gradient-maroon">the table</span>.</>}
  >
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {skills.map(({ icon: Icon, title, tags }) => (
        <div
          key={title}
          className="group relative p-6 rounded-2xl bg-card border border-border overflow-hidden hover:border-primary/50 hover:shadow-elegant transition-smooth"
        >
          <div className="absolute inset-x-0 -top-px h-1 bg-gradient-maroon scale-x-0 group-hover:scale-x-100 origin-left transition-smooth" />
          <Icon className="w-8 h-8 text-primary" strokeWidth={1.5} />
          <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((t) => (
              <span
                key={t}
                className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Section>
);

export default Skills;
