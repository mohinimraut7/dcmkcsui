import coreUrl from 'tesseract.js-core/tesseract-core-lstm.wasm.js?url';
import workerUrl from 'tesseract.js/dist/worker.min.js?url';

const toLine = ({ text, bbox }) => ({ text: text.trim(), left: bbox.x0, right: bbox.x1 });

// Reads printed Marathi and English from page pictures. Everything runs in the browser.
export async function readImages(count, draw) {
  const { createWorker } = await import('tesseract.js');
  const worker = await createWorker(['mar', 'eng'], 1, {
    langPath: `${window.location.origin}/tessdata`, workerPath: workerUrl, corePath: coreUrl, workerBlobURL: false, cacheMethod: 'none',
  });
  try {
    const pages = [];
    for (let n = 1; n <= count; n += 1) {
      const { data } = await worker.recognize(await draw(n), {}, { blocks: true });
      pages.push((data.blocks ?? []).flatMap((b) => b.paragraphs.flatMap((p) => p.lines.map(toLine))));
    }
    return pages;
  } finally {
    await worker.terminate();
  }
}
