import { findTopics } from './topics';

// Makes a short summary on this device, using only the document's own words.
const NUMBERED = /^\s*(?:(?:subject|item|resolution|विषय|ठराव)\s*(?:no\.?|number|क्र\.?|क्रमांक)?\s*)?[(]?[\d०-९]{1,2}\s*[.):।-]\s*(?=\S)(?![\d०-९])/i;
const AMOUNT = /(?:\bRs\.?|₹|रु\.?|रुपये)\s?[\d०-९][\d०-९,]*(?:\.[\d०-९]+)?(?:\s?(?:crore|lakh|कोटी|लाख))?/gi;
const DATE = /(?<![\d०-९])[\d०-९]{1,2}(?:[/.-][\d०-९]{1,2}[/.-]|\s(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?,?\s|\s(?:जानेवारी|फेब्रुवारी|मार्च|एप्रिल|मे|जून|जुलै|ऑगस्ट|सप्टेंबर|ऑक्टोबर|नोव्हेंबर|डिसेंबर),?\s)[\d०-९]{4}/g;
const WEIGHTY = /\b(propos|approv|sanction|recommend|resolv|review|decid|submit|pending)|प्रस्ताव|मंजूर|मान्यता|शिफारस|आढावा|निर्णय|सादर|प्रलंबित/i;
const MOST = 8;

const tidy = (line) => line.replace(/\s+/g, ' ').trim();
const SENTENCE_END = /(?<=[.?!।])\s+/;
const protect = (text) => text.replace(/\b(Rs|No|Dr|Mr|Mrs|Shri|Smt)\.\s/g, '$1 ').replace(/(रु|क्र|डॉ)\.\s/g, '$1 ');
const words = (text) => text.split(' ');

// Keeps whole sentences up to the limit. A single longer sentence is cut.
function shorten(point, most = 28) {
  const [first, ...rest] = protect(point).split(SENTENCE_END);
  if (words(first).length > most) return `${words(first).slice(0, most).join(' ')}...`;
  return rest.reduce((kept, next) => (kept.done || words(`${kept.text} ${next}`).length > most ? { ...kept, done: true } : { text: `${kept.text} ${next}` }), { text: first }).text;
}
const unique = (list, most) => [...new Set((list ?? []).map(tidy))].slice(0, most);

// Numbered subjects of an agenda. A subject may run over several printed lines and ends at an empty line.
function numberedSubjects(lines) {
  const subjects = [];
  let open = false;
  for (const line of lines) {
    if (NUMBERED.test(line)) { subjects.push(line.replace(NUMBERED, '')); open = true; }
    else if (!line.trim()) open = false;
    else if (open) subjects[subjects.length - 1] += ` ${line}`;
  }
  return subjects.map(tidy).filter((s) => s.length > 3);
}

// For running text: the opening sentence and the ones that carry a proposal, a decision or a figure.
function mainSentences(text) {
  const all = protect(tidy(text)).split(SENTENCE_END).filter((s) => s.length > 20);
  const score = (s, i) => (i === 0 ? 1.5 : 0) + (WEIGHTY.test(s) ? 2 : 0) + (/[\d०-९]/.test(s) ? 1 : 0);
  const best = all.map((s, i) => ({ s, i, v: score(s, i) })).sort((a, b) => b.v - a.v || a.i - b.i).slice(0, 5);
  return best.sort((a, b) => a.i - b.i).map(({ s }) => s);
}

export function summarise({ text, pages, read }) {
  const subjects = numberedSubjects(text.split('\n'));
  const isList = subjects.length > 1;
  const points = isList ? subjects : mainSentences(text);
  return {
    points: unique(points.map((p) => shorten(p)), MOST),
    subjects: isList ? subjects.length : 0,
    more: Math.max(0, points.length - MOST),
    topics: findTopics(text), amounts: unique(text.match(AMOUNT), 6), dates: unique(text.match(DATE), 4), pages, read,
  };
}
