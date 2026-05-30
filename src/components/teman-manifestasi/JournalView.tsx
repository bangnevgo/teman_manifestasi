'use client';

import React, { useState, useMemo } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { scanBeliefs, reframeText } from '@/lib/belief-scanner';
import { journalPrompts } from '@/lib/constants';
import { Save, RotateCcw, Shield, Sparkles } from 'lucide-react';

export default function JournalView() {
  const { addJournal } = useAppStore();
  const [text, setText] = useState('');

  const beliefs = useMemo(() => scanBeliefs(text), [text]);
  const hasBeliefs = beliefs.length > 0;

  const handlePromptClick = (prompt: string) => {
    setText((prev) => (prev ? prev + ' ' : '') + prompt);
  };

  const handleSave = () => {
    if (!text.trim()) return;
    addJournal({
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      text: text.trim(),
      beliefsCount: beliefs.length,
    });
    setText('');
  };

  const handleReframe = (original: string, reframe: string) => {
    const newText = reframeText(text, original, reframe);
    setText(newText);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Writing Pad */}
      <div className="lg:col-span-2 space-y-4">
        <div>
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
            style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}
          >
            FUTURE SCRIPTING
          </span>
          <h3
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
          >
            Tulis Masa Depanmu ✍️
          </h3>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Tuliskan kehidupan masa depanmu menggunakan{' '}
            <strong style={{ color: 'var(--text-primary)' }}>Present Tense (kalimat sekarang)</strong>{' '}
            seolah-olah goal 3 bulanmu <em>sudah sepenuhnya terwujud sekarang</em>. Rasakan emosinya!
          </p>
        </div>

        {/* Prompt Chips */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Butuh Inspirasi? ✨
          </span>
          {journalPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handlePromptClick(prompt)}
              className="px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 hover:scale-105"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              {prompt.length > 30 ? prompt.substring(0, 30) + '...' : prompt}
            </button>
          ))}
        </div>

        {/* Textarea */}
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Tuliskan skenario masa depanmu di sini... (Contoh: 'Aku sangat bersyukur sekarang karena aku berhasil meluncurkan aplikasiku dan melihat ratusan download di hari pertama...')"
          rows={12}
          className="w-full rounded-xl p-4 text-sm leading-relaxed resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
          style={{
            background: 'rgba(255,255,255,0.03)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-color)',
            minHeight: '250px',
          }}
        />

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button onClick={handleSave} className="btn-gold text-sm" disabled={!text.trim()}>
            <Save className="w-4 h-4" />
            Simpan Lembar Jurnal
          </button>
          <button onClick={() => setText('')} className="btn-glass text-sm">
            <RotateCcw className="w-3.5 h-3.5" />
            Mulai Ulang
          </button>
        </div>
      </div>

      {/* Belief Scanner Sidebar */}
      <div className="glass-card space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-sm font-bold flex items-center gap-2" style={{ color: 'var(--text-title)' }}>
            <Shield className="w-4 h-4" />
            Scanner Belief
          </h4>
          <span
            className="px-2 py-0.5 rounded-full text-[10px] font-bold"
            style={{
              background: hasBeliefs ? 'rgba(239,68,68,0.15)' : 'rgba(16,185,129,0.15)',
              color: hasBeliefs ? '#fca5a5' : '#34d399',
            }}
          >
            {hasBeliefs ? `${beliefs.length} Terdeteksi` : 'Aktif'}
          </span>
        </div>

        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
          AI mendeteksi keraguan atau keyakinan yang membatasi dalam tulisanmu secara real-time:
        </p>

        {hasBeliefs ? (
          <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
            {beliefs.map((belief, i) => (
              <div
                key={i}
                className="p-3 rounded-lg space-y-2"
                style={{
                  background: 'rgba(239,68,68,0.08)',
                  border: '1px solid rgba(239,68,68,0.2)',
                }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold" style={{ color: '#fca5a5' }}>
                    ⚠️ &quot;{belief.original}&quot;
                  </span>
                </div>
                <p className="text-xs" style={{ color: '#34d399' }}>
                  → {belief.reframe}
                </p>
                <button
                  onClick={() => handleReframe(belief.original, belief.reframe)}
                  className="flex items-center gap-1 text-xs font-medium transition-colors"
                  style={{ color: 'var(--accent)' }}
                >
                  <Sparkles className="w-3 h-3" />
                  Reframe
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center">
            <span className="text-2xl mb-2 block">✨💪</span>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Tulisanmu bersih dari getaran membatasi! Semuanya terdengar sangat positif & selaras.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
