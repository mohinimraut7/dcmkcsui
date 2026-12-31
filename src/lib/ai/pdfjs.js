// pdf.js is loaded only when a document is first opened.
let library;
const load = () => {
  library ??= Promise.all([import('pdfjs-dist'), import('pdfjs-dist/build/pdf.worker.min.mjs?url')]).then(([pdfjs, worker]) => {
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    return pdfjs;
  });
  return library;
};

export const openPdf = async (blob) => (await load()).getDocument({ data: await blob.arrayBuffer() }).promise;

export async function drawPageOn(pdf, number, width) {
  const page = await pdf.getPage(number);
  const viewport = page.getViewport({ scale: width / page.getViewport({ scale: 1 }).width });
  const canvas = Object.assign(document.createElement('canvas'), { width: viewport.width, height: viewport.height, className: 'block h-auto w-full' });
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  return canvas;
}

async function drawPage(pdf, slot, width) {
  slot.replaceChildren(await drawPageOn(pdf, Number(slot.dataset.page), width * Math.min(window.devicePixelRatio || 1, 2)));
  slot.style.minHeight = '';
}

// Each page gets an empty slot first and is drawn when it scrolls near, so long files open quickly.
export function drawPdf(box, blob) {
  let stopped = false;
  let watcher;
  const run = async () => {
    const pdf = await openPdf(blob);
    if (stopped) return;
    const width = Math.min(box.clientWidth - 32, 860);
    const first = (await pdf.getPage(1)).getViewport({ scale: 1 });
    if (stopped) return;
    watcher = new IntersectionObserver((entries) => entries.filter((e) => e.isIntersecting).forEach(({ target }) => {
      watcher.unobserve(target);
      drawPage(pdf, target, width).catch((err) => console.error('Page could not be drawn:', err.message));
    }), { rootMargin: '900px 0px' });
    for (let n = 1; n <= pdf.numPages; n += 1) {
      const slot = Object.assign(document.createElement('div'), { className: 'mx-auto mb-5 bg-white shadow-card' });
      slot.dataset.page = String(n);
      slot.style.width = `${width}px`;
      slot.style.minHeight = `${(width * first.height) / first.width}px`;
      box.append(slot);
      watcher.observe(slot);
    }
  };
  return { ready: run(), stop: () => { stopped = true; watcher?.disconnect(); } };
}
