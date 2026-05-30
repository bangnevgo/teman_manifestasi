'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Brain,
  PenLine,
  Image as ImageIcon,
  MessageCircle,
  BookOpen,
  Music,
  Volume2,
  RefreshCw,
  CheckSquare,
  Send,
  Loader2,
  Plus,
  Sparkles,
} from 'lucide-react';

interface DemoTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const slides = [
  {
    id: 'dashboard',
    icon: Music,
    title: 'Dashboard & Energi Harian',
    subtitle: 'Pusat kontrol manifestasimu',
    description:
      'Setiap hari dimulai dengan afirmasi personal, micro-action fisik, dan check-in energi. Kamu bisa mendengarkan afirmasi dengan suara AI, melacak tingkat vibrasimu, dan melihat grafik mingguan yang menunjukkan pola energi hidupmu.',
    color: '#e2c044',
    mockup: 'dashboard',
  },
  {
    id: 'blueprint',
    icon: Brain,
    title: 'Blueprint AI Manifestasi',
    subtitle: 'Cetak biru pribadi dari AI',
    description:
      'AI menganalisis impian, motivasi emosional, dan ketakutanmu lalu merancang strategi manifestasi lengkap. Kamu mendapat SMART goal, reframing limiting belief, ritual harian yang disarankan, dan afirmasi personal yang beresonansi dengan jiwamu.',
    color: '#9a4beb',
    mockup: 'blueprint',
  },
  {
    id: 'journal',
    icon: PenLine,
    title: 'Future Scripting Journal',
    subtitle: 'Tulis masa depan seolah sudah terwujud',
    description:
      'Tulis skenario masa depanmu dengan kalimat present tense. Yang unik: Belief Scanner AI mendeteksi keraguan dalam tulisanmu secara real-time dan menawarkan reframe otomatis. Setiap kata yang kamu tulis dibersihkan dari energi membatasi.',
    color: '#34d399',
    mockup: 'journal',
  },
  {
    id: 'vision',
    icon: ImageIcon,
    title: 'Vision Board Digital',
    subtitle: 'Visualisasi impian jadi gambar',
    description:
      'Ketik keinginanmu, AI mengubahnya menjadi kartu visual estetik. Setiap kartu dilengkapi tag kategori (Karir, Cinta, Finansial, dll) dan gambar yang memperkuat daya tarik emosional. Semakin sering kamu melihatnya, semakin kuat vibrasinya.',
    color: '#38bdf8',
    mockup: 'vision',
  },
  {
    id: 'coach',
    icon: MessageCircle,
    title: 'AI Coach Spiritual',
    subtitle: 'Sahabat yang siap mendengar 24/7',
    description:
      'Ngobrol langsung dengan AI coach yang memahami psikologi dan spiritualitas. Ceritakan keraguanmu, minta bantuan reframe keyakinan, atau minta ritual singkat 2 menit. Tanpa judgment, tanpa jam operasional — selalu ada untukmu.',
    color: '#b373fc',
    mockup: 'coach',
  },
  {
    id: 'evidence',
    icon: BookOpen,
    title: 'Log Sinkronisitas Semesta',
    subtitle: 'Bukti nyata semesta mendukungmu',
    description:
      'Catat tanda-tanda dari semesta: angka kembar (1111, 444), kebetulan ajaib, firasat yang terwujud, atau sinkronisitas mimpi. AI memvalidasi setiap tanda dan menjelaskan maknanya — bukti bahwa kamu sedang di jalur yang benar.',
    color: '#fbbf24',
    mockup: 'evidence',
  },
];

export default function DemoTourModal({ isOpen, onClose }: DemoTourModalProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  useEffect(() => {
    if (isOpen) {
      setCurrentSlide(0);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') goNext();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') goPrev();
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, currentSlide]);

  if (!isOpen) return null;

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  const goNext = () => {
    if (currentSlide < slides.length - 1) {
      setDirection('next');
      setCurrentSlide((s) => s + 1);
    }
  };

  const goPrev = () => {
    if (currentSlide > 0) {
      setDirection('prev');
      setCurrentSlide((s) => s - 1);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl"
        style={{
          background: 'var(--bg-deep)',
          border: '1px solid var(--border-color)',
          boxShadow: `0 0 60px ${slide.color}15, 0 25px 50px rgba(0,0,0,0.5)`,
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Progress Bar */}
        <div className="absolute top-0 left-0 right-0 h-1" style={{ background: 'rgba(255,255,255,0.05)' }}>
          <div
            className="h-full transition-all duration-500"
            style={{
              width: `${((currentSlide + 1) / slides.length) * 100}%`,
              background: `linear-gradient(90deg, var(--accent), ${slide.color})`,
              boxShadow: `0 0 10px ${slide.color}50`,
            }}
          />
        </div>

        <div className="flex flex-col md:flex-row min-h-[500px] max-h-[85vh]">
          {/* Left: Info Panel */}
          <div className="md:w-[340px] shrink-0 p-6 md:p-8 flex flex-col justify-between" style={{ borderRight: '1px solid var(--border-color)' }}>
            <div>
              {/* Slide Counter */}
              <div className="flex items-center gap-2 mb-6">
                <span className="text-xs font-bold" style={{ color: slide.color }}>
                  {String(currentSlide + 1).padStart(2, '0')}
                </span>
                <span className="text-xs" style={{ color: 'var(--text-muted)' }}> / {String(slides.length).padStart(2, '0')}</span>
              </div>

              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                style={{ background: `${slide.color}20`, border: `1px solid ${slide.color}40` }}
              >
                <Icon className="w-6 h-6" style={{ color: slide.color }} />
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
                {slide.title}
              </h3>
              <p className="text-xs font-medium mb-4" style={{ color: slide.color }}>
                {slide.subtitle}
              </p>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {slide.description}
              </p>
            </div>

            {/* Dot Indicators + Nav */}
            <div className="mt-6">
              {/* Dots */}
              <div className="flex items-center gap-2 mb-4">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    onClick={() => { setDirection(i > currentSlide ? 'next' : 'prev'); setCurrentSlide(i); }}
                    className="w-2.5 h-2.5 rounded-full transition-all duration-300"
                    style={{
                      background: i === currentSlide ? slide.color : 'rgba(255,255,255,0.15)',
                      boxShadow: i === currentSlide ? `0 0 8px ${slide.color}50` : 'none',
                      transform: i === currentSlide ? 'scale(1.3)' : 'scale(1)',
                    }}
                  />
                ))}
              </div>

              {/* Nav Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={goPrev}
                  disabled={currentSlide === 0}
                  className="btn-glass text-sm px-3 py-2 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={goNext}
                  disabled={currentSlide === slides.length - 1}
                  className="btn-glass text-sm px-3 py-2 disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                {currentSlide === slides.length - 1 && (
                  <Link
                    href="/app"
                    className="btn-gold text-sm px-4 py-2 ml-auto"
                    style={{ boxShadow: `0 4px 15px ${slide.color}30` }}
                  >
                    <Sparkles className="w-4 h-4" />
                    Coba Sekarang
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right: Mockup Panel */}
          <div className="flex-1 p-5 md:p-6 overflow-y-auto custom-scrollbar">
            <MockupRenderer type={slide.mockup} color={slide.color} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Mockup Renderer ─── */
function MockupRenderer({ type, color }: { type: string; color: string }) {
  const cardStyle = {
    background: 'rgba(30,16,50,0.5)',
    borderTopWidth: '1px',
    borderRightWidth: '1px',
    borderBottomWidth: '1px',
    borderLeftWidth: '1px',
    borderTopStyle: 'solid',
    borderRightStyle: 'solid',
    borderBottomStyle: 'solid',
    borderLeftStyle: 'solid',
    borderTopColor: 'var(--border-color)',
    borderRightColor: 'var(--border-color)',
    borderBottomColor: 'var(--border-color)',
    borderLeftColor: 'var(--border-color)',
    borderRadius: '12px',
    padding: '1rem',
  };

  switch (type) {
    case 'dashboard':
      return (
        <div className="space-y-4">
          {/* Affirmation */}
          <div style={{ ...cardStyle, borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: 'var(--gold)' }}>
            <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gold)' }}>AFFIRMASI HARI INI ✨</div>
            <p className="text-sm font-medium leading-relaxed mb-3" style={{ color: 'var(--text-title)', fontFamily: 'var(--font-outfit)' }}>
              &quot;Aku adalah magnet bagi kemudahan, dan semesta selalu mendukung setiap langkahku.&quot;
            </p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg" style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff', fontSize: '11px', fontWeight: 600 }}>
                <Volume2 className="w-3.5 h-3.5" /> Dengarkan Audio
              </div>
              <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid var(--border-color)', fontSize: '11px' }}>
                <RefreshCw className="w-3 h-3" /> Ganti
              </div>
            </div>
          </div>

          {/* Micro-Action */}
          <div style={cardStyle}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold" style={{ color: 'var(--text-title)' }}>Micro-Action Hari Ini ✨</span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold" style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}>Emosi + Aksi</span>
            </div>
            <div className="flex items-start gap-2 p-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
              <CheckSquare className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
              <span className="text-xs" style={{ color: 'var(--text-primary)' }}>Tulis 1 hal yang kamu syukuri di notes handphone-mu sekarang.</span>
            </div>
            <div className="mt-2 p-2 rounded-lg text-xs text-center font-medium" style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}>
              Hebat! Semesta membantu langkah yang bergerak! ✨🚀
            </div>
          </div>

          {/* Energy */}
          <div style={cardStyle}>
            <div className="text-xs font-bold mb-2" style={{ color: 'var(--text-title)' }}>Energi & Vibrasi Check-In</div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Rendah 💤</span>
              {[2, 4, 6, 8, 10].map((v) => (
                <div key={v} className="w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center" style={{ background: v === 8 ? 'var(--accent)' : 'rgba(255,255,255,0.05)', color: v === 8 ? '#fff' : 'var(--text-muted)', boxShadow: v === 8 ? '0 2px 8px rgba(154,75,235,0.3)' : 'none' }}>
                  {v}
                </div>
              ))}
              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Tinggi ✨</span>
            </div>
            <div className="px-3 py-2 rounded-lg text-xs text-center font-semibold" style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff' }}>Simpan Energi</div>
          </div>

          {/* Chart mini */}
          <div style={cardStyle}>
            <div className="text-xs font-bold mb-3" style={{ color: 'var(--text-title)' }}>Analisis Vibrasi Mingguan</div>
            <svg width="100%" height="90" viewBox="0 0 260 90">
              <defs>
                <linearGradient id="tourGrad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity="0.3" />
                  <stop offset="100%" stopColor={color} stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[20, 35, 50, 65, 80].map((y) => (
                <line key={y} x1="25" y1={y} x2="245" y2={y} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3,3" />
              ))}
              <path d="M 25,40 C 60,35 80,20 110,25 C 140,30 160,15 190,20 C 210,23 230,18 245,22 L 245,80 L 25,80 Z" fill="url(#tourGrad1)" />
              <path d="M 25,40 C 60,35 80,20 110,25 C 140,30 160,15 190,20 C 210,23 230,18 245,22" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
              {[25, 70, 110, 150, 190, 245].map((x, i) => (
                <circle key={i} cx={x} cy={[40, 30, 25, 18, 20, 22][i]} r="4" fill="var(--accent)" stroke={color} strokeWidth="2" />
              ))}
              {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d, i) => (
                <text key={i} x={[25, 70, 110, 150, 190, 245][i]} y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="8">{d}</text>
              ))}
            </svg>
            <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>Vibrasimu sangat tinggi! Semesta merespons energi positifmu ✨</p>
          </div>
        </div>
      );

    case 'blueprint':
      return (
        <div className="space-y-4">
          {/* Goal Card */}
          <div style={{ ...cardStyle, borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: 'var(--gold)' }}>
            <div className="text-xs font-bold mb-2" style={{ color: 'var(--text-title)' }}>🎯 Fokus Goal 3 Bulan</div>
            <p className="text-sm font-medium mb-2" style={{ color: 'var(--gold)' }}>Berhasil meluncurkan bisnis kosmetik sendiri dengan 100 penjualan pertama dalam 3 bulan</p>
            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Mengapa ini penting bagi jiwamu:</span>
            <p className="text-xs mt-1" style={{ color: 'var(--text-primary)' }}>Agar aku bisa mandiri secara finansial dan membahagiakan orang tuaku</p>
          </div>

          {/* Affirmation */}
          <div style={{ ...cardStyle, borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: 'var(--accent)' }}>
            <div className="text-xs font-bold mb-2" style={{ color: 'var(--text-title)' }}>🗣️ Affirmasi Utama Kamu</div>
            <p className="text-base font-medium italic" style={{ color: 'var(--accent-hover)' }}>"Aku adalah magnet bagi ide-ide cemerlang dan kemudahan finansial."</p>
          </div>

          {/* Belief Reframe */}
          <div style={{ ...cardStyle, borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: '#ef4444' }}>
            <div className="text-xs font-bold mb-3" style={{ color: 'var(--text-title)' }}>🛡️ Memecah Limiting Beliefs</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
                <span className="text-[9px] font-bold" style={{ color: '#fca5a5' }}>Dulu (Ketakutan):</span>
                <p className="text-[10px] mt-1" style={{ color: '#fca5a5' }}>"Aku takut tidak cukup berbakat"</p>
              </div>
              <div className="p-3 rounded-lg" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
                <span className="text-[9px] font-bold" style={{ color: '#34d399' }}>Sekarang (Reframed):</span>
                <p className="text-[10px] mt-1" style={{ color: '#34d399' }}>"Aku memiliki kekuatan dalam diriku"</p>
              </div>
            </div>
          </div>

          {/* Rituals */}
          <div style={{ ...cardStyle, borderLeftWidth: '4px', borderLeftStyle: 'solid', borderLeftColor: 'var(--gold)' }}>
            <div className="text-xs font-bold mb-3" style={{ color: 'var(--text-title)' }}>🧘 Ritual Harian</div>
            {[
              'Meditasi visualisasi 3 menit diiringi audio 432Hz',
              'Catat 3 hal bermakna yang disyukuri siang hari',
              'Tulis 1 skenario masa depan seolah impian tercapai',
            ].map((r, i) => (
              <div key={i} className="flex items-start gap-2 text-xs mb-2" style={{ color: 'var(--text-primary)' }}>
                <span style={{ color: 'var(--gold)' }}>✨</span>{r}
              </div>
            ))}
          </div>
        </div>
      );

    case 'journal':
      return (
        <div className="space-y-4">
          {/* Journal Header */}
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>FUTURE SCRIPTING</div>
            <div className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>Tulis Masa Depanmu ✍️</div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Tulis menggunakan <strong style={{ color: 'var(--text-primary)' }}>Present Tense</strong> seolah goal-mu <em>sudah terwujud</em>.</p>
          </div>

          {/* Prompts */}
          <div className="flex flex-wrap gap-2">
            {['"Hari ini aku bangun dengan..."', '"Rekening bankku terkejut melihat..."', '"Semua mengucapkan selamat karena..."'].map((p, i) => (
              <span key={i} className="px-2.5 py-1 rounded-full text-[10px]" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>{p}</span>
            ))}
          </div>

          {/* Writing Area */}
          <div className="rounded-xl p-4 text-xs leading-relaxed" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', minHeight: '120px' }}>
            Aku sangat bersyukur sekarang karena aku berhasil meluncurkan aplikasiku dan melihat ratusan download di hari pertama. Setiap pagi aku bangun dengan semangat luar biasa, membuka dashboard dan melihat angka penjualan yang terus naik...
          </div>

          {/* Belief Scanner */}
          <div style={{ ...cardStyle }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold flex items-center gap-1.5" style={{ color: 'var(--text-title)' }}>
                🛡️ Scanner Belief
              </span>
              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}>Aktif</span>
            </div>
            <p className="text-[10px] mb-3" style={{ color: 'var(--text-muted)' }}>AI mendeteksi keraguan atau limiting belief secara real-time:</p>
            <div className="py-4 text-center">
              <span className="text-xl mb-1 block">✨💪</span>
              <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Tulisanmu bersih dari getaran membatasi! Semuanya sangat positif & selaras.</p>
            </div>
          </div>
        </div>
      );

    case 'vision':
      return (
        <div className="space-y-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>DIGITAL VISION BOARD</div>
            <div className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>Visualisasi Keinginanmu 🌌</div>
          </div>

          {/* Input */}
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3 py-2 rounded-lg text-[11px]" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
              Laptop di meja pantai Bali, secangkir kopi hangat...
            </div>
            <div className="flex items-center gap-1 px-3 py-2 rounded-lg" style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff', fontSize: '11px', fontWeight: 600 }}>
              <Plus className="w-3.5 h-3.5" /> Buat Kartu
            </div>
          </div>

          {/* Vision Cards Grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { img: 'photo-1507525428034-b723cf961d3e', text: 'Berenang santai di fajar pantai yang tenang', tag: 'KESEHATAN', tagColor: '#34d399' },
              { img: 'photo-1506744038136-46273834b3fb', text: 'Laptop kerja di resort Bali, bebas finansial', tag: 'KARIR', tagColor: '#38bdf8' },
              { img: 'photo-1517245386807-bb43f82c33c4', text: 'Makan malam romantis dengan pasangan', tag: 'CINTA', tagColor: '#f472b6' },
              { img: 'photo-1553729459-afe8f2e2ed08', text: 'Liburan keluarga ke Eropa tahun depan', tag: 'KELUARGA', tagColor: '#fbbf24' },
            ].map((card, i) => (
              <div key={i} className="relative rounded-xl overflow-hidden aspect-[4/3]">
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(https://images.unsplash.com/${card.img}?auto=format&fit=crop&w=300&q=80)` }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <span className="absolute top-2 left-2 px-1.5 py-0.5 rounded-full text-[8px] font-bold" style={{ background: 'rgba(0,0,0,0.5)', color: card.tagColor, backdropFilter: 'blur(8px)' }}>
                  {card.tag}
                </span>
                <div className="absolute bottom-0 left-0 right-0 p-2.5">
                  <p className="text-[10px] font-medium text-white leading-snug line-clamp-2">&ldquo;{card.text}&rdquo;</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'coach':
      return (
        <div className="space-y-4 flex flex-col" style={{ minHeight: '400px' }}>
          {/* Chat Header */}
          <div className="text-center">
            <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>AI COACH SPIRITUAL</div>
            <div className="text-sm font-bold" style={{ color: 'var(--text-title)' }}>Teman Manifestasi ✨</div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 space-y-3">
            {/* Coach message */}
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm p-3" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
                <div className="text-[9px] font-bold mb-1" style={{ color: 'var(--accent)' }}>Teman Manifestasi ✨</div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>Halo! Aku di sini sebagai teman yang ngerti spiritual dan psikologi kamu. Ada keraguan atau goal besar yang ingin kamu obrolin? 😊</p>
                <span className="text-[8px] mt-1 block" style={{ color: 'var(--text-muted)' }}>14:30</span>
              </div>
            </div>

            {/* User message */}
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-tr-sm p-3" style={{ background: 'var(--accent)', color: '#fff' }}>
                <p className="text-xs leading-relaxed">Aku merasa ragu hari ini, takut aku nggak mampu meraih impianku...</p>
                <span className="text-[8px] mt-1 block" style={{ color: 'rgba(255,255,255,0.6)' }}>14:31</span>
              </div>
            </div>

            {/* Coach reply */}
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl rounded-tl-sm p-3" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
                <div className="text-[9px] font-bold mb-1" style={{ color: 'var(--accent)' }}>Teman Manifestasi ✨</div>
                <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>Keraguan itu normal, dan justru itu tanda kamu sedang bertumbuh! Coba reframe: &quot;Aku sedang belajar, dan setiap langkah kecil itu kemajuan.&quot; Mau coba ritual singkat 2 menit untuk menaikkan vibrasimu? 🌟</p>
                <span className="text-[8px] mt-1 block" style={{ color: 'var(--text-muted)' }}>14:31</span>
              </div>
            </div>
          </div>

          {/* Suggestions */}
          <div className="flex gap-2 flex-wrap">
            {['😟 Aku merasa ragu', '🛡️ Bantu reframe', '⚡ Ritual 2 menit'].map((s, i) => (
              <span key={i} className="px-2.5 py-1 rounded-full text-[10px]" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>{s}</span>
            ))}
          </div>

          {/* Input */}
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3 py-2 rounded-lg text-[11px]" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
              Bicarakan keraguanmu...
            </div>
            <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))' }}>
              <Send className="w-4 h-4 text-white" />
            </div>
          </div>
        </div>
      );

    case 'evidence':
      return (
        <div className="space-y-4">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>EVIDENCE LOG</div>
            <div className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>Log Sinkronisitas Semesta 🌌</div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Catat angka kembar, kebetulan, atau intuisi yang terwujud.</p>
          </div>

          {/* Add Button */}
          <div className="flex items-center gap-1.5 px-3 py-2 rounded-lg inline-flex" style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff', fontSize: '11px', fontWeight: 600 }}>
            <Plus className="w-3.5 h-3.5" /> Catat Tanda Baru
          </div>

          {/* Evidence Cards */}
          <div className="space-y-3">
            {[
              { type: 'Angel Number', color: '#e2c044', text: 'Melihat plat nomor kendaraan kembar 1111 saat berangkat kerja.', aiRes: 'Sinkronisitas kuat! Sistem retikular aktif di otakmu sedang selaras dengan getaran kemudahan dan awal yang baru. ✨' },
              { type: 'Happy Coincidence', color: '#34d399', text: 'Klien lama tiba-tiba mengirim pesan dan mau order lagi.', aiRes: 'Ini bukan kebetulan! Energi kemudahan sedang mengalir ke dalam hidupmu. Teruskan vibrasi positifmu! 💫' },
              { type: 'Intuitive Hit', color: '#9a4beb', text: 'Firasat kuat untuk cek email, ternyata ada penawaran kerja sama.', aiRes: 'Intuismu semakin tajam! Ini bukti koneksi antara jiwa dan semesta semakin kuat. 🌟' },
            ].map((ev, i) => (
              <div key={i} style={cardStyle}>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold" style={{ background: `${ev.color}20`, color: ev.color }}>{ev.type}</span>
                  <span className="text-[8px]" style={{ color: 'var(--text-muted)' }}>30 Mei 2026</span>
                </div>
                <p className="text-xs mb-2" style={{ color: 'var(--text-primary)' }}>{ev.text}</p>
                <div className="p-2.5 rounded-lg" style={{ background: 'rgba(154,75,235,0.08)', border: '1px solid rgba(154,75,235,0.15)' }}>
                  <span className="text-[9px] font-bold" style={{ color: 'var(--accent)' }}>✨ Validasi AI:</span>
                  <p className="text-[10px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-primary)' }}>{ev.aiRes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}
