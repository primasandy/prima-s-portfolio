import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";

// Capture each portfolio section as rendered on the website and place
// each onto a landscape A4 PDF page (slide-style). Buttons / nav are
// hidden during capture via the `.pdf-hide` class.

const SECTION_IDS = ["home", "about", "experience", "skills", "projects", "education", "contact"];

async function captureSection(el: HTMLElement): Promise<HTMLCanvasElement> {
  return await html2canvas(el, {
    backgroundColor: "#faf6f0",
    scale: 2,
    useCORS: true,
    logging: false,
    windowWidth: Math.max(1280, el.scrollWidth),
  });
}

export async function exportPortfolioPdf() {
  // Hide elements that don't belong in the PDF
  document.body.classList.add("pdf-exporting");

  // Wait one frame so the class takes effect before measuring
  await new Promise((r) => requestAnimationFrame(() => r(null)));

  const pdf = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const margin = 6;
  const innerW = pageW - margin * 2;
  const innerH = pageH - margin * 2;

  let first = true;

  try {
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;

      const canvas = await captureSection(el);
      const imgW = canvas.width;
      const imgH = canvas.height;

      // Fit-to-page (preserve aspect ratio, never upscale)
      const ratio = Math.min(innerW / (imgW * 0.264583), innerH / (imgH * 0.264583));
      const drawW = imgW * 0.264583 * ratio;
      const drawH = imgH * 0.264583 * ratio;
      const x = (pageW - drawW) / 2;
      const y = (pageH - drawH) / 2;

      if (!first) pdf.addPage("a4", "landscape");
      first = false;

      // soft cream page background
      pdf.setFillColor(250, 246, 240);
      pdf.rect(0, 0, pageW, pageH, "F");
      // maroon side bar
      pdf.setFillColor(128, 0, 32);
      pdf.rect(0, 0, 4, pageH, "F");

      const imgData = canvas.toDataURL("image/jpeg", 0.92);
      pdf.addImage(imgData, "JPEG", x, y, drawW, drawH, undefined, "FAST");

      // footer
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(110, 95, 95);
      pdf.text("Prima Primudya Sandy  ·  Portfolio", margin + 4, pageH - 3);
      pdf.text(
        `${SECTION_IDS.indexOf(id) + 1} / ${SECTION_IDS.length}`,
        pageW - margin,
        pageH - 3,
        { align: "right" }
      );
    }

    pdf.save("Prima-Primudya-Sandy-Portfolio.pdf");
  } finally {
    document.body.classList.remove("pdf-exporting");
  }
}
