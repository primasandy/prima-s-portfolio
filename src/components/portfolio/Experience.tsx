import { Briefcase, Code, Headphones, Wrench, ShoppingBag, Megaphone, Instagram } from "lucide-react";
import Section from "./Section";

const items = [
  {
    icon: Megaphone,
    role: "Freelance Digital Ads Specialist",
    company: "Independent · Freelance",
    period: "1 year experience",
    platforms: true,
    points: [
      "Plan and manage paid campaigns to introduce products, services, and tourism destinations to relevant audiences.",
      "Set campaign objectives, audience segments, locations, age ranges, interests, placements, and budgets across Meta Ads (Facebook & Instagram) and Google Ads.",
      "Prepare ad creatives, promotional content, and copy in line with campaign goals and target audiences.",
      "Monitor reach, impressions, clicks, CTR, messages, and cost per result; use campaign insights to refine targeting and budget allocation.",
      "Coordinate the campaign workflow from briefing and content preparation to launch, monitoring, and performance reporting.",
    ],
  },
  {
    icon: ShoppingBag,
    role: "Retail Assistant",
    company: "PT Eigerindo Multi Produk Industri",
    period: "Feb 2025 — Feb 2026",
    points: [
      "Delivered professional customer service to maintain loyalty.",
      "Operated ERP/POS systems and managed daily sales reporting.",
      "Handled stock opname and cashier financial closing.",
    ],
  },
  {
    icon: Headphones,
    role: "IT Support & Deal Maker",
    company: "CoverSuper Indonesia",
    period: "Feb 2024 — Jan 2025",
    points: [
      "Negotiated and closed strategic partnerships to grow sales.",
      "Resolved hardware, software and internal network issues.",
      "Installed, maintained and supported company IT systems.",
    ],
  },
  {
    icon: Code,
    role: "Backend Developer",
    company: "Zapplerepair Jakarta",
    period: "Mar 2022 — Nov 2023",
    points: [
      "Built internal systems with PHP (Symfony) and MySQL.",
      "Designed and integrated RESTful APIs across modules.",
      "Configured and deployed services on AWS for stable performance.",
    ],
  },
  {
    icon: Briefcase,
    role: "Head Office",
    company: "Laptop Bagus Jombang",
    period: "Sep 2021 — Jan 2023",
    points: [
      "Led team operations to hit sales and service targets.",
      "Managed inventory, finance and vendor coordination.",
      "Trained staff in troubleshooting and customer service.",
    ],
  },
  {
    icon: Wrench,
    role: "Computer Technician",
    company: "Laptop Bagus Jombang",
    period: "Jan 2021 — Jan 2022",
    points: [
      "Handled hardware & software troubleshooting — up to 15 units/week.",
      "Communicated directly with customers for diagnosis & solutions.",
      "Supported marketing with accurate product specifications.",
    ],
  },
];

const Experience = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title={<>A track record across <span className="text-gradient-maroon">technology, marketing & service</span>.</>}
    className="bg-gradient-soft"
  >
    <div className="relative">
      <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
      <div className="space-y-10">
        {items.map((item, i) => {
          const Icon = item.icon;
          const left = i % 2 === 0;
          return (
            <div
              key={i}
              className={`relative md:grid md:grid-cols-2 md:gap-12 items-center ${
                left ? "" : "md:[&>*:first-child]:order-2"
              }`}
            >
              <div className={`pl-14 md:pl-0 ${left ? "md:text-right md:pr-12" : "md:pl-12"}`}>
                <div className="inline-block p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-elegant hover:-translate-y-1 transition-smooth text-left">
                  <div className="text-xs font-medium text-primary tracking-wider uppercase">
                    {item.period}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold">{item.role}</h3>
                  <p className="text-sm text-muted-foreground">{item.company}</p>
                  {item.platforms && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs font-semibold">
                        <span className="text-lg leading-none font-bold text-blue-600">∞</span> Meta Ads
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs font-semibold">
                        <Instagram className="h-4 w-4 text-pink-500" /> Instagram Ads
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/60 px-3 py-2 text-xs font-semibold">
                        <span className="text-base leading-none font-extrabold bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">G</span> Google Ads
                      </span>
                    </div>
                  )}
                  <ul className="mt-4 space-y-1.5 text-sm text-foreground/80">
                    {item.points.map((p) => (
                      <li key={p} className="flex gap-2">
                        <span className="text-primary mt-1.5 w-1 h-1 rounded-full bg-primary shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="hidden md:block" />
              <div className="absolute left-0 md:left-1/2 top-6 md:top-1/2 md:-translate-y-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-gradient-maroon text-primary-foreground flex items-center justify-center shadow-elegant">
                <Icon className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </Section>
);

export default Experience;
