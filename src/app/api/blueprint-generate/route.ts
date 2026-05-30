import { NextRequest, NextResponse } from 'next/server';

const BLUEPRINT_SYSTEM_PROMPT = `Kamu adalah AI yang merancang blueprint manifestasi personal. Berdasarkan informasi user, buatkan JSON dengan format:
{
  "goalSmart": "SMART goal yang spesifik, measurable, achievable, relevant, time-bound dalam Bahasa Indonesia",
  "affirmation": "Afirmasi personal yang powerful dalam Bahasa Indonesia diawali dan diakhiri tanda kutip",
  "beliefReframed": "Reframing dari limiting belief user menjadi keyakinan positif yang empowering dalam Bahasa Indonesia",
  "rituals": ["Ritual harian 1", "Ritual harian 2", "Ritual harian 3"]
}

Pastikan:
- Goal SMART sangat spesifik dan terukur untuk 3 bulan
- Afirmasi menggunakan present tense seolah-olah sudah terwujud
- Reframed belief mengubah ketakutan menjadi kekuatan
- Ritual bersifat actionable dan bisa dilakukan 5-15 menit per hari
- Semua dalam Bahasa Indonesia
- Hanya kembalikan JSON murni tanpa markdown code block`;

export async function POST(req: NextRequest) {
  try {
    const { name, goal, why, fear } = await req.json();

    if (!goal || !why || !fear) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    try {
      const { chat } = await import('z-ai-web-dev-sdk');
      const result = await chat({
        messages: [
          { role: 'system', content: BLUEPRINT_SYSTEM_PROMPT },
          {
            role: 'user',
            content: `Nama: ${name}\nGoal: ${goal}\nMengapa penting: ${why}\nKetakutan/Limiting belief: ${fear}`,
          },
        ],
      });

      const text = result.content || result.text || String(result);
      // Try to parse JSON from the response
      try {
        const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const parsed = JSON.parse(cleaned);
        return NextResponse.json(parsed);
      } catch {
        // If parsing fails, return as affirmation
        return NextResponse.json({
          goalSmart: goal,
          affirmation: `"Aku adalah kekuatan yang mampu mewujudkan ${goal.toLowerCase()}"`,
          beliefReframed: 'Aku memiliki kekuatan dalam diriku dan alam semesta selalu mendukung langkahku.',
          rituals: [
            'Melakukan meditasi visualisasi 3 menit di pagi hari diiringi audio 432Hz.',
            'Mencatat 3 hal bermakna yang disyukuri pada siang hari.',
            'Menulis 1 baris skenario masa depan seolah-olah impian telah tercapai.',
          ],
        });
      }
    } catch {
      // Fallback: generate blueprint without AI
      const { generateBlueprint } = await import('@/lib/blueprint-simulator');
      const bp = generateBlueprint(name || 'Manifestor', goal, why, fear);
      return NextResponse.json({
        goalSmart: bp.goal,
        affirmation: bp.affirmation,
        beliefReframed: bp.reframed,
        rituals: bp.rituals,
      });
    }
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
