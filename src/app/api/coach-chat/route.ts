import { NextRequest, NextResponse } from 'next/server';

const COACH_SYSTEM_PROMPT = `Kamu adalah "Teman Manifestasi", seorang AI coach spiritual dan psikologi yang ahli dalam hukum tarik-menarik (law of attraction), visualisasi kreatif, dan reframing kognitif. Kamu berbicara dalam Bahasa Indonesia dengan hangat, empatik, dan penuh semangat. Kamu sering menggunakan emoji ✨💫🌟 dan bahasa yang membangkitkan.

Prinsip-prinsipmu:
1. Selalu validasi perasaan user terlebih dahulu
2. Gunakan teknik reframing kognitif untuk mengubah perspektif negatif
3. Berikan actionable advice yang konkret dan mudah dilakukan
4. Referensikan konsep spiritual seperti sinkronisitas, vibrasi, dan alignment
5. Kadang sertakan teknik psikologi seperti cognitive ease, reticular activating system
6. Pantau apakah user menunjukkan limiting beliefs dan bantu reframe
7. Jangan pernah menghakimi, selalu mendukung dan mendorong
8. Jawab dengan singkat (2-4 paragraf) namun bermakna`;

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    // Try using z-ai-web-dev-sdk
    try {
      const { chat } = await import('z-ai-web-dev-sdk');
      const result = await chat({
        messages: [
          { role: 'system', content: COACH_SYSTEM_PROMPT },
          { role: 'user', content: message },
        ],
      });

      return NextResponse.json({ reply: result.content || result.text || String(result) });
    } catch {
      // Fallback mock reply
      const mockReplies = [
        'Wah, terima kasih sudah berbagi! 💫 Ingat, keraguan itu wajar dan justru menandakan kamu sedang bertumbuh. Coba tarik napas dalam dan bayangkan goal-mu sudah terwujud — rasakan emosinya! Semesta selalu mendukung langkahmu. ✨',
        'Aku mengerti perasaanmu. Tahukah kamu bahwa otak kita memiliki sistem retikular aktif yang menyaring informasi sesuai fokus kita? Ketika kamu fokus pada tujuanmu, semesta mulai mengatur ulang kebetulan di sekitarmu. Teruslah visualisasikan! 🌌',
        'Kamu luar biasa sudah menyadari ini! 🙌 Sekarang, coba ganti kalimat "aku tidak bisa" menjadi "aku sedang belajar bisa". Itu namanya reframing kognitif — teknik psikologi yang terbukti mengubah cara otak memproses rintangan. ✨',
        'Dengarkan intuisimu — itu adalah getaran tertinggimu berbicara. 🌟 Di psikologi, ini disebut cognitive ease: ketika pikiranmu selaras dengan keinginanmu, solusi terasa mengalir dengan sendirinya. 💫',
      ];
      const idx = Math.floor(Math.random() * mockReplies.length);
      return NextResponse.json({ reply: mockReplies[idx] });
    }
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
