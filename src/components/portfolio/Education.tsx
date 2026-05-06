import { GraduationCap, Award } from "lucide-react";
import Section from "./Section";

const Education = () => (
  <Section
    id="education"
    eyebrow="Education & Certification"
    title={<>Foundations & <span className="text-gradient-maroon">credentials</span>.</>}
  >
    <div className="grid md:grid-cols-2 gap-6">
      <div className="p-7 rounded-3xl bg-card border border-border hover:shadow-card transition-smooth">
        <GraduationCap className="w-8 h-8 text-primary" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-xl font-semibold">Universitas Amikom Yogyakarta</h3>
        <p className="text-sm text-muted-foreground">Bachelor of Computer Engineering · 2021 — 2026</p>
        <p className="mt-4 text-sm leading-relaxed text-foreground/80">
          IoT research with faculty, MQTT-based sensor integration, scientific journal contribution
          and teaching assistant for programming and embedded systems courses.
        </p>
      </div>

      <div className="p-7 rounded-3xl bg-gradient-maroon text-primary-foreground shadow-elegant">
        <Award className="w-8 h-8" strokeWidth={1.5} />
        <h3 className="mt-5 font-display text-xl font-semibold">Cisco Certifications</h3>
        <p className="text-sm opacity-80">Networking Academy · Dec 2022</p>
        <ul className="mt-4 space-y-2 text-sm">
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/70" />
            CCNA: Introduction to Networks
          </li>
          <li className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground/70" />
            IT Essentials
          </li>
        </ul>
      </div>
    </div>
  </Section>
);

export default Education;
