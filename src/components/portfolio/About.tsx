import { Brain, Zap, Users, MessageSquare, Target } from "lucide-react";
import Section from "./Section";

const traits = [
  { icon: Brain, label: "Analytical Thinking", desc: "Breaking down complex problems into clear, actionable steps." },
  { icon: Zap, label: "Fast Learner", desc: "Quickly absorb new tools, frameworks and technical concepts." },
  { icon: Target, label: "Adaptable", desc: "Comfortable across roles — from technician to backend developer." },
  { icon: Users, label: "Team Player", desc: "Effective in cross-functional teams and independent work alike." },
  { icon: MessageSquare, label: "Clear Communicator", desc: "Translating tech into language clients and teams understand." },
];

const About = () => (
  <Section
    id="about"
    eyebrow="About Me"
    title={<>Retail professional with a <span className="text-gradient-maroon">technical edge</span>.</>}
    description="5+ years in retail and customer-facing roles — handling ERP/POS, sales, stock opname and team coordination — combined with a Computer Engineering degree from Universitas Amikom Yogyakarta and hands-on experience in IT support, web and IoT development. I adapt fast, learn faster, and enjoy collaborating across teams."
  >
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {traits.map(({ icon: Icon, label, desc }) => (
        <div
          key={label}
          className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/40 hover:shadow-card transition-smooth"
        >
          <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center text-primary group-hover:bg-gradient-maroon group-hover:text-primary-foreground transition-smooth">
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold">{label}</h3>
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>
  </Section>
);

export default About;
