import { NextRequest, NextResponse } from 'next/server';

const VALIDATE_SYSTEM_PROMPT = `Kamu adalah validator sinkronisitas spiritual. Berdasarkan tanda/kejadian yang dilaporkan user, berikan validasi yang membangkitkan semangat dalam Bahasa Indonesia (2-3 kalimat). Gunakan konsep spiritual seperti sinkronisitas, sistem retikular aktif, hukum tarik-menarik, dan alignment. Gunakan emoji ✨💫🌟. Jangan terlalu panjang.`;

export async function POST(req: NextRequest) {
  try {
    const { text, type } = await req.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 });
    }

    try {
      const { chat } = await import('z-ai-web-dev-sdk');
      const result = await chat({
        messages: [
          { role: 'system', content: VALIDATE_SYSTEM_PROMPT },
          {
            role: 'user',
            content: `Tipe tanda: ${type}\nKejadian: ${text}`,
          },
        ],
      });

      return NextResponse.json({ validation: result.content || result.text || String(result) });
    } catch {
      // Fallback mock validations
      const validations: Record<string, string> = {
        'Angel Number':
          'Angka kembar adalah pesan langsung dari semesta! ✨ Sistem retikular aktif di otakmu sedang menyelaraskan frekuensimu dengan getaran kemudahan. Perhatikan lebih banyak tanda di sekitarmu! 💫',
        'Happy Coincidence':
          'Kebetulan ini bukan kebetulan — ini sinkronisitas! 🌟 Alam semesta sedang mengkonfirmasi bahwa kamu berada di jalur yang benar. Teruslah menjaga vibrasi positifmu! ✨',
        'Intuitive Hit':
          'Firasatmu adalah sinyal dari higher self-mu! 💫 Otak bawah sadarmu sudah memproses informasi yang belum sampai ke kesadaranmu. Percayai intuisimu dan ikuti arahnya! 🌟',
        'Dream Sync':
          'Mimpi adalah jembatan antara alam bawah sadar dan semesta! ✨ Sinkronisitas mimpi menandakan jiwamu sedang aktif berkomunikasi dengan medan kuantum. Catat mimpimu dan amati polanya! 💫',
      };
      const validation = validations[type] || validations['Happy Coincidence'];
      return NextResponse.json({ validation });
    }
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
