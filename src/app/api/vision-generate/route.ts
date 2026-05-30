import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    try {
      const { generateImage } = await import('z-ai-web-dev-sdk');
      const result = await generateImage({ prompt });

      // The SDK may return base64 or URL
      const imageUrl = result.url || result.base64 || result.data || String(result);
      return NextResponse.json({ imageUrl });
    } catch {
      // Fallback to Unsplash with keyword
      const keywords = prompt
        .replace(/[^a-zA-Z0-9\s]/g, '')
        .split(' ')
        .filter((w: string) => w.length > 3)
        .slice(0, 3)
        .join(',');
      const fallbackUrl = `https://source.unsplash.com/600x400/?${encodeURIComponent(keywords)}`;
      return NextResponse.json({ imageUrl: fallbackUrl });
    }
  } catch {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
