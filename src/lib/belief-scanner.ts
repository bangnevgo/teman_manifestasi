export interface BeliefMatch {
  original: string;
  reframe: string;
  index: number;
}

const limitingKeywords: string[] = [
  'tidak bisa',
  'takut gagal',
  'sulit',
  'mustahil',
  'ragu',
  'khawatir',
  'tidak mungkin',
  'miskin',
  'bodoh',
  'lemah',
  'tidak layak',
  'gagal lagi',
  'selalu sial',
  'tidak berbakat',
];

const reframeMap: Record<string, string> = {
  'tidak bisa': 'bisa belajar dan mampu',
  'takut gagal': 'siap bertumbuh dari rintangan',
  sulit: 'menantang namun menyenangkan',
  mustahil: 'sangat mungkin terwujud',
  'tidak mungkin': 'sangat mungkin terwujud',
  ragu: 'yakin',
  khawatir: 'tenang',
  'tidak layak': 'sangat layak menerima berkah',
  miskin: 'berlimpah',
  bodoh: 'pintar',
  lemah: 'kuat',
  'gagal lagi': 'belajar lagi dan sukses',
  'selalu sial': 'selalu beruntung',
  'tidak berbakat': 'berbakat dan berkembang',
};

export function scanBeliefs(text: string): BeliefMatch[] {
  const matches: BeliefMatch[] = [];
  const lowerText = text.toLowerCase();

  for (const keyword of limitingKeywords) {
    let searchIndex = 0;
    while (true) {
      const idx = lowerText.indexOf(keyword, searchIndex);
      if (idx === -1) break;
      matches.push({
        original: text.substring(idx, idx + keyword.length),
        reframe: reframeMap[keyword] || 'positif dan selaras',
        index: idx,
      });
      searchIndex = idx + keyword.length;
    }
  }

  return matches;
}

export function reframeText(text: string, original: string, reframe: string): string {
  const idx = text.toLowerCase().indexOf(original.toLowerCase());
  if (idx === -1) return text;
  return text.substring(0, idx) + reframe + text.substring(idx + original.length);
}
