'use client';

import React, { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { evidenceTypes } from '@/lib/constants';
import { Plus, Loader2, X } from 'lucide-react';

export default function EvidenceLogView() {
  const { evidence, addEvidence, removeEvidence } = useAppStore();
  const [showForm, setShowForm] = useState(false);
  const [desc, setDesc] = useState('');
  const [type, setType] = useState('Angel Number');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!desc.trim()) return;
    setIsSubmitting(true);

    let aiResponse = '';
    try {
      const res = await fetch('/api/evidence-validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: desc.trim(), type }),
      });
      const data = await res.json();
      aiResponse = data.validation || 'Sinkronisitas terdeteksi! Terus perhatikan tanda-tanda semesta ✨';
    } catch {
      aiResponse = 'Sinkronisitas terdeteksi! Semesta sedang berkomunikasi denganmu ✨';
    }

    addEvidence({
      id: `ev-${Date.now()}`,
      date: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
      text: desc.trim(),
      type,
      aiResponse,
    });

    setDesc('');
    setType('Angel Number');
    setShowForm(false);
    setIsSubmitting(false);
  };

  const typeColors: Record<string, string> = {
    'Angel Number': '#e2c044',
    'Happy Coincidence': '#34d399',
    'Intuitive Hit': '#9a4beb',
    'Dream Sync': '#0ea5e9',
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-4">
        <div>
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
            style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}
          >
            EVIDENCE LOG
          </span>
          <h3
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
          >
            Log Sinkronisitas Semesta 🌌
          </h3>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Alam semesta sering memberi tanda bahwa kamu sudah berada di jalur yang benar (align). Catat angka
            kembar, kebetulan, atau intuisi yang terwujud.
          </p>
        </div>

        <button onClick={() => setShowForm(true)} className="btn-gold text-sm">
          <Plus className="w-4 h-4" />
          Catat Tanda Baru
        </button>
      </div>

      {/* Form Dialog */}
      {showForm && (
        <div className="glass-card space-y-4" style={{ borderLeft: '4px solid var(--accent)' }}>
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold" style={{ color: 'var(--text-title)' }}>
              Catat Sinkronisitas Semesta 💫
            </h4>
            <button
              onClick={() => setShowForm(false)}
              className="p-1 rounded-lg transition-colors hover:bg-white/10"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div>
            <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>
              Kejadian / Tanda yang kamu lihat:
            </label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Contoh: Melihat angka kembar 11:11 berturut-turut, atau klien lama tiba-tiba mengirim pesan..."
              rows={3}
              className="w-full rounded-lg p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            />
          </div>

          <div>
            <label className="text-xs font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>
              Tipe Tanda:
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-lg p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
              }}
            >
              {evidenceTypes.map((t) => (
                <option key={t.value} value={t.value} style={{ background: 'var(--bg-deep)' }}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSubmit}
            className="btn-gold text-sm w-full justify-center"
            disabled={isSubmitting || !desc.trim()}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Memvalidasi...
              </>
            ) : (
              'Catat Tanda Semesta'
            )}
          </button>
        </div>
      )}

      {/* Evidence Grid */}
      {evidence.length === 0 ? (
        <div className="glass-card py-12 text-center">
          <span className="text-3xl mb-3 block">✨🔎</span>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Belum ada tanda sinkronisitas yang kamu catat. Semesta berkomunikasi dengan halus, perhatikan
            sekitarmu!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {evidence.map((ev) => (
            <div key={ev.id} className="glass-card space-y-3">
              <div className="flex items-center justify-between">
                <span
                  className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                  style={{
                    background: `${typeColors[ev.type] || 'var(--gold)'}20`,
                    color: typeColors[ev.type] || 'var(--gold)',
                  }}
                >
                  {ev.type}
                </span>
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                  {ev.date}
                </span>
              </div>

              <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                {ev.text}
              </p>

              <div
                className="p-3 rounded-lg"
                style={{
                  background: 'rgba(154,75,235,0.08)',
                  border: '1px solid rgba(154,75,235,0.15)',
                }}
              >
                <span className="text-[10px] font-bold" style={{ color: 'var(--accent)' }}>
                  ✨ Validasi AI:
                </span>
                <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {ev.aiResponse}
                </p>
              </div>

              <button
                onClick={() => removeEvidence(ev.id)}
                className="text-xs transition-colors hover:text-red-400"
                style={{ color: 'var(--text-muted)' }}
              >
                Hapus
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
