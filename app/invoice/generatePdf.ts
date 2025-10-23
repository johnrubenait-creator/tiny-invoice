import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

export async function generatePdf(data: any) {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([600, 800]);
  const { height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  let y = height - 60;

  if (data.businessInfo) {
    const b = data.businessInfo;
    if (b.logo) y -= 50;
    if (b.name) page.drawText(b.name, { x: 50, y, size: 18, font, color: rgb(0, 0, 0.8) });
    y -= 20;
    if (b.address) page.drawText(b.address, { x: 50, y, size: 12, font });
    y -= 15;
    if (b.email) page.drawText(b.email, { x: 50, y, size: 12, font });
    y -= 15;
    if (b.phone) page.drawText(b.phone, { x: 50, y, size: 12, font });
    y -= 30;
  }

  page.drawText("INVOICE", { x: 50, y, size: 24, font, color: rgb(0, 0, 0.6) });
  y -= 40;
  page.drawText(`Client: ${data.client}`, { x: 50, y, size: 12, font });
  y -= 20;
  page.drawText(`Project: ${data.project}`, { x: 50, y, size: 12, font });
  y -= 20;
  page.drawText(`Amount: $${data.amount}`, { x: 50, y, size: 12, font });
  y -= 20;
  page.drawText(`Due Date: ${data.dueDate}`, { x: 50, y, size: 12, font });
  page.drawText(`Thank you for your business!`, { x: 50, y: 100, size: 12, font });

  const pdfBytes = await pdfDoc.save();
  return new Blob([pdfBytes.slice()], { type: "application/pdf" });
}
