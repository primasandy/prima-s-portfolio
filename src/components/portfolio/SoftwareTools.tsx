import { Briefcase, Palette, Code2, Cpu, LineChart } from "lucide-react";
import Section from "./Section";

type Tool = { name: string; src: string; fallback?: string; level: number };
type Category = { title: string; icon: typeof Briefcase; tools: Tool[] };

const i8 = (slug: string) => `https://img.icons8.com/color/96/${slug}.png`;
const fav = (domain: string) => `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

const categories: Category[] = [
  {
    title: "Office & Productivity",
    icon: Briefcase,
    tools: [
      { name: "Microsoft Word", src: i8("microsoft-word-2019"), level: 95 },
      { name: "Microsoft Excel", src: i8("microsoft-excel-2019"), level: 90 },
      { name: "PowerPoint", src: i8("microsoft-powerpoint-2019"), level: 90 },
      { name: "Google Docs", src: i8("google-docs"), level: 90 },
      { name: "Google Sheets", src: i8("google-sheets"), level: 88 },
    ],
  },
  {
    title: "Design & Editing",
    icon: Palette,
    tools: [
      { name: "Photoshop", src: i8("adobe-photoshop"), level: 80 },
      { name: "Canva", src: i8("canva"), level: 92 },
      { name: "Figma", src: i8("figma"), level: 78 },
      { name: "Illustrator", src: i8("adobe-illustrator"), level: 70 },
      { name: "CapCut", src: fav("capcut.com"), level: 85 },
    ],
  },
  {
    title: "Programming & Development",
    icon: Code2,
    tools: [
      { name: "VS Code", src: i8("visual-studio-code-2019"), level: 92 },
      { name: "PyCharm", src: i8("pycharm"), level: 75 },
      { name: "GitHub", src: i8("github"), level: 88 },
      { name: "Git", src: i8("git"), level: 85 },
      { name: "Postman", src: "https://voyager.postman.com/logo/postman-logo-icon-orange.svg", fallback: i8("postman"), level: 80 },
      { name: "XAMPP", src: i8("xampp"), level: 85 },
    ],
  },
  {
    title: "IoT & Embedded Systems",
    icon: Cpu,
    tools: [
      { name: "Arduino IDE", src: i8("arduino"), level: 88 },
      { name: "Node-RED", src: "https://cdn.simpleicons.org/nodered/8F0000", fallback: fav("nodered.org"), level: 82 },
      { name: "MQTT", src: "https://cdn.simpleicons.org/mqtt/660066", fallback: fav("mqtt.org"), level: 80 },
      { name: "ESP32", src: "https://cdn.simpleicons.org/espressif/E7352C", fallback: fav("espressif.com"), level: 85 },
      { name: "PlatformIO", src: "https://cdn.simpleicons.org/platformio/F5822A", fallback: fav("platformio.org"), level: 75 },
    ],
  },
  {
    title: "Trading & Data Analysis",
    icon: LineChart,
    tools: [
      { name: "MetaTrader 5", src: fav("metatrader5.com"), level: 78 },
      { name: "TradingView", src: "https://cdn.simpleicons.org/tradingview/2962FF", fallback: fav("tradingview.com"), level: 82 },
      { name: "Python", src: i8("python"), level: 80 },
      { name: "Jupyter", src: "https://img.icons8.com/fluency/96/jupyter.png", fallback: fav("jupyter.org"), level: 75 },
    ],
  },
];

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
                      src={t.src}
                      alt={`${t.name} logo`}
                      loading="lazy"
                      className="relative w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-sm group-hover/item:scale-110 transition-smooth"
                      onError={(e) => {
                        const img = e.currentTarget as HTMLImageElement;
                        const fb = t.fallback ?? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(t.name)}.com&sz=128`;
                        if (img.src !== fb) img.src = fb;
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
