// Words that show what a document is about. Names are translation keys (ai.topic.*).
const TOPICS = {
  roads: /\b(roads?|highways?|bridges?|traffic|transport|accidents?)\b|रस्त|महामार्ग|वाहतूक|अपघात/gi,
  water: /\b(water|sanitation|toilets?|drainage|tap)\b|पाणी|जलजीवन|जलयुक्त|स्वच्छता|नळ/gi,
  health: /\b(health|hospitals?|nutrition|malnutrition|vaccin\w*|medical)\b|आरोग्य|रुग्णालय|पोषण|लसीकरण/gi,
  education: /\b(schools?|education|students?|teachers?)\b|शाळा|शिक्षण|विद्यार्थी/gi,
  disaster: /\b(disaster|floods?|cyclones?|monsoon|relief)\b|आपत्ती|पूर परिस्थिती|चक्रीवादळ|मान्सून/gi,
  agriculture: /\b(agricultur\w*|crops?|farmers?|irrigation)\b|कृषी|शेतकरी|पीक|सिंचन/gi,
  land: /\b(land|acquisition|encroachments?|revenue)\b|जमीन|भूसंपादन|अतिक्रमण|महसूल/gi,
  women: /\b(women|child\w*|anganwadi\w*)\b|महिला|बालक|अंगणवाडी/gi,
  tribal: /\b(tribal|adivasi|forest rights)\b|आदिवासी|वनहक्क/gi,
  law: /\b(police|law and order|safety|atrocit\w*|crimes?)\b|पोलीस|कायदा|सुरक्षा|गुन्ह/gi,
  finance: /\b(funds?|budget|grants?|expenditure|tenders?)\b|निधी|अंदाजपत्रक|अनुदान|खर्च|निविदा/gi,
};

export function findTopics(text) {
  const found = Object.entries(TOPICS).map(([key, words]) => [key, text.match(words)?.length ?? 0]).filter(([, count]) => count);
  return found.length ? found.sort((a, b) => b[1] - a[1]).slice(0, 3).map(([key]) => key) : ['general'];
}
