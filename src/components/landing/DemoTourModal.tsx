'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  X,
  Play,
  Pause,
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
  Plus,
  Sparkles,
  RotateCcw,
} from 'lucide-react';

interface DemoTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const scenes = [
  {
    id: 'dashboard',
    icon: Music,
    title: 'Dashboard & Energi Harian',
    subtitle: 'Pusat kontrol manifestasimu',
    description:
      'Setiap hari dimulai dengan afirmasi personal, micro-action fisik, dan check-in energi. Kamu bisa mendengarkan afirmasi dengan suara AI, melacak tingkat vibrasimu, dan melihat grafik mingguan yang menunjukkan pola energi hidupmu.',
    color: '#e2c044',
  },
  {
    id: 'blueprint',
    icon: Brain,
    title: 'Blueprint AI Manifestasi',
    subtitle: 'Cetak biru pribadi dari AI',
    description:
      'AI menganalisis impian, motivasi emosional, dan ketakutanmu lalu merancang strategi manifestasi lengkap. Kamu mendapat SMART goal, reframing limiting belief, ritual harian yang disarankan, dan afirmasi personal yang beresonansi dengan jiwamu.',
    color: '#9a4beb',
  },
  {
    id: 'journal',
    icon: PenLine,
    title: 'Future Scripting Journal',
    subtitle: 'Tulis masa depan seolah sudah terwujud',
    description:
      'Tulis skenario masa depanmu dengan kalimat present tense. Yang unik: Belief Scanner AI mendeteksi keraguan dalam tulisanmu secara real-time dan menawarkan reframe otomatis. Setiap kata yang kamu tulis dibersihkan dari energi membatasi.',
    color: '#34d399',
  },
  {
    id: 'vision',
    icon: ImageIcon,
    title: 'Vision Board Digital',
    subtitle: 'Visualisasi impian jadi gambar',
    description:
      'Ketik keinginanmu, AI mengubahnya menjadi kartu visual estetik. Setiap kartu dilengkapi tag kategori (Karir, Cinta, Finansial, dll) dan gambar yang memperkuat daya tarik emosional. Semakin sering kamu melihatnya, semakin kuat vibrasinya.',
    color: '#38bdf8',
  },
  {
    id: 'coach',
    icon: MessageCircle,
    title: 'AI Coach Spiritual',
    subtitle: 'Sahabat yang siap mendengar 24/7',
    description:
      'Ngobrol langsung dengan AI coach yang memahami psikologi dan spiritualitas. Ceritakan keraguanmu, minta bantuan reframe keyakinan, atau minta ritual singkat 2 menit. Tanpa judgment, tanpa jam operasional — selalu ada untukmu.',
    color: '#b373fc',
  },
  {
    id: 'evidence',
    icon: BookOpen,
    title: 'Log Sinkronisitas Semesta',
    subtitle: 'Bukti nyata semesta mendukungmu',
    description:
      'Catat tanda-tanda dari semesta: angka kembar (1111, 444), kebetulan ajaib, firasat yang terwujud, atau sinkronisitas mimpi. AI memvalidasi setiap tanda dan menjelaskan maknanya — bukti bahwa kamu sedang di jalur yang benar.',
    color: '#fbbf24',
  },
];

const SCENE_DURATION = 6000; // 6 seconds per scene
const TRANSITION_MS = 800;

export default function DemoTourModal({ isOpen, onClose }: DemoTourModalProps) {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startTimeRef = useRef<number>(0);

  // Reset when opened
  useEffect(() => {
    if (isOpen) {
      setCurrentScene(0);
      setIsPlaying(true);
      setProgress(0);
      startTimeRef.current = Date.now();
    }
  }, [isOpen]);

  // Progress tracking
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    progressRef.current = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;
      const p = Math.min(elapsed / SCENE_DURATION, 1);
      setProgress(p);
    }, 50);

    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isOpen, isPlaying, currentScene]);

  // Auto-advance scene
  useEffect(() => {
    if (!isOpen || !isPlaying) return;

    timerRef.current = setTimeout(() => {
      advanceScene();
    }, SCENE_DURATION);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isOpen, isPlaying, currentScene]);

  const advanceScene = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScene((prev) => {
        if (prev < scenes.length - 1) {
          return prev + 1;
        }
        return 0; // loop
      });
      setProgress(0);
      startTimeRef.current = Date.now();
      setIsTransitioning(false);
    }, TRANSITION_MS / 2);
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    } else {
      setIsPlaying(true);
      // Recalculate remaining time based on progress
      const elapsed = progress * SCENE_DURATION;
      startTimeRef.current = Date.now() - elapsed;
    }
  };

  const goToScene = (index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScene(index);
      setProgress(0);
      startTimeRef.current = Date.now();
      setIsTransitioning(false);
      if (!isPlaying) {
        setIsPlaying(true);
      }
    }, TRANSITION_MS / 2);
  };

  const restartDemo = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScene(0);
      setProgress(0);
      startTimeRef.current = Date.now();
      setIsPlaying(true);
      setIsTransitioning(false);
    }, TRANSITION_MS / 2);
  };

  // Keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === ' ') { e.preventDefault(); togglePlay(); }
      if (e.key === 'ArrowRight') advanceScene();
      if (e.key === 'ArrowLeft') {
        const prev = currentScene > 0 ? currentScene - 1 : scenes.length - 1;
        goToScene(prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isPlaying, currentScene]);

  if (!isOpen) return null;

  const scene = scenes[currentScene];
  const Icon = scene.icon;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-hidden rounded-2xl"
        style={{
          background: 'var(--bg-deep)',
          border: '1px solid var(--border-color)',
          boxShadow: `0 0 80px ${scene.color}12, 0 30px 60px rgba(0,0,0,0.6)`,
        }}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-lg flex items-center justify-center transition-all hover:bg-white/10"
          style={{ color: 'var(--text-muted)' }}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scene Timeline Bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 z-10 flex" style={{ background: 'rgba(255,255,255,0.03)' }}>
          {scenes.map((s, i) => (
            <div key={s.id} className="flex-1 relative" style={{ marginRight: i < scenes.length - 1 ? '2px' : '0' }}>
              <div
                className="absolute inset-0 transition-all duration-300"
                style={{
                  background: i < currentScene
                    ? s.color
                    : i === currentScene
                      ? `linear-gradient(90deg, ${s.color}, ${s.color} ${progress * 100}%, rgba(255,255,255,0.06) ${progress * 100}%)`
                      : 'rgba(255,255,255,0.06)',
                  opacity: i <= currentScene ? 1 : 0.4,
                }}
              />
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row min-h-[520px] max-h-[88vh]">
          {/* Left: Info Panel */}
          <div className="md:w-[320px] shrink-0 p-6 md:p-7 flex flex-col justify-between relative overflow-hidden">
            {/* Glow accent */}
            <div
              className="absolute -top-20 -left-20 w-60 h-60 rounded-full opacity-10 blur-3xl transition-all duration-1000"
              style={{ background: scene.color }}
            />

            <div className="relative z-10">
              {/* Animated Scene Indicator */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex items-center gap-1">
                  {scenes.map((s, i) => (
                    <button
                      key={s.id}
                      onClick={() => goToScene(i)}
                      className="h-1.5 rounded-full transition-all duration-500 cursor-pointer hover:opacity-100"
                      style={{
                        width: i === currentScene ? '28px' : '8px',
                        background: i === currentScene ? scene.color : i < currentScene ? `${s.color}60` : 'rgba(255,255,255,0.12)',
                        opacity: i === currentScene ? 1 : 0.5,
                      }}
                    />
                  ))}
                </div>
                <span className="text-[10px] font-mono ml-auto" style={{ color: 'var(--text-muted)' }}>
                  {currentScene + 1}/{scenes.length}
                </span>
              </div>

              {/* Icon + Title - animate on scene change */}
              <div
                key={`info-${scene.id}`}
                className="animate-fadeSlideIn"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-700"
                  style={{ background: `${scene.color}18`, border: `1px solid ${scene.color}35` }}
                >
                  <Icon className="w-5 h-5" style={{ color: scene.color }} />
                </div>

                <h3 className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
                  {scene.title}
                </h3>
                <p className="text-xs font-medium mb-3" style={{ color: scene.color }}>
                  {scene.subtitle}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  {scene.description}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="relative z-10 mt-5 flex items-center gap-3">
              <button
                onClick={togglePlay}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:scale-105"
                style={{
                  background: isPlaying ? 'rgba(255,255,255,0.08)' : `linear-gradient(135deg, var(--gold), var(--accent))`,
                  color: isPlaying ? 'var(--text-primary)' : '#fff',
                  boxShadow: isPlaying ? 'none' : '0 4px 15px rgba(154,75,235,0.3)',
                }}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </button>

              <button
                onClick={restartDemo}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-white/10"
                style={{ color: 'var(--text-muted)' }}
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <div className="ml-auto">
                <Link
                  href="/app"
                  className="btn-gold text-xs px-4 py-2.5 inline-flex items-center gap-1.5"
                  style={{ boxShadow: `0 4px 15px ${scene.color}25` }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Coba Sekarang
                </Link>
              </div>
            </div>
          </div>

          {/* Right: Mockup Panel */}
          <div
            className="flex-1 p-5 md:p-6 overflow-y-auto custom-scrollbar relative"
            style={{ borderLeft: '1px solid var(--border-color)' }}
          >
            {/* Subtle glow */}
            <div
              className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full opacity-[0.04] blur-3xl transition-all duration-1000 pointer-events-none"
              style={{ background: scene.color }}
            />

            <div
              key={`mockup-${scene.id}`}
              className={`transition-all duration-${TRANSITION_MS} ${isTransitioning ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'}`}
              style={{ transitionDuration: `${TRANSITION_MS}ms` }}
            >
              <AnimatedMockup type={scene.id} color={scene.color} isPlaying={isPlaying} />
            </div>
          </div>
        </div>
      </div>

      {/* Global animation styles */}
      <style jsx global>{`
        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeSlideIn {
          animation: fadeSlideIn 0.6s ease-out both;
        }

        @keyframes staggerIn {
          from { opacity: 0; transform: translateY(10px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .anim-stagger {
          animation: staggerIn 0.5s ease-out both;
        }

        @keyframes pulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(154,75,235,0); }
          50% { box-shadow: 0 0 12px 2px rgba(154,75,235,0.15); }
        }
        .anim-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }

        @keyframes typingCursor {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .anim-cursor {
          animation: typingCursor 1s step-end infinite;
        }

        @keyframes floatUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .anim-float {
          animation: floatUp 0.4s ease-out both;
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .anim-scale-in {
          animation: scaleIn 0.4s ease-out both;
        }

        @keyframes drawLine {
          from { stroke-dashoffset: 300; }
          to { stroke-dashoffset: 0; }
        }
        .anim-draw {
          stroke-dasharray: 300;
          animation: drawLine 1.5s ease-out forwards;
        }

        @keyframes chatBubbleIn {
          from { opacity: 0; transform: translateY(8px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .anim-chat-bubble {
          animation: chatBubbleIn 0.4s ease-out both;
        }
      `}</style>
    </div>
  );
}

/* ─── Animated Mockup Components ─── */
function AnimatedMockup({ type, color, isPlaying }: { type: string; color: string; isPlaying: boolean }) {
  switch (type) {
    case 'dashboard':
      return <DashboardMockup color={color} isPlaying={isPlaying} />;
    case 'blueprint':
      return <BlueprintMockup color={color} isPlaying={isPlaying} />;
    case 'journal':
      return <JournalMockup color={color} isPlaying={isPlaying} />;
    case 'vision':
      return <VisionMockup color={color} isPlaying={isPlaying} />;
    case 'coach':
      return <CoachMockup color={color} isPlaying={isPlaying} />;
    case 'evidence':
      return <EvidenceMockup color={color} isPlaying={isPlaying} />;
    default:
      return null;
  }
}

/* ─── Shared card style using CSS classes (no shorthand border conflict) ─── */
const cardBaseClass = 'rounded-xl p-4';
const cardBaseStyle = {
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

function accentCardStyle(accentColor: string) {
  return {
    ...cardBaseStyle,
    borderLeftWidth: '4px',
    borderLeftStyle: 'solid',
    borderLeftColor: accentColor,
  };
}

/* ─── Dashboard Mockup ─── */
function DashboardMockup({ color, isPlaying }: { color: string; isPlaying: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    if (!isPlaying) return;
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1200),
      setTimeout(() => setStep(3), 2000),
      setTimeout(() => setStep(4), 2800),
      setTimeout(() => setStep(5), 3600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isPlaying]);

  return (
    <div className="space-y-4">
      {/* Affirmation */}
      <div style={accentCardStyle('var(--gold)')} className={step >= 1 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gold)' }}>
          AFFIRMASI HARI INI
        </div>
        <p className="text-sm font-medium leading-relaxed mb-3" style={{ color: 'var(--text-title)', fontFamily: 'var(--font-outfit)' }}>
          &quot;Aku adalah magnet bagi kemudahan, dan semesta selalu mendukung setiap langkahku.&quot;
        </p>
        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg anim-pulse-glow"
            style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff', fontSize: '11px', fontWeight: 600 }}
          >
            <Volume2 className="w-3.5 h-3.5" /> Dengarkan Audio
          </div>
          <div className="flex items-center gap-1 px-3 py-1.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid var(--border-color)', fontSize: '11px' }}>
            <RefreshCw className="w-3 h-3" /> Ganti
          </div>
        </div>
      </div>

      {/* Micro-Action */}
      <div style={cardBaseStyle} className={step >= 2 ? 'anim-stagger' : 'opacity-0'}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold" style={{ color: 'var(--text-title)' }}>Micro-Action Hari Ini</span>
          <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold" style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}>Emosi + Aksi</span>
        </div>
        <div className="flex items-start gap-2 p-2.5 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)' }}>
          <CheckSquare className="w-4 h-4 mt-0.5 shrink-0" style={{ color: step >= 3 ? '#34d399' : 'var(--accent)', transition: 'color 0.3s' }} />
          <span className="text-xs" style={{ color: 'var(--text-primary)' }}>Tulis 1 hal yang kamu syukuri di notes handphone-mu sekarang.</span>
        </div>
        {step >= 3 && (
          <div className="mt-2 p-2 rounded-lg text-xs text-center font-medium anim-scale-in" style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}>
            Hebat! Semesta membantu langkah yang bergerak!
          </div>
        )}
      </div>

      {/* Energy Check-In */}
      <div style={cardBaseStyle} className={step >= 4 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-xs font-bold mb-2" style={{ color: 'var(--text-title)' }}>Energi & Vibrasi Check-In</div>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Rendah</span>
          {[2, 4, 6, 8, 10].map((v) => (
            <div
              key={v}
              className="w-7 h-7 rounded-lg text-[10px] font-bold flex items-center justify-center transition-all duration-500"
              style={{
                background: v === 8 ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                color: v === 8 ? '#fff' : 'var(--text-muted)',
                boxShadow: v === 8 ? '0 2px 8px rgba(154,75,235,0.3)' : 'none',
                transform: v === 8 ? 'scale(1.15)' : 'scale(1)',
              }}
            >
              {v}
            </div>
          ))}
          <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Tinggi</span>
        </div>
        <div className="px-3 py-2 rounded-lg text-xs text-center font-semibold" style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff' }}>Simpan Energi</div>
      </div>

      {/* Chart */}
      <div style={cardBaseStyle} className={step >= 5 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-xs font-bold mb-3" style={{ color: 'var(--text-title)' }}>Analisis Vibrasi Mingguan</div>
        <svg width="100%" height="90" viewBox="0 0 260 90">
          <defs>
            <linearGradient id="dashGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity="0.3" />
              <stop offset="100%" stopColor={color} stopOpacity="0.02" />
            </linearGradient>
          </defs>
          {[20, 35, 50, 65, 80].map((y) => (
            <line key={y} x1="25" y1={y} x2="245" y2={y} stroke="var(--border-color)" strokeWidth="0.5" strokeDasharray="3,3" />
          ))}
          <path d="M 25,80 L 25,40 C 60,35 80,20 110,25 C 140,30 160,15 190,20 C 210,23 230,18 245,22 L 245,80 Z" fill="url(#dashGrad)" />
          <path
            d="M 25,40 C 60,35 80,20 110,25 C 140,30 160,15 190,20 C 210,23 230,18 245,22"
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            className={step >= 5 ? 'anim-draw' : ''}
          />
          {[25, 70, 110, 150, 190, 245].map((x, i) => (
            <circle key={i} cx={x} cy={[40, 30, 25, 18, 20, 22][i]} r="4" fill="var(--accent)" stroke={color} strokeWidth="2" />
          ))}
          {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'].map((d, i) => (
            <text key={i} x={[25, 70, 110, 150, 190, 245][i]} y="88" textAnchor="middle" fill="var(--text-muted)" fontSize="8">{d}</text>
          ))}
        </svg>
        <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>Vibrasimu sangat tinggi! Semesta merespons energi positifmu</p>
      </div>
    </div>
  );
}

/* ─── Blueprint Mockup ─── */
function BlueprintMockup({ color, isPlaying }: { color: string; isPlaying: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    if (!isPlaying) return;
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1200),
      setTimeout(() => setStep(3), 2000),
      setTimeout(() => setStep(4), 2800),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isPlaying]);

  return (
    <div className="space-y-4">
      {/* Goal */}
      <div style={accentCardStyle('var(--gold)')} className={step >= 1 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-xs font-bold mb-2" style={{ color: 'var(--text-title)' }}>Fokus Goal 3 Bulan</div>
        <p className="text-sm font-medium mb-2" style={{ color: 'var(--gold)' }}>Berhasil meluncurkan bisnis kosmetik sendiri dengan 100 penjualan pertama dalam 3 bulan</p>
        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Mengapa ini penting bagi jiwamu:</span>
        <p className="text-xs mt-1" style={{ color: 'var(--text-primary)' }}>Agar aku bisa mandiri secara finansial dan membahagiakan orang tuaku</p>
      </div>

      {/* Affirmation */}
      <div style={accentCardStyle('var(--accent)')} className={step >= 2 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-xs font-bold mb-2" style={{ color: 'var(--text-title)' }}>Affirmasi Utama Kamu</div>
        <p className="text-base font-medium italic" style={{ color: 'var(--accent-hover)' }}>"Aku adalah magnet bagi ide-ide cemerlang dan kemudahan finansial."</p>
      </div>

      {/* Belief Reframe */}
      <div style={accentCardStyle('#ef4444')} className={step >= 3 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-xs font-bold mb-3" style={{ color: 'var(--text-title)' }}>Memecah Limiting Beliefs</div>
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
      <div style={accentCardStyle('var(--gold)')} className={step >= 4 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-xs font-bold mb-3" style={{ color: 'var(--text-title)' }}>Ritual Harian</div>
        {[
          'Meditasi visualisasi 3 menit diiringi audio 432Hz',
          'Catat 3 hal bermakna yang disyukuri siang hari',
          'Tulis 1 skenario masa depan seolah impian tercapai',
        ].map((r, i) => (
          <div key={i} className="flex items-start gap-2 text-xs mb-2" style={{ color: 'var(--text-primary)' }}>
            <span style={{ color: 'var(--gold)' }}>&#10022;</span>{r}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Journal Mockup ─── */
function JournalMockup({ color, isPlaying }: { color: string; isPlaying: boolean }) {
  const [step, setStep] = useState(0);
  const [typedText, setTypedText] = useState('');

  const fullText = 'Aku sangat bersyukur sekarang karena aku berhasil meluncurkan aplikasiku dan melihat ratusan download di hari pertama...';

  useEffect(() => {
    setStep(0);
    setTypedText('');
    if (!isPlaying) return;
    const timers = [
      setTimeout(() => setStep(1), 300),
      setTimeout(() => setStep(2), 800),
      setTimeout(() => setStep(3), 1200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isPlaying]);

  // Typing effect
  useEffect(() => {
    if (!isPlaying || step < 3) return;
    let idx = 0;
    const typeTimer = setInterval(() => {
      idx++;
      if (idx <= fullText.length) {
        setTypedText(fullText.slice(0, idx));
      } else {
        clearInterval(typeTimer);
        setTimeout(() => setStep(4), 400);
      }
    }, 30);
    return () => clearInterval(typeTimer);
  }, [isPlaying, step]);

  return (
    <div className="space-y-4">
      <div className={step >= 1 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>FUTURE SCRIPTING</div>
        <div className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>Tulis Masa Depanmu</div>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Tulis menggunakan <strong style={{ color: 'var(--text-primary)' }}>Present Tense</strong> seolah goal-mu <em>sudah terwujud</em>.</p>
      </div>

      <div className={`flex flex-wrap gap-2 ${step >= 2 ? 'anim-stagger' : 'opacity-0'}`}>
        {['"Hari ini aku bangun dengan..."', '"Rekening bankku terkejut melihat..."', '"Semua mengucapkan selamat karena..."'].map((p, i) => (
          <span key={i} className="px-2.5 py-1 rounded-full text-[10px]" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>{p}</span>
        ))}
      </div>

      <div className={`rounded-xl p-4 text-xs leading-relaxed ${step >= 3 ? 'anim-stagger' : 'opacity-0'}`} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', color: 'var(--text-primary)', minHeight: '120px' }}>
        {typedText}
        {step >= 3 && typedText.length < fullText.length && <span className="anim-cursor" style={{ color: 'var(--accent)' }}>|</span>}
      </div>

      {step >= 4 && (
        <div style={cardBaseStyle} className="anim-stagger">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold flex items-center gap-1.5" style={{ color: 'var(--text-title)' }}>
              Scanner Belief
            </span>
            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}>Aktif</span>
          </div>
          <p className="text-[10px] mb-3" style={{ color: 'var(--text-muted)' }}>AI mendeteksi keraguan atau limiting belief secara real-time:</p>
          <div className="py-4 text-center">
            <p className="text-[10px]" style={{ color: '#34d399' }}>Tulisanmu bersih dari getaran membatasi! Semuanya sangat positif & selaras.</p>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Vision Board Mockup ─── */
function VisionMockup({ color, isPlaying }: { color: string; isPlaying: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    if (!isPlaying) return;
    const timers = [
      setTimeout(() => setStep(1), 300),
      setTimeout(() => setStep(2), 800),
      setTimeout(() => setStep(3), 1400),
      setTimeout(() => setStep(4), 2000),
      setTimeout(() => setStep(5), 2600),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isPlaying]);

  const cards = [
    { img: 'photo-1507525428034-b723cf961d3e', text: 'Berenang santai di fajar pantai yang tenang', tag: 'KESEHATAN', tagColor: '#34d399' },
    { img: 'photo-1506744038136-46273834b3fb', text: 'Laptop kerja di resort Bali, bebas finansial', tag: 'KARIR', tagColor: '#38bdf8' },
    { img: 'photo-1517245386807-bb43f82c33c4', text: 'Makan malam romantis dengan pasangan', tag: 'CINTA', tagColor: '#f472b6' },
    { img: 'photo-1553729459-afe8f2e2ed08', text: 'Liburan keluarga ke Eropa tahun depan', tag: 'KELUARGA', tagColor: '#fbbf24' },
  ];

  return (
    <div className="space-y-4">
      <div className={step >= 1 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>DIGITAL VISION BOARD</div>
        <div className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>Visualisasi Keinginanmu</div>
      </div>

      <div className={`flex items-center gap-2 ${step >= 2 ? 'anim-stagger' : 'opacity-0'}`}>
        <div className="flex-1 px-3 py-2 rounded-lg text-[11px]" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', border: '1px solid var(--border-color)' }}>
          Laptop di meja pantai Bali, secangkir kopi hangat...
        </div>
        <div className="flex items-center gap-1 px-3 py-2 rounded-lg anim-pulse-glow" style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff', fontSize: '11px', fontWeight: 600 }}>
          <Plus className="w-3.5 h-3.5" /> Buat Kartu
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`relative rounded-xl overflow-hidden aspect-[4/3] ${step >= 3 + i ? 'anim-scale-in' : 'opacity-0'}`}
          >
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
}

/* ─── Coach Mockup ─── */
function CoachMockup({ color, isPlaying }: { color: string; isPlaying: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    if (!isPlaying) return;
    const timers = [
      setTimeout(() => setStep(1), 400),
      setTimeout(() => setStep(2), 1400),
      setTimeout(() => setStep(3), 2400),
      setTimeout(() => setStep(4), 3400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isPlaying]);

  return (
    <div className="space-y-4 flex flex-col" style={{ minHeight: '400px' }}>
      <div className="text-center anim-stagger">
        <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>AI COACH SPIRITUAL</div>
        <div className="text-sm font-bold" style={{ color: 'var(--text-title)' }}>Teman Manifestasi</div>
      </div>

      <div className="flex-1 space-y-3">
        {/* Coach greeting */}
        {step >= 1 && (
          <div className="flex justify-start anim-chat-bubble">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm p-3" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
              <div className="text-[9px] font-bold mb-1" style={{ color: 'var(--accent)' }}>Teman Manifestasi</div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>Halo! Aku di sini sebagai teman yang ngerti spiritual dan psikologi kamu. Ada keraguan atau goal besar yang ingin kamu obrolin?</p>
              <span className="text-[8px] mt-1 block" style={{ color: 'var(--text-muted)' }}>14:30</span>
            </div>
          </div>
        )}

        {/* User message */}
        {step >= 2 && (
          <div className="flex justify-end anim-chat-bubble">
            <div className="max-w-[85%] rounded-2xl rounded-tr-sm p-3" style={{ background: 'var(--accent)', color: '#fff' }}>
              <p className="text-xs leading-relaxed">Aku merasa ragu hari ini, takut aku nggak mampu meraih impianku...</p>
              <span className="text-[8px] mt-1 block" style={{ color: 'rgba(255,255,255,0.6)' }}>14:31</span>
            </div>
          </div>
        )}

        {/* Coach reply */}
        {step >= 3 && (
          <div className="flex justify-start anim-chat-bubble">
            <div className="max-w-[85%] rounded-2xl rounded-tl-sm p-3" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}>
              <div className="text-[9px] font-bold mb-1" style={{ color: 'var(--accent)' }}>Teman Manifestasi</div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>Keraguan itu normal, dan justru itu tanda kamu sedang bertumbuh! Coba reframe: &quot;Aku sedang belajar, dan setiap langkah kecil itu kemajuan.&quot; Mau coba ritual singkat 2 menit untuk menaikkan vibrasimu?</p>
              <span className="text-[8px] mt-1 block" style={{ color: 'var(--text-muted)' }}>14:31</span>
            </div>
          </div>
        )}
      </div>

      {/* Suggestions */}
      {step >= 4 && (
        <div className="flex gap-2 flex-wrap anim-float">
          {['Aku merasa ragu', 'Bantu reframe', 'Ritual 2 menit'].map((s, i) => (
            <span key={i} className="px-2.5 py-1 rounded-full text-[10px]" style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>{s}</span>
          ))}
        </div>
      )}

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
}

/* ─── Evidence Mockup ─── */
function EvidenceMockup({ color, isPlaying }: { color: string; isPlaying: boolean }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(0);
    if (!isPlaying) return;
    const timers = [
      setTimeout(() => setStep(1), 300),
      setTimeout(() => setStep(2), 800),
      setTimeout(() => setStep(3), 1600),
      setTimeout(() => setStep(4), 2400),
    ];
    return () => timers.forEach(clearTimeout);
  }, [isPlaying]);

  const evidenceItems = [
    { type: 'Angel Number', color: '#e2c044', text: 'Melihat plat nomor kendaraan kembar 1111 saat berangkat kerja.', aiRes: 'Sinkronisitas kuat! Sistem retikular aktif di otakmu sedang selaras dengan getaran kemudahan dan awal yang baru.' },
    { type: 'Happy Coincidence', color: '#34d399', text: 'Klien lama tiba-tiba mengirim pesan dan mau order lagi.', aiRes: 'Ini bukan kebetulan! Energi kemudahan sedang mengalir ke dalam hidupmu. Teruskan vibrasi positifmu!' },
    { type: 'Intuitive Hit', color: '#9a4beb', text: 'Firasat kuat untuk cek email, ternyata ada penawaran kerja sama.', aiRes: 'Intuismu semakin tajam! Ini bukti koneksi antara jiwa dan semesta semakin kuat.' },
  ];

  return (
    <div className="space-y-4">
      <div className={step >= 1 ? 'anim-stagger' : 'opacity-0'}>
        <div className="text-[10px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--gold)' }}>EVIDENCE LOG</div>
        <div className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>Log Sinkronisitas Semesta</div>
        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Catat angka kembar, kebetulan, atau intuisi yang terwujud.</p>
      </div>

      <div className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg ${step >= 2 ? 'anim-stagger' : 'opacity-0'}`} style={{ background: 'linear-gradient(135deg, var(--gold), var(--accent))', color: '#fff', fontSize: '11px', fontWeight: 600 }}>
        <Plus className="w-3.5 h-3.5" /> Catat Tanda Baru
      </div>

      <div className="space-y-3">
        {evidenceItems.map((ev, i) => (
          <div
            key={i}
            style={cardBaseStyle}
            className={step >= 3 + i ? 'anim-stagger' : 'opacity-0'}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="px-2 py-0.5 rounded-full text-[9px] font-bold" style={{ background: `${ev.color}20`, color: ev.color }}>{ev.type}</span>
              <span className="text-[8px]" style={{ color: 'var(--text-muted)' }}>30 Mei 2026</span>
            </div>
            <p className="text-xs mb-2" style={{ color: 'var(--text-primary)' }}>{ev.text}</p>
            <div className="p-2.5 rounded-lg" style={{ background: 'rgba(154,75,235,0.08)', border: '1px solid rgba(154,75,235,0.15)' }}>
              <span className="text-[9px] font-bold" style={{ color: 'var(--accent)' }}>Validasi AI:</span>
              <p className="text-[10px] mt-0.5 leading-relaxed" style={{ color: 'var(--text-primary)' }}>{ev.aiRes}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
