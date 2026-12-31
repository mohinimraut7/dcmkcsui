import { readPdfText } from './pdfText';
import { summarise } from './summarise';

const cache = new Map();

async function make(blob, remote) {
  const answer = await remote?.().catch(() => null);
  if (answer?.en) return { engine: 'llm', text: answer };
  const document = await readPdfText(blob);
  return document.text.trim() ? { engine: 'local', ...summarise(document) } : { empty: true };
}

// Each document is summarised once and kept until the page is reloaded.
export async function summarisePdf(key, blob, remote) {
  if (!cache.has(key)) cache.set(key, await make(blob, remote));
  return cache.get(key);
}
