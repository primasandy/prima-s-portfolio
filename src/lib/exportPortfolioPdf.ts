import { jsPDF } from "jspdf";

// Slide-style portfolio PDF (landscape A4, multi-page like PPT)
// Brand: maroon + cream. All vector for crisp output, with portrait image embedded.

const MAROON: [number, number, number] = [128, 0, 32];
const MAROON_DARK: [number, number, number] = [80, 0, 20];
const CREAM: [number, number, number] = [250, 246, 240];
const TEXT: [number, number, number] = [30, 22, 22];
const MUTED: [number, number, number] = [110, 95, 95];
const ACCENT: [number, number, number] = [232, 218, 200];

type Doc = jsPDF;

const W = 297; // A4 landscape mm
const H = 210;

async function loadImageDataUrl(src: string): Promise<string | null> {
  try {
    const res = await fetch(src);
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const r = new FileReader();
      r.onloadend = () => resolve(r.result as string);
      r.onerror = () => resolve(null);
      r.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function setFill(doc: Doc, c: [number, number, number]) {
  doc.setFillColor(c[0], c[1], c[2]);
}
function setText(doc: Doc, c: [number, number, number]) {
  doc.setTextColor(c[0], c[1], c[2]);
}
function setDraw(doc: Doc, c: [number, number, number]) {
  doc.setDrawColor(c[0], c[1], c[2]);
}

// Subtle batik-style decorative motif in a corner
function drawBatikMotif(doc: Doc, x: number, y: number, size: number, color: [number, number, number], alpha = 0.15) {
  doc.saveGraphicsState();
  // @ts-ignore
  doc.setGState(new (doc as any).GState({ opacity: alpha }));
  setDraw(doc, color);
  doc.setLineWidth(0.3);
  for (let r = size; r > 4; r -= 6) {
    doc.circle(x, y, r, "S");
  }
  // petals
  for (let a = 0; a < 360; a += 45) {
    const rad = (a * Math.PI) / 180;
    const x2 = x + Math.cos(rad) * size;
    const y2 = y + Math.sin(rad) * size;
    doc.line(x, y, x2, y2);
  }
  doc.restoreGraphicsState();
}

function pageBackground(doc: Doc, variant: "light" | "dark" | "soft" = "light") {
  if (variant === "dark") {
    setFill(doc, MAROON_DARK);
    doc.rect(0, 0, W, H, "F");
  } else if (variant === "soft") {
    setFill(doc, CREAM);
    doc.rect(0, 0, W, H, "F");
  } else {
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, W, H, "F");
  }
  // brand bar left
  setFill(doc, MAROON);
  doc.rect(0, 0, 6, H, "F");
}

function pageFooter(doc: Doc, pageNum: number, total: number, dark = false) {
  setText(doc, dark ? [220, 200, 200] : MUTED);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.text("Prima Primudya Sandy  ·  Portfolio", 14, H - 8);
  doc.text(`${pageNum} / ${total}`, W - 14, H - 8, { align: "right" });
}

function sectionEyebrow(doc: Doc, label: string, x: number, y: number, dark = false) {
  setText(doc, dark ? [240, 210, 210] : MAROON);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text(label.toUpperCase(), x, y, { charSpace: 1.2 });
}

function sectionTitle(doc: Doc, title: string, x: number, y: number, dark = false) {
  setText(doc, dark ? [255, 255, 255] : TEXT);
  doc.setFont("times", "bold");
  doc.setFontSize(28);
  doc.text(title, x, y);
}

function bodyText(doc: Doc, text: string, x: number, y: number, maxW: number, size = 10.5, color = TEXT) {
  setText(doc, color);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(size);
  const lines = doc.splitTextToSize(text, maxW) as string[];
  doc.text(lines, x, y);
  return y + lines.length * size * 0.42;
}

// ---------- SLIDES ----------

function slideCover(doc: Doc, portrait: string | null) {
  pageBackground(doc, "dark");
  drawBatikMotif(doc, W - 30, 30, 38, [255, 220, 220], 0.18);
  drawBatikMotif(doc, 35, H - 35, 30, [255, 220, 220], 0.12);

  // Left content
  setText(doc, [240, 210, 210]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("PORTFOLIO  ·  2026", 22, 30, { charSpace: 1.5 });

  setText(doc, [255, 255, 255]);
  doc.setFont("times", "bold");
  doc.setFontSize(46);
  doc.text("Prima Primudya", 22, 78);
  doc.text("Sandy", 22, 96);

  // accent line
  setDraw(doc, [240, 210, 210]);
  doc.setLineWidth(0.8);
  doc.line(22, 104, 70, 104);

  setText(doc, [240, 210, 210]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.text("Retail Professional · Customer Experience", 22, 116);
  doc.text("IT Support · Web & IoT Developer", 22, 124);

  setText(doc, [220, 195, 195]);
  doc.setFontSize(10);
  doc.text("Yogyakarta, Indonesia", 22, 138);
  doc.text("primaprimus86@gmail.com  ·  +62 821 3939 6599", 22, 145);
  doc.text("linkedin.com/in/primasandy86", 22, 152);

  // Portrait card right
  if (portrait) {
    const cw = 90;
    const ch = 120;
    const cx = W - cw - 22;
    const cy = (H - ch) / 2;
    // background card
    setFill(doc, MAROON);
    doc.roundedRect(cx - 4, cy + 6, cw, ch, 6, 6, "F");
    setFill(doc, [255, 240, 240]);
    doc.roundedRect(cx, cy, cw, ch, 6, 6, "F");
    try {
      doc.addImage(portrait, "PNG", cx + 4, cy + 4, cw - 8, ch - 8, undefined, "FAST");
    } catch {}
  }

  setText(doc, [220, 195, 195]);
  doc.setFontSize(8);
  doc.text("A premium portfolio · slide-style export", 22, H - 18);
}

function slideAbout(doc: Doc) {
  pageBackground(doc, "soft");
  drawBatikMotif(doc, W - 28, H - 28, 26, MAROON, 0.08);

  sectionEyebrow(doc, "About Me", 22, 30);
  sectionTitle(doc, "Retail professional with a technical edge.", 22, 48);

  bodyText(
    doc,
    "5+ years in retail and customer-facing roles — handling ERP/POS, sales, stock opname and team coordination — combined with a Computer Engineering degree from Universitas Amikom Yogyakarta and hands-on experience in IT support, web and IoT development.",
    22,
    62,
    180,
    11
  );

  // Right stats
  const stats = [
    { v: "5+", l: "Years experience" },
    { v: "7", l: "Companies" },
    { v: "4+", l: "Live web apps" },
    { v: "2", l: "Cisco certs" },
  ];
  const sx = 215;
  let sy = 60;
  stats.forEach((s) => {
    setFill(doc, [255, 255, 255]);
    doc.roundedRect(sx, sy, 60, 22, 3, 3, "F");
    setText(doc, MAROON);
    doc.setFont("times", "bold");
    doc.setFontSize(20);
    doc.text(s.v, sx + 6, sy + 14);
    setText(doc, MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(s.l, sx + 22, sy + 14);
    sy += 26;
  });

  // traits row
  const traits = [
    ["Analytical", "Breaks problems into clear steps."],
    ["Fast Learner", "Picks up tools and stacks quickly."],
    ["Adaptable", "From cashier to backend dev."],
    ["Team Player", "Cross-functional collaboration."],
    ["Communicator", "Bridges tech & non-tech teams."],
  ];
  const cardW = 50;
  const gap = 4;
  const totalW = traits.length * cardW + (traits.length - 1) * gap;
  const startX = (W - totalW) / 2;
  const cardY = 145;
  traits.forEach((t, i) => {
    const x = startX + i * (cardW + gap);
    setFill(doc, [255, 255, 255]);
    doc.roundedRect(x, cardY, cardW, 38, 3, 3, "F");
    setFill(doc, MAROON);
    doc.rect(x, cardY, cardW, 1.2, "F");
    setText(doc, TEXT);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(t[0], x + 4, cardY + 9);
    setText(doc, MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    const lines = doc.splitTextToSize(t[1], cardW - 8) as string[];
    doc.text(lines, x + 4, cardY + 17);
  });
}

function slideExperience(doc: Doc) {
  pageBackground(doc, "light");
  drawBatikMotif(doc, 30, H - 25, 22, MAROON, 0.08);
  sectionEyebrow(doc, "Experience", 22, 26);
  sectionTitle(doc, "A track record across tech & service.", 22, 44);

  const items = [
    { period: "Feb 2025 — Feb 2026", role: "Retail Assistant", company: "PT Eigerindo Multi Produk Industri", points: ["Professional customer service & loyalty", "ERP/POS, daily sales reporting", "Stock opname, cashier closing"] },
    { period: "Feb 2024 — Jan 2025", role: "IT Support & Deal Maker", company: "CoverSuper Indonesia", points: ["Closed strategic partnerships", "Resolved hardware/software/network issues", "Maintained company IT systems"] },
    { period: "Mar 2022 — Nov 2023", role: "Backend Developer", company: "Zapplerepair Jakarta", points: ["Internal systems with PHP/Symfony + MySQL", "RESTful APIs across modules", "Deployed services on AWS"] },
    { period: "Sep 2021 — Jan 2023", role: "Head Office", company: "Laptop Bagus Jombang", points: ["Led team to hit sales/service targets", "Inventory, finance, vendors", "Trained staff in service & troubleshooting"] },
  ];

  const colW = 64;
  const gap = 5;
  const startX = 22;
  const cardY = 56;
  items.forEach((it, i) => {
    const x = startX + i * (colW + gap);
    setFill(doc, [255, 255, 255]);
    doc.roundedRect(x, cardY, colW, 120, 4, 4, "F");
    setFill(doc, MAROON);
    doc.rect(x, cardY, colW, 3, "F");
    setText(doc, MAROON);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text(it.period.toUpperCase(), x + 5, cardY + 11, { charSpace: 0.6 });
    setText(doc, TEXT);
    doc.setFont("times", "bold");
    doc.setFontSize(13);
    const roleLines = doc.splitTextToSize(it.role, colW - 10) as string[];
    doc.text(roleLines, x + 5, cardY + 20);
    setText(doc, MUTED);
    doc.setFont("helvetica", "italic");
    doc.setFontSize(8.5);
    const compLines = doc.splitTextToSize(it.company, colW - 10) as string[];
    doc.text(compLines, x + 5, cardY + 20 + roleLines.length * 5.5);
    setText(doc, TEXT);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    let py = cardY + 50;
    it.points.forEach((p) => {
      setFill(doc, MAROON);
      doc.circle(x + 6, py - 1.4, 0.7, "F");
      const lines = doc.splitTextToSize(p, colW - 14) as string[];
      doc.text(lines, x + 9, py);
      py += lines.length * 4 + 3;
    });
  });
}

function slideSkills(doc: Doc) {
  pageBackground(doc, "soft");
  sectionEyebrow(doc, "Skills", 22, 26);
  sectionTitle(doc, "Strengths I bring to your team.", 22, 44);

  const skills = [
    { t: "Customer Service & Sales", tags: ["Negotiation", "Loyalty", "Up-selling"] },
    { t: "Retail Operations", tags: ["ERP / POS", "Stock Opname", "Reporting"] },
    { t: "Communication & Teamwork", tags: ["Active Listening", "Training"] },
    { t: "IT Support & Networking", tags: ["CCNA", "Hardware", "Troubleshooting"] },
    { t: "Web & Backend Dev", tags: ["PHP", "Symfony", "MySQL", "React"] },
    { t: "IoT Development", tags: ["ESP32", "MQTT", "Node-RED"] },
  ];
  const cw = 82;
  const ch = 36;
  const gx = 22;
  const gy = 58;
  skills.forEach((s, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = gx + col * (cw + 6);
    const y = gy + row * (ch + 6);
    setFill(doc, [255, 255, 255]);
    doc.roundedRect(x, y, cw, ch, 3, 3, "F");
    setFill(doc, MAROON);
    doc.circle(x + 7, y + 8, 2.2, "F");
    setText(doc, TEXT);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(s.t, x + 13, y + 10);
    setText(doc, MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(s.tags.join("  ·  "), x + 5, y + 22);
  });

  // Languages
  const ly = gy + 2 * (ch + 6) + 8;
  setFill(doc, [255, 255, 255]);
  doc.roundedRect(22, ly, 125, 38, 3, 3, "F");
  setText(doc, MAROON);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("LANGUAGES", 28, ly + 8, { charSpace: 1.2 });
  const langs = [
    { l: "Bahasa Indonesia", v: 1.0, lvl: "Native" },
    { l: "English", v: 0.65, lvl: "Intermediate" },
  ];
  langs.forEach((lg, i) => {
    const yy = ly + 16 + i * 10;
    setText(doc, TEXT);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.text(lg.l, 28, yy);
    setText(doc, MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(lg.lvl, 142, yy, { align: "right" });
    setFill(doc, [232, 218, 218]);
    doc.roundedRect(28, yy + 1.5, 114, 2, 1, 1, "F");
    setFill(doc, MAROON);
    doc.roundedRect(28, yy + 1.5, 114 * lg.v, 2, 1, 1, "F");
  });

  // What sets me apart
  setFill(doc, MAROON);
  doc.roundedRect(152, ly, 123, 38, 3, 3, "F");
  setText(doc, [255, 230, 230]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("WHAT SETS ME APART", 158, ly + 8, { charSpace: 1.2 });
  const apart = [
    "Bridges retail floor & IT.",
    "Calm under pressure.",
    "Self-taught builder, ships real apps.",
    "Quick onboarding, adapts fast.",
  ];
  setText(doc, [255, 255, 255]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  apart.forEach((a, i) => {
    doc.text("•  " + a, 158, ly + 16 + i * 5);
  });
}

function slideProjects(doc: Doc) {
  pageBackground(doc, "light");
  sectionEyebrow(doc, "Projects", 22, 26);
  sectionTitle(doc, "Live work I've shipped.", 22, 44);

  const projects = [
    { t: "Eiger Sleman", tag: "Retail · Web", d: "Product catalog & landing experience for an Eiger retail store.", url: "eigersleman.netlify.app" },
    { t: "Zona Carpet", tag: "E-commerce", d: "Online showcase for a carpet business, conversion-focused.", url: "zonacarpet.netlify.app" },
    { t: "HPP Manager", tag: "Tooling", d: "Cost-of-goods calculator for small businesses.", url: "hppmanagerbysandy.netlify.app" },
    { t: "Motorcycle Rental Tracker", tag: "SaaS", d: "Rental management dashboard with bookings & status.", url: "motorcyclerentaltracker.netlify.app" },
    { t: "IoT Cat Tracker", tag: "IoT · Real-time", d: "GPS tracking with ESP32, MQTT and Node-RED.", url: "" },
    { t: "Internal Backend Systems", tag: "Backend · API", d: "PHP/Symfony + MySQL APIs deployed on AWS.", url: "" },
  ];

  const cw = 82;
  const ch = 52;
  const gx = 22;
  const gy = 58;
  projects.forEach((p, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x = gx + col * (cw + 6);
    const y = gy + row * (ch + 6);
    setFill(doc, [255, 255, 255]);
    doc.roundedRect(x, y, cw, ch, 4, 4, "F");
    setFill(doc, MAROON);
    doc.roundedRect(x, y, 18, 18, 3, 3, "F");
    setText(doc, [255, 255, 255]);
    doc.setFont("times", "bold");
    doc.setFontSize(11);
    doc.text(String(i + 1).padStart(2, "0"), x + 4, y + 12);
    setText(doc, MAROON);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text(p.tag.toUpperCase(), x + 22, y + 8, { charSpace: 0.6 });
    setText(doc, TEXT);
    doc.setFont("times", "bold");
    doc.setFontSize(12);
    doc.text(p.t, x + 22, y + 16);
    setText(doc, MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    const lines = doc.splitTextToSize(p.d, cw - 8) as string[];
    doc.text(lines, x + 4, y + 28);
    if (p.url) {
      setText(doc, MAROON);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.textWithLink(p.url, x + 4, y + ch - 5, { url: "https://" + p.url });
    }
  });
}

function slideEducation(doc: Doc) {
  pageBackground(doc, "soft");
  sectionEyebrow(doc, "Education & Certification", 22, 26);
  sectionTitle(doc, "Foundations & credentials.", 22, 44);

  // Education card
  setFill(doc, [255, 255, 255]);
  doc.roundedRect(22, 60, 125, 95, 5, 5, "F");
  setFill(doc, MAROON);
  doc.circle(36, 76, 6, "F");
  setText(doc, [255, 255, 255]);
  doc.setFont("times", "bold");
  doc.setFontSize(13);
  doc.text("U", 33, 80);
  setText(doc, TEXT);
  doc.setFont("times", "bold");
  doc.setFontSize(15);
  doc.text("Universitas Amikom Yogyakarta", 48, 78);
  setText(doc, MUTED);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(10);
  doc.text("Bachelor of Computer Engineering · 2021 — 2026", 48, 86);
  bodyText(
    doc,
    "IoT research with faculty, MQTT-based sensor integration, scientific journal contribution, and teaching assistant for programming and embedded systems courses.",
    28,
    102,
    113,
    10
  );

  // Cert card
  setFill(doc, MAROON);
  doc.roundedRect(152, 60, 123, 95, 5, 5, "F");
  setText(doc, [255, 230, 230]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("CISCO NETWORKING ACADEMY  ·  DEC 2022", 158, 72, { charSpace: 0.8 });
  setText(doc, [255, 255, 255]);
  doc.setFont("times", "bold");
  doc.setFontSize(18);
  doc.text("Cisco Certifications", 158, 88);
  const certs = ["CCNA: Introduction to Networks", "IT Essentials"];
  setText(doc, [255, 245, 245]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  certs.forEach((c, i) => {
    setFill(doc, [255, 255, 255]);
    doc.circle(162, 105 + i * 12 - 1.5, 1.4, "F");
    doc.text(c, 168, 105 + i * 12);
  });
  setText(doc, [255, 220, 220]);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.text("Verified networking & IT fundamentals.", 158, 145);

  // Highlights row
  const hi = [
    ["Bahasa Indonesia", "Native / Fluent"],
    ["English", "Intermediate · Working"],
    ["Yogyakarta, ID", "Open to relocate / remote"],
  ];
  const hy = 168;
  hi.forEach((h, i) => {
    const x = 22 + i * 86;
    setFill(doc, [255, 255, 255]);
    doc.roundedRect(x, hy, 80, 22, 3, 3, "F");
    setText(doc, MAROON);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(h[0], x + 5, hy + 10);
    setText(doc, MUTED);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(h[1], x + 5, hy + 17);
  });
}

function slideContact(doc: Doc) {
  pageBackground(doc, "dark");
  drawBatikMotif(doc, 40, 50, 30, [255, 220, 220], 0.15);
  drawBatikMotif(doc, W - 40, H - 50, 28, [255, 220, 220], 0.12);

  setText(doc, [240, 210, 210]);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("LET'S CONNECT", 22, 40, { charSpace: 1.5 });

  setText(doc, [255, 255, 255]);
  doc.setFont("times", "bold");
  doc.setFontSize(38);
  doc.text("Have a project or", 22, 70);
  doc.text("role in mind?", 22, 86);

  setText(doc, [240, 210, 210]);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  bodyText(
    doc,
    "Open to opportunities in retail leadership, customer experience, IT support, web and IoT roles. I respond promptly — let's talk.",
    22,
    100,
    160,
    11.5,
    [240, 210, 210]
  );

  // Contact list
  const items = [
    ["Email", "primaprimus86@gmail.com", "mailto:primaprimus86@gmail.com"],
    ["Phone / WA", "+62 821 3939 6599", "tel:+6282139396599"],
    ["LinkedIn", "linkedin.com/in/primasandy86", "https://www.linkedin.com/in/primasandy86"],
    ["GitHub", "github.com/primasandy", "https://github.com/primasandy"],
    ["Instagram", "@z1nxbaby__", "https://www.instagram.com/z1nxbaby__/"],
    ["Location", "Yogyakarta, Indonesia", ""],
  ];
  const bx = 165;
  let by = 60;
  items.forEach(([label, value, href]) => {
    setFill(doc, [255, 255, 255, 0.08] as any);
    doc.setFillColor(255, 255, 255);
    doc.saveGraphicsState();
    // @ts-ignore
    doc.setGState(new (doc as any).GState({ opacity: 0.1 }));
    doc.roundedRect(bx, by, 110, 16, 3, 3, "F");
    doc.restoreGraphicsState();
    setText(doc, [240, 210, 210]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(7.5);
    doc.text(label.toUpperCase(), bx + 5, by + 6, { charSpace: 0.8 });
    setText(doc, [255, 255, 255]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    if (href) doc.textWithLink(value, bx + 5, by + 12.5, { url: href });
    else doc.text(value, bx + 5, by + 12.5);
    by += 20;
  });

  setText(doc, [220, 195, 195]);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(9);
  doc.text(`© ${new Date().getFullYear()} Prima Primudya Sandy  ·  Crafted with care.`, 22, H - 18);
}

export async function exportPortfolioPdf() {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const portrait = await loadImageDataUrl("/prima-portrait.png");

  const slides: Array<(d: Doc) => void> = [
    (d) => slideCover(d, portrait),
    slideAbout,
    slideExperience,
    slideSkills,
    slideProjects,
    slideEducation,
    slideContact,
  ];

  slides.forEach((render, i) => {
    if (i > 0) doc.addPage("a4", "landscape");
    render(doc);
    const dark = i === 0 || i === slides.length - 1;
    pageFooter(doc, i + 1, slides.length, dark);
  });

  doc.save("Prima-Primudya-Sandy-Portfolio.pdf");
}
