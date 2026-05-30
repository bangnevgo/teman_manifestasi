const mockReplies: string[] = [
  `Wah, terima kasih sudah berbagi! 💫 Ingat, keraguan itu wajar dan justru menandakan kamu sedang bertumbuh. Coba tarik napas dalam dan bayangkan goal-mu sudah terwujud — rasakan emosinya! Semesta selalu mendukung langkahmu. ✨`,

  `Aku mengerti perasaanmu. Tahukah kamu bahwa otak kita memiliki *sistem retikular aktif* yang menyaring informasi sesuai fokus kita? Ketika kamu fokus pada tujuanmu, semesta mulai "mengatur" ulang kebetulan di sekitarmu. Teruslah visualisasikan! 🌌`,

  `Kamu luar biasa sudah menyadari ini! 🙌 Sekarang, coba ganti kalimat "aku tidak bisa" menjadi "aku sedang belajar bisa". Itu namanya *reframing kognitif* — teknik psikologi yang terbukti mengubah cara otak memproses rintangan. Kamu sudah di jalur yang benar! ✨`,

  `Dengarkan intuisimu — itu adalah getaran tertinggimu berbicara. 🌟 Di psikologi, ini disebut *cognitive ease*: ketika pikiranmu selaras dengan keinginanmu, solusi terasa mengalir dengan sendirinya. Terus tulis jurnal future scriptingmu dan saksikan magisnya! 💫`,
];

let currentIndex = 0;

export function getMockReply(): string {
  const reply = mockReplies[currentIndex % mockReplies.length];
  currentIndex++;
  return reply;
}

export function resetMockIndex(): void {
  currentIndex = 0;
}
