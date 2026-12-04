"use client";

import { jsPDF } from "jspdf";
import { SITE } from "./site";
import { formatUsd, type QuotationDocumentData } from "./quote-pricing";

const MAGENTA: [number, number, number] = [236, 29, 126];
const PALE_BLUE: [number, number, number] = [207, 226, 243];
const HEADER_BG: [number, number, number] = [226, 228, 231];
const INK: [number, number, number] = [17, 17, 17];
const WHITE: [number, number, number] = [255, 255, 255];

async function loadLogoDataUrl(): Promise<string | null> {
  try {
    const res = await fetch("/logo.png");
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

function drawTableCell(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  h: number,
  text: string | string[],
  options: {
    fill?: [number, number, number];
    textColor?: [number, number, number];
    align?: "left" | "center" | "right";
    bold?: boolean;
    fontSize?: number;
    paddingX?: number;
  } = {},
) {
  const {
    fill,
    textColor = INK,
    align = "left",
    bold = false,
    fontSize = 9.5,
    paddingX = 3,
  } = options;

  if (fill) {
    doc.setFillColor(...fill);
    doc.rect(x, y, w, h, "FD");
  } else {
    doc.rect(x, y, w, h, "S");
  }

  doc.setFont("helvetica", bold ? "bold" : "normal");
  doc.setFontSize(fontSize);
  doc.setTextColor(...textColor);

  const lines = Array.isArray(text) ? text : [text];
  const lineHeight = fontSize * 0.42;
  const totalTextHeight = lines.length * lineHeight;
  let textY = y + (h - totalTextHeight) / 2 + lineHeight * 0.78;

  for (const line of lines) {
    let textX = x + paddingX;
    if (align === "center") textX = x + w / 2;
    if (align === "right") textX = x + w - paddingX;
    doc.text(line, textX, textY, { align });
    textY += lineHeight;
  }
}

export async function createQuotationPdf(data: QuotationDocumentData): Promise<jsPDF> {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const margin = 16;
  const contentWidth = pageWidth - margin * 2; // 178mm

  // Top banner matching the attached Print Circuit Quotation template
  const bannerHeight = 38;
  doc.setFillColor(...HEADER_BG);
  doc.rect(0, 0, pageWidth, bannerHeight, "F");
  doc.setDrawColor(60, 60, 60);
  doc.setLineWidth(0.5);
  doc.line(0, bannerHeight, pageWidth, bannerHeight);

  const logoDataUrl = await loadLogoDataUrl();
  if (logoDataUrl) {
    doc.addImage(logoDataUrl, "PNG", margin + 2, 7, 22, 22);
  }

  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("Print Circuit Quotation", pageWidth / 2 + 8, 17, { align: "center" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("61 Mendel Avondale, Harare", pageWidth / 2 + 8, 25.5, { align: "center" });
  doc.text(
    `${SITE.email} | ${SITE.phones.join(" | ")}`,
    pageWidth / 2 + 8,
    31,
    { align: "center" },
  );

  // Client & Quote metadata section
  let y = bannerHeight + 12;
  doc.setFontSize(10.5);
  doc.setTextColor(...INK);

  const leftX = margin;
  const rightX = 104;

  const drawMetaPair = (label: string, value: string, x: number, rowY: number) => {
    doc.setFont("helvetica", "bold");
    doc.text(label, x, rowY);
    const labelWidth = doc.getTextWidth(label + " ");
    doc.setFont("helvetica", "normal");
    doc.text(value, x + labelWidth, rowY);
  };

  drawMetaPair(
    "Client Name:",
    data.client.company ? `${data.client.name} (${data.client.company})` : data.client.name,
    leftX,
    y,
  );
  drawMetaPair("Prepared By:", data.preparedBy, rightX, y);
  y += 7.5;

  drawMetaPair("Client Phone:", data.client.phone, leftX, y);
  drawMetaPair("Date Prepared:", data.datePrepared, rightX, y);
  y += 7.5;

  drawMetaPair("Quote Number:", data.quoteNumber, leftX, y);
  drawMetaPair("Delivery:", data.delivery.label, rightX, y);
  y += 7.5;

  if (data.client.email) {
    drawMetaPair("Client Email:", data.client.email, leftX, y);
    y += 9;
  } else {
    y += 4;
  }

  // Pricing table
  const colWidths = [74, 24, 28, 22, 30]; // sums to 178mm
  const colX = colWidths.reduce<number[]>((acc, width, idx) => {
    acc.push(idx === 0 ? margin : acc[idx - 1] + colWidths[idx - 1]);
    return acc;
  }, []);

  doc.setDrawColor(0, 0, 0);
  doc.setLineWidth(0.35);

  // Magenta Pricing Title Bar
  drawTableCell(doc, margin, y, contentWidth, 10.5, "Pricing", {
    fill: MAGENTA,
    textColor: WHITE,
    align: "center",
    bold: true,
    fontSize: 13,
  });
  y += 10.5;

  const headers = ["Product Description", "Quantity", "Unit Price", "Unit", "Total"];
  const drawColumnHeaders = (rowY: number) => {
    headers.forEach((header, idx) => {
      drawTableCell(doc, colX[idx], rowY, colWidths[idx], 8.5, header, {
        fill: PALE_BLUE,
        textColor: INK,
        align: "center",
        bold: true,
        fontSize: 9.5,
      });
    });
  };

  drawColumnHeaders(y);
  y += 8.5;

  const minRowHeight = 8.5;
  for (const item of data.lines) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    const wrappedDesc = doc.splitTextToSize(item.description, colWidths[0] - 5) as string[];
    const rowH = Math.max(minRowHeight, wrappedDesc.length * 4.5 + 3.5);

    if (y + rowH > pageHeight - 60) {
      doc.addPage();
      y = 20;
      drawColumnHeaders(y);
      y += 8.5;
    }

    drawTableCell(doc, colX[0], y, colWidths[0], rowH, wrappedDesc, {
      align: "left",
      fontSize: 9.5,
    });
    drawTableCell(doc, colX[1], y, colWidths[1], rowH, String(item.qty), {
      align: "center",
      fontSize: 9.5,
    });
    drawTableCell(doc, colX[2], y, colWidths[2], rowH, item.displayUnitPrice, {
      align: "center",
      fontSize: 9.5,
    });
    drawTableCell(doc, colX[3], y, colWidths[3], rowH, item.unit, {
      align: "center",
      fontSize: 9.5,
    });
    drawTableCell(doc, colX[4], y, colWidths[4], rowH, item.displayLineTotal, {
      align: "center",
      fontSize: 9.5,
    });
    y += rowH;
  }

  // Ensure space for summary + Terms & Conditions
  if (y + 88 > pageHeight - 16) {
    doc.addPage();
    y = 20;
  }

  const labelSpanWidth = colWidths[0] + colWidths[1] + colWidths[2] + colWidths[3];
  const totalColX = colX[4];
  const totalColW = colWidths[4];

  // Sub Total row (Pale Blue)
  drawTableCell(doc, margin, y, labelSpanWidth, 9, "Sub Total", {
    fill: PALE_BLUE,
    bold: true,
    fontSize: 10,
  });
  drawTableCell(doc, totalColX, y, totalColW, 9, formatUsd(data.subtotal), {
    fill: PALE_BLUE,
    align: "center",
    bold: false,
    fontSize: 10,
  });
  y += 9;

  // Sales Tax (15% VAT)
  drawTableCell(doc, margin, y, labelSpanWidth, 8.5, "Sales Tax (15% VAT)", {
    bold: true,
    fontSize: 9.5,
  });
  drawTableCell(doc, totalColX, y, totalColW, 8.5, formatUsd(data.salesTax), {
    align: "center",
    fontSize: 9.5,
  });
  y += 8.5;

  // Discount
  drawTableCell(doc, margin, y, labelSpanWidth, 8.5, "Discount", {
    bold: true,
    fontSize: 9.5,
  });
  drawTableCell(doc, totalColX, y, totalColW, 8.5, formatUsd(data.discount), {
    align: "center",
    fontSize: 9.5,
  });
  y += 8.5;

  // Grand Total row (Magenta)
  drawTableCell(doc, margin, y, labelSpanWidth, 10, "Grand Total", {
    fill: MAGENTA,
    textColor: WHITE,
    bold: true,
    fontSize: 10.5,
  });
  drawTableCell(doc, totalColX, y, totalColW, 10, formatUsd(data.grandTotal), {
    fill: MAGENTA,
    textColor: WHITE,
    align: "center",
    bold: true,
    fontSize: 10.5,
  });
  y += 18;

  // Terms & Conditions
  doc.setTextColor(...INK);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Terms & Conditions", pageWidth / 2, y, { align: "center" });
  y += 4;
  doc.setDrawColor(110, 110, 110);
  doc.setLineWidth(0.35);
  doc.line(margin, y, pageWidth - margin, y);
  y += 8;

  const terms = [
    "A 60% partial payment is required upon the delivery of the billing statement.",
    "This quote is valid for 30 days from the date of acceptance.",
    ...(data.hasEstimatedPrices || data.hasUnpricedItems
      ? [
          "Items listed with starting prices or 'On request' are confirmed once final print artwork, dimensions, and finishing specs are reviewed.",
        ]
      : []),
    ...(data.client.notes?.trim()
      ? [`Customer notes: ${data.client.notes.trim()}`]
      : []),
  ];

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  for (const term of terms) {
    const wrapped = doc.splitTextToSize(term, contentWidth - 10) as string[];
    doc.text("•", margin + 4, y);
    doc.text(wrapped, margin + 10, y);
    y += wrapped.length * 5 + 1.5;
  }

  // Footer URL centered at bottom matching template
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(...INK);
  doc.text("www.printcircuit.co.zw", pageWidth / 2, pageHeight - 12, {
    align: "center",
  });

  return doc;
}

export async function downloadQuotationPdf(data: QuotationDocumentData): Promise<void> {
  const doc = await createQuotationPdf(data);
  doc.save(`Print-Circuit-Quotation-${data.quoteNumber}.pdf`);
}
