import { drawPageOn, openPdf } from './pdfjs';
import { readImages } from './ocr';

const OCR_PAGES = 10;

// A line that stops well before the right edge ends its paragraph, so an empty line is put after it.
export function joinLines(lines) {
  const shown = lines.filter((line) => line.text.trim());
  const left = Math.min(...shown.map((line) => line.left));
  const width = Math.max(...shown.map((line) => line.right)) - left;
  return shown.map((line) => ((line.right - left) / width < 0.8 ? `${line.text}\n` : line.text)).join('\n');
}

async function pageLines(page) {
  const { items } = await page.getTextContent();
  const lines = [];
  let line = null;
  for (const { str, width, transform, hasEOL } of items) {
    line ??= { text: '', left: transform[4], right: 0 };
    line.text += str;
    if (str.trim()) line.right = Math.max(line.right, transform[4] + width);
    if (hasEOL) { lines.push(line); line = null; }
  }
  return line ? [...lines, line] : lines;
}

// Marathi letters often come out broken from the text inside a PDF, old Marathi fonts give plain nonsense, and scans have no text.
const isReadable = (text) => !/[ऀ-ॿ]/.test(text) && /\b(the|of|and|to|for)\b/i.test(text);

export async function readPdfText(blob) {
  const pdf = await openPdf(blob);
  const pages = [];
  for (let n = 1; n <= pdf.numPages; n += 1) pages.push(joinLines(await pageLines(await pdf.getPage(n))));
  const text = pages.join('\n');
  if (isReadable(text)) return { text, pages: pdf.numPages, read: pdf.numPages };
  // In those cases the pages are read as pictures, still on this device.
  const read = Math.min(pdf.numPages, OCR_PAGES);
  const seen = await readImages(read, (n) => drawPageOn(pdf, n, 1700));
  return { text: seen.map(joinLines).join('\n'), pages: pdf.numPages, read };
}
