'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Plus, X, Loader2 } from 'lucide-react';

const tagOptions = ['KARIR', 'KESEHATAN', 'CINTA', 'FINANSIAL', 'PETUALANGAN', 'KELUARGA'];

export default function VisionBoardView() {
  const { visionBoard, addVisionCard, removeVisionCard } = useAppStore();
  const [newText, setNewText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleCreate = async () => {
    if (!newText.trim()) return;
    setIsGenerating(true);

    try {
      const res = await fetch('/api/vision-generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: newText }),
      });
      const data = await res.json();

      // Determine tag from text
      const lower = newText.toLowerCase();
      let tag = 'KARIR';
      if (lower.includes('sehat') || lower.includes('badan') || lower.includes('fit')) tag = 'KESEHATAN';
      else if (lower.includes('cinta') || lower.includes('pasangan') || lower.includes('keluarga')) tag = 'CINTA';
      else if (lower.includes('uang') || lower.includes('finansial') || lower.includes('kaya')) tag = 'FINANSIAL';
      else if (lower.includes('jalan') || lower.includes('travel') || lower.includes('pantai')) tag = 'PETUALANGAN';

      addVisionCard({
        text: newText.trim(),
        img: data.imageUrl || `https://source.unsplash.com/600x400/?${encodeURIComponent(newText.split(' ').slice(0, 3).join(','))}`,
        tag,
      });
      setNewText('');
    } catch {
      // Fallback with Unsplash
      const keywords = newText.split(' ').filter((w) => w.length > 3).slice(0, 3).join(',');
      addVisionCard({
        text: newText.trim(),
        img: `https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80`,
        tag: 'KARIR',
      });
      setNewText('');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
          style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}
        >
          DIGITAL VISION BOARD
        </span>
        <h3
          className="text-2xl font-bold mb-2"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
        >
          Visualisasi Keinginan Terbesarmu 🌌
        </h3>
        <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
          Bayangkan keinginanmu dalam bentuk gambar estetik. Masukkan teks untuk memvisualisasikan impianmu menjadi kartu visual.
        </p>
      </div>

      {/* Creator Bar */}
      <div className="flex items-center gap-3 flex-wrap">
        <input
          type="text"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder="Contoh: Laptop di meja pantai Bali, secangkir kopi hangat, fajar..."
          className="flex-1 min-w-[200px] rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          style={{
            background: 'rgba(255,255,255,0.05)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
          }}
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleCreate()}
        />
        <button onClick={handleCreate} className="btn-gold text-sm" disabled={isGenerating || !newText.trim()}>
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Membuat...
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Buat Kartu Visual
            </>
          )}
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4" style={{ gridAutoFill: 'minmax(220px, 1fr)' }}>
        {visionBoard.map((card, index) => (
          <div
            key={index}
            className="vision-card-hover group relative rounded-2xl overflow-hidden aspect-[4/3] cursor-pointer transition-all duration-300 hover:scale-[1.02]"
          >
            {/* Background Image */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${card.img})` }}
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            {/* Tag Badge */}
            <span
              className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-bold"
              style={{ background: 'rgba(0,0,0,0.5)', color: 'var(--gold)', backdropFilter: 'blur(8px)' }}
            >
              {card.tag}
            </span>
            {/* Delete Button */}
            <button
              onClick={() => removeVisionCard(index)}
              className="vision-card-delete absolute top-3 right-3 p-1.5 rounded-lg transition-all duration-300"
              style={{ background: 'rgba(239,68,68,0.8)', color: '#fff' }}
            >
              <X className="w-3 h-3" />
            </button>
            {/* Text */}
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <p className="text-sm font-medium text-white leading-snug line-clamp-3">
                &ldquo;{card.text}&rdquo;
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
