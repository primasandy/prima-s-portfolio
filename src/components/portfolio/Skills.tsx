import { HeartHandshake, ShoppingBag, Megaphone, Network, Code2, Cpu, Languages, Sparkles } from "lucide-react";
import Section from "./Section";

const skills = [
  { icon: HeartHandshake, title: "Customer Service & Sales", tags: ["Negotiation", "Loyalty", "Up-selling", "Conflict Resolution"] },
  { icon: ShoppingBag, title: "Retail Operations", tags: ["ERP / POS", "Stock Opname", "Cashier Closing", "Daily Reporting"] },
  { icon: Megaphone, title: "Communication & Teamwork", tags: ["Active Listening", "Cross-team", "Training Staff"] },
  { icon: Network, title: "IT Support & Networking", tags: ["CCNA", "Hardware", "Troubleshooting"] },
  { icon: Code2, title: "Web & Backend Development", tags: ["PHP", "Symfony", "MySQL", "REST API", "React"] },
  { icon: Cpu, title: "IoT Development", tags: ["ESP32", "MQTT", "Node-RED", "Sensors"] },
];

const Skills = () => (
  <Section
    id="skills"
    eyebrow="Skills"
    title={<>Strengths I bring to <span className="text-gradient-maroon">your team</span>.</>}
    description="A blend of front-line retail expertise and solid technical skills — useful whether you need someone behind the counter or behind the keyboard."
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

    {/* Languages + Highlights */}
    <div className="mt-12 grid md:grid-cols-2 gap-5">
      <div className="p-6 rounded-2xl bg-card border border-border">
        <div className="flex items-center gap-3">
          <Languages className="w-6 h-6 text-primary" />
          <h3 className="font-display text-lg font-semibold">Languages</h3>
        </div>
        <ul className="mt-5 space-y-4 text-sm">
          {[
            { lang: "Bahasa Indonesia", level: "Native / Fluent", value: 100 },
            { lang: "English", level: "Intermediate (Working Proficiency)", value: 65 },
          ].map((l) => (
            <li key={l.lang}>
              <div className="flex justify-between mb-1.5">
                <span className="font-medium">{l.lang}</span>
                <span className="text-muted-foreground text-xs">{l.level}</span>
              </div>
              <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                <div className="h-full bg-gradient-maroon rounded-full" style={{ width: `${l.value}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-6 rounded-2xl bg-card border border-border">
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 h-6 text-primary" />
          <h3 className="font-display text-lg font-semibold">What sets me apart</h3>
        </div>
        <ul className="mt-5 space-y-3 text-sm text-foreground/80">
          {[
            "Bridges retail floor & IT — rare combo that helps teams talk to each other.",
            "Calm under pressure — trained handling complaints, queues and tight closings.",
            "Self-taught builder — shipped 4+ live web apps outside of work.",
            "Quick onboarding — comfortable adapting to new SOPs, tools and stacks.",
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
);

export default Skills;
