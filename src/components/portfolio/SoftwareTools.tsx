import { Briefcase, Palette, Code2, Cpu, LineChart } from "lucide-react";
import Section from "./Section";

type Tool = { name: string; slug: string; color: string; level: number };
type Category = { title: string; icon: typeof Briefcase; tools: Tool[] };

const categories: Category[] = [
  {
    title: "Office & Productivity",
    icon: Briefcase,
    tools: [
      { name: "Microsoft Word", slug: "microsoftword", color: "185ABD", level: 95 },
      { name: "Microsoft Excel", slug: "microsoftexcel", color: "217346", level: 90 },
      { name: "PowerPoint", slug: "microsoftpowerpoint", color: "B7472A", level: 90 },
      { name: "Google Docs", slug: "googledocs", color: "4285F4", level: 90 },
      { name: "Google Sheets", slug: "googlesheets", color: "34A853", level: 88 },
    ],
  },
  {
    title: "Design & Editing",
    icon: Palette,
    tools: [
      { name: "Photoshop", slug: "adobephotoshop", color: "31A8FF", level: 80 },
      { name: "Canva", slug: "canva", color: "00C4CC", level: 92 },
      { name: "Figma", slug: "figma", color: "F24E1E", level: 78 },
      { name: "Illustrator", slug: "adobeillustrator", color: "FF9A00", level: 70 },
      { name: "CapCut", slug: "capcut", color: "000000", level: 85 },
    ],
  },
  {
    title: "Programming & Development",
    icon: Code2,
    tools: [
      { name: "VS Code", slug: "visualstudiocode", color: "007ACC", level: 92 },
      { name: "PyCharm", slug: "pycharm", color: "21D789", level: 75 },
      { name: "GitHub", slug: "github", color: "181717", level: 88 },
      { name: "Git", slug: "git", color: "F05032", level: 85 },
      { name: "Postman", slug: "postman", color: "FF6C37", level: 80 },
      { name: "XAMPP", slug: "xampp", color: "FB7A24", level: 85 },
    ],
  },
  {
    title: "IoT & Embedded Systems",
    icon: Cpu,
    tools: [
      { name: "Arduino IDE", slug: "arduino", color: "00878F", level: 88 },
      { name: "Node-RED", slug: "nodered", color: "8F0000", level: 82 },
      { name: "MQTT", slug: "mqtt", color: "660066", level: 80 },
      { name: "ESP32", slug: "espressif", color: "E7352C", level: 85 },
      { name: "PlatformIO", slug: "platformio", color: "F5822A", level: 75 },
    ],
  },
  {
    title: "Trading & Data Analysis",
    icon: LineChart,
    tools: [
      { name: "MetaTrader 5", slug: "mql5", color: "0089D7", level: 78 },
      { name: "TradingView", slug: "tradingview", color: "131722", level: 82 },
      { name: "Python", slug: "python", color: "3776AB", level: 80 },
      { name: "Jupyter", slug: "jupyter", color: "F37626", level: 75 },
    ],
  },
];

const iconUrl = (slug: string, color: string) =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

const SoftwareTools = () => (
  <Section
    id="software"
    eyebrow="Software & Tools"
    title={
      <>
        Tools I use to <span className="text-gradient-maroon">get things done</span>.
      </>
    }
    description="A curated stack across office, design, development, IoT, and data — chosen for speed, quality, and reliable results."
  >
    <div className="relative">
      {/* Floating tech background blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute -top-20 -left-10 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float" />
        <div
          className="absolute top-1/3 -right-16 w-80 h-80 rounded-full bg-accent/40 blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-64 h-64 rounded-full bg-primary/5 blur-3xl animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {categories.map(({ title, icon: Icon, tools }) => (
          <div
            key={title}
            className="group relative rounded-3xl bg-card/80 backdrop-blur-sm border border-border p-6 sm:p-8 shadow-card hover:shadow-elegant hover:border-primary/40 transition-smooth"
          >
            <div className="absolute inset-x-0 -top-px h-1 bg-gradient-maroon rounded-t-3xl scale-x-0 group-hover:scale-x-100 origin-left transition-smooth" />

            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-gradient-maroon flex items-center justify-center shadow-elegant">
                <Icon className="w-5 h-5 text-primary-foreground" strokeWidth={2} />
              </div>
              <h3 className="font-display text-lg sm:text-xl font-semibold">{title}</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {tools.map((t) => (
                <div
                  key={t.name}
                  className="group/item relative flex flex-col items-center text-center p-4 rounded-2xl bg-background/60 border border-border/60 hover:border-primary/40 hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_hsl(var(--primary)/0.35)] transition-smooth"
                >
                  <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-primary/0 group-hover/item:bg-primary/10 blur-xl transition-smooth" />
                    <img
                      src={iconUrl(t.slug, t.color)}
                      alt={`${t.name} logo`}
                      loading="lazy"
                      className="relative w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-sm group-hover/item:scale-110 transition-smooth"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = `https://cdn.simpleicons.org/${t.slug}`;
                      }}
                    />
                  </div>
                  <p className="mt-3 text-xs sm:text-sm font-medium leading-tight">{t.name}</p>
                  <div className="mt-2 w-full h-1 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-gradient-maroon rounded-full transition-all duration-700"
                      style={{ width: `${t.level}%` }}
                    />
                  </div>
                  <span className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">
                    {t.level >= 90 ? "Expert" : t.level >= 80 ? "Advanced" : t.level >= 70 ? "Proficient" : "Familiar"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

export default SoftwareTools;
