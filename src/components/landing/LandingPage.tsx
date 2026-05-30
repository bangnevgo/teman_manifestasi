'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Brain,
  PenLine,
  Image as ImageIcon,
  MessageCircle,
  BookOpen,
  Music,
  ArrowRight,
  ChevronDown,
  Star,
  Zap,
  Shield,
  Heart,
  Eye,
  Flame,
  Play,
  Check,
} from 'lucide-react';

/* ─── Animated Counter ─── */
function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const step = target / (duration / 16);
          let current = 0;
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            setCount(Math.floor(current));
          }, 16);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-bold" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--gold)' }}>
      {count.toLocaleString()}{suffix}
    </div>
  );
}

/* ─── Feature Card ─── */
function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 100);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="glass-card group cursor-default transition-all duration-500 hover:scale-[1.03] hover:shadow-[0_0_40px_rgba(154,75,235,0.15)]"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
        style={{
          background: 'linear-gradient(135deg, rgba(154,75,235,0.2), rgba(226,192,68,0.2))',
          border: '1px solid var(--border-color)',
        }}
      >
        <Icon className="w-6 h-6" style={{ color: 'var(--gold)' }} />
      </div>
      <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
        {description}
      </p>
    </div>
  );
}

/* ─── Step Card ─── */
function StepCard({
  number,
  title,
  description,
  index,
}: {
  number: string;
  title: string;
  description: string;
  index: number;
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 150);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [index]);

  return (
    <div
      ref={ref}
      className="relative flex items-start gap-5"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateX(0)' : 'translateX(-30px)',
        transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Step Number */}
      <div
        className="shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold"
        style={{
          background: 'linear-gradient(135deg, var(--accent), var(--gold))',
          color: '#ffffff',
          fontFamily: 'var(--font-outfit)',
          boxShadow: '0 4px 20px rgba(154,75,235,0.3)',
        }}
      >
        {number}
      </div>
      <div className="pt-2">
        <h3 className="text-lg font-bold mb-1" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
          {title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {description}
        </p>
      </div>
    </div>
  );
}

/* ─── Benefit Item ─── */
function BenefitItem({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
        style={{ background: 'linear-gradient(135deg, var(--accent), var(--gold))' }}
      >
        <Check className="w-3.5 h-3.5 text-white" />
      </div>
      <span className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
        {text}
      </span>
    </div>
  );
}

/* ─── Main Landing Page ─── */
export default function LandingPage() {
  const [showNav, setShowNav] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: Brain,
      title: 'Blueprint AI Manifestasi',
      description:
        'AI merancang cetak biru manifestasi pribadi berdasarkan tujuan, motivasi emosional, dan ketakutan terdalammu. Dapatkan strategi SMART goal, reframe limiting belief, ritual harian, dan afirmasi terkuat yang selaras dengan jiwamu.',
    },
    {
      icon: PenLine,
      title: 'Future Scripting Journal',
      description:
        'Tulis skenario masa depanmu seolah-olah sudah terwujud dengan kalimat present tense. Dilengkapi Belief Scanner AI yang secara real-time mendeteksi dan mereframe keraguan dalam tulisanmu menjadi kekuatan positif.',
    },
    {
      icon: ImageIcon,
      title: 'Vision Board Digital',
      description:
        'Visualisasikan impianmu menjadi kartu visual estetik yang dihasilkan AI. Cukup ketik keinginanmu, dan AI akan mengubahnya menjadi gambar yang memperkuat vibrasi dan fokus manifestasimu setiap hari.',
    },
    {
      icon: MessageCircle,
      title: 'AI Coach Spiritual',
      description:
        'Ngobrol langsung dengan sahabat spiritual dan psikologimu yang siap mendengar keraguan, membantu reframe keyakinan, dan memberikan ritual singkat kapan pun kamu membutuhkan dukungan emosional.',
    },
    {
      icon: BookOpen,
      title: 'Log Sinkronisitas Semesta',
      description:
        'Catat tanda-tanda dari semesta seperti angka kembar, kebetulan ajaib, dan firasat. AI memvalidasi setiap sinkronisitas yang kamu alami, membuktikan bahwa kamu sedang berada di jalur yang benar.',
    },
    {
      icon: Music,
      title: 'Audio 432Hz & Vibrasi Check-In',
      description:
        'Dengarkan frekuensi 432Hz yang menyejukkan jiwa saat bermeditasi. Lacak tingkat energi harianmu dan lihat grafik vibrasi mingguan untuk memahami pola keselarasan hidupmu secara visual.',
    },
  ];

  const steps = [
    {
      number: '1',
      title: 'Ceritakan Impianmu',
      description:
        'Masukkan nama, goal terbesarmu, alasan emosional di balik impian itu, dan ketakutan yang selama ini menahanmu. Semua jawabanmu menjadi fondasi blueprint AI.',
    },
    {
      number: '2',
      title: 'AI Merancang Blueprint',
      description:
        'Dalam hitungan detik, AI menganalisis jawabanmu dan menyusun strategi manifestasi lengkap: SMART goal, reframing belief, ritual harian, dan afirmasi personal yang beresonansi dengan jiwamu.',
    },
    {
      number: '3',
      title: 'Praktik Setiap Hari',
      description:
        'Gunakan semua fitur setiap hari: tulis jurnal future scripting, catat sinkronisitas semesta, visualisasikan impian di vision board, dan lacak vibrasi energimu.',
    },
    {
      number: '4',
      title: 'Saksikan Manifestasi',
      description:
        'Seiring waktu, kamu akan melihat tanda-tanda semesta semakin sering, vibrasimu naik, dan impianmu mulai terwujud. Kunci: konsistensi dan kepercayaan pada proses.',
    },
  ];

  const benefitsLeft = [
    'Dirancang khusus untuk kamu, bukan template generik',
    'AI yang memahami psikologi dan spiritualitas sekaligus',
    'Reframe limiting belief secara real-time saat menulis',
    'Bukti sinkronisitas divalidasi AI, bukan sekadar wishful thinking',
    'Frekuensi 432Hz terintegrasi untuk meningkatkan vibrasi',
  ];

  const benefitsRight = [
    'Blueprint manifestasi yang bisa diulang dan disesuaikan',
    'Vision board visual yang memperkuat daya tarik emosional',
    'Micro-action harian yang mudah tapi berdampak besar',
    'Coach AI yang tersedia 24/7 tanpa judgment',
    'Dark mode premium yang menenangkan mata dan jiwa',
  ];

  return (
    <div className="theme-amethyst min-h-screen" style={{ background: 'var(--bg-deep)', color: 'var(--text-primary)' }}>
      {/* ─── NAVBAR ─── */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: showNav ? 'rgba(15,7,32,0.9)' : 'transparent',
          backdropFilter: showNav ? 'blur(20px)' : 'none',
          borderBottom: showNav ? '1px solid var(--border-color)' : '1px solid transparent',
        }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✨</span>
            <span className="font-bold text-lg" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
              Teman Manifestasi
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#fitur" className="text-sm transition-colors hover:text-white" style={{ color: 'var(--text-muted)' }}>
              Fitur
            </a>
            <a href="#cara-kerja" className="text-sm transition-colors hover:text-white" style={{ color: 'var(--text-muted)' }}>
              Cara Kerja
            </a>
            <a href="#keunggulan" className="text-sm transition-colors hover:text-white" style={{ color: 'var(--text-muted)' }}>
              Keunggulan
            </a>
          </div>
          <Link
            href="/app"
            className="btn-gold text-sm px-5 py-2.5"
            style={{ boxShadow: '0 4px 20px rgba(226,192,68,0.3)' }}
          >
            <Play className="w-4 h-4" />
            Coba Demo
          </Link>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background Orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute w-[500px] h-[500px] rounded-full blur-[150px] opacity-25"
            style={{ background: 'var(--accent)', top: '5%', left: '10%', animation: 'floatOrb1 20s ease-in-out infinite' }}
          />
          <div
            className="absolute w-[400px] h-[400px] rounded-full blur-[120px] opacity-20"
            style={{ background: 'var(--gold)', top: '40%', right: '5%', animation: 'floatOrb2 25s ease-in-out infinite' }}
          />
          <div
            className="absolute w-[350px] h-[350px] rounded-full blur-[100px] opacity-15"
            style={{ background: 'var(--accent-hover)', bottom: '5%', left: '35%', animation: 'floatOrb3 22s ease-in-out infinite' }}
          />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6 text-center">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 text-xs font-semibold tracking-wide"
            style={{
              background: 'rgba(154,75,235,0.15)',
              border: '1px solid rgba(154,75,235,0.3)',
              color: 'var(--accent-hover)',
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            SAHABAT SPIRITUAL & PSIKOLOGI KAMU
          </div>

          {/* Headline */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
          >
            Ubah Impianmu Jadi
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, var(--gold), var(--accent))' }}
            >
              Kenyataan
            </span>{' '}
            bersama AI
          </h1>

          {/* Subtitle */}
          <p
            className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
            style={{ color: 'var(--text-muted)' }}
          >
            Teman Manifestasi adalah aplikasi pendamping spiritual yang memadukan psikologi kognitif, AI personal, dan
            praktik manifestasi untuk membantu kamu menyelaraskan vibrasi dan mewujudkan impian terbesarmu.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/app"
              className="btn-gold text-base px-8 py-4 text-lg"
              style={{ boxShadow: '0 8px 30px rgba(226,192,68,0.4)' }}
            >
              <Sparkles className="w-5 h-5" />
              Coba Demo Gratis
            </Link>
            <a
              href="#cara-kerja"
              className="btn-glass text-base px-8 py-4 text-lg"
            >
              Lihat Cara Kerja
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>

          {/* Hero Image / App Preview */}
          <div
            className="relative max-w-4xl mx-auto rounded-2xl overflow-hidden"
            style={{
              border: '1px solid var(--border-color)',
              boxShadow: '0 0 60px rgba(154,75,235,0.15), 0 0 120px rgba(226,192,68,0.08)',
            }}
          >
            <div
              className="absolute inset-0 bg-cover bg-center opacity-30"
              style={{ backgroundImage: 'url(/landing-hero.png)' }}
            />
            <div
              className="relative p-6 md:p-10"
              style={{ background: 'rgba(15,7,32,0.6)', backdropFilter: 'blur(4px)' }}
            >
              {/* Mock App Interface */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Blueprint Preview */}
                <div
                  className="rounded-xl p-4 text-left"
                  style={{ background: 'rgba(30,16,50,0.6)', border: '1px solid var(--border-color)' }}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gold)' }}>
                    BLUEPRINT AI
                  </div>
                  <div className="text-sm font-medium mb-1" style={{ color: 'var(--text-title)' }}>
                    Peta Jiwa & Aksi Hidupmu
                  </div>
                  <div className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                    SMART Goal + Reframe + Ritual
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}>
                      Reframed
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold" style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}>
                      Ritual
                    </span>
                  </div>
                </div>

                {/* Journal Preview */}
                <div
                  className="rounded-xl p-4 text-left"
                  style={{ background: 'rgba(30,16,50,0.6)', border: '1px solid var(--border-color)' }}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gold)' }}>
                    FUTURE SCRIPTING
                  </div>
                  <div className="text-sm font-medium mb-1" style={{ color: 'var(--text-title)' }}>
                    Tulis Masa Depanmu
                  </div>
                  <div className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                    Belief Scanner: 0 Terdeteksi
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold" style={{ background: 'rgba(154,75,235,0.15)', color: 'var(--accent-hover)' }}>
                      Clean
                    </span>
                  </div>
                </div>

                {/* Vision Board Preview */}
                <div
                  className="rounded-xl p-4 text-left"
                  style={{ background: 'rgba(30,16,50,0.6)', border: '1px solid var(--border-color)' }}
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gold)' }}>
                    VISION BOARD
                  </div>
                  <div className="text-sm font-medium mb-1" style={{ color: 'var(--text-title)' }}>
                    Visualisasi Impian
                  </div>
                  <div className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
                    AI-generated visual cards
                  </div>
                  <div className="flex gap-2">
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold" style={{ background: 'rgba(14,165,233,0.15)', color: '#38bdf8' }}>
                      KARIR
                    </span>
                    <span className="px-2 py-0.5 rounded text-[9px] font-bold" style={{ background: 'rgba(16,185,129,0.15)', color: '#34d399' }}>
                      CINTA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll Down Indicator */}
          <div className="mt-12 animate-bounce">
            <ChevronDown className="w-6 h-6 mx-auto" style={{ color: 'var(--text-muted)' }} />
          </div>
        </div>
      </section>

      {/* ─── SOCIAL PROOF ─── */}
      <section className="py-16 md:py-20 relative">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <AnimatedCounter target={6} suffix="" />
              <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>Fitur Utama</p>
            </div>
            <div>
              <AnimatedCounter target={4} suffix=" Tema" />
              <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>Premium Dark Mode</p>
            </div>
            <div>
              <AnimatedCounter target={432} suffix="Hz" />
              <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>Frekuensi Meditasi</p>
            </div>
            <div>
              <AnimatedCounter target={24} suffix="/7" />
              <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>AI Coach Siap Membantu</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="fitur" className="py-16 md:py-24 relative">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-xs font-semibold tracking-wide"
              style={{
                background: 'rgba(154,75,235,0.15)',
                border: '1px solid rgba(154,75,235,0.3)',
                color: 'var(--accent-hover)',
              }}
            >
              <Star className="w-3.5 h-3.5" />
              FITUR UNGGULAN
            </div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
            >
              Semua yang Kamu Butuhkan
              <br />
              untuk <span style={{ color: 'var(--gold)' }}>Manifestasi Nyata</span>
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              Bukan sekadar aplikasi afirmasi biasa. Teman Manifestasi memadukan AI, psikologi kognitif, dan praktik spiritual
              dalam satu ekosistem yang saling menguatkan.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={i} icon={feature.icon} title={feature.title} description={feature.description} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section id="cara-kerja" className="py-16 md:py-24 relative">
        {/* Background accent */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute w-[600px] h-[600px] rounded-full blur-[200px] opacity-10"
            style={{ background: 'var(--gold)', top: '20%', right: '-10%' }}
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Content */}
            <div>
              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-xs font-semibold tracking-wide"
                style={{
                  background: 'rgba(226,192,68,0.15)',
                  border: '1px solid rgba(226,192,68,0.3)',
                  color: 'var(--gold)',
                }}
              >
                <Zap className="w-3.5 h-3.5" />
                CARA KERJA
              </div>
              <h2
                className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
                style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
              >
                4 Langkah Menuju
                <br />
                <span style={{ color: 'var(--accent-hover)' }}>Manifestasi Nyata</span>
              </h2>
              <p className="text-base mb-10" style={{ color: 'var(--text-muted)' }}>
                Proses yang simpel tapi powerful. Dari impian di kepala, menjadi blueprint yang jelas, lalu aksi nyata
                setiap hari sampai semesta membuktikan bahwa kamu di jalur yang benar.
              </p>

              <div className="space-y-8">
                {steps.map((step, i) => (
                  <StepCard key={i} number={step.number} title={step.title} description={step.description} index={i} />
                ))}
              </div>
            </div>

            {/* Right: Visual */}
            <div className="relative">
              <div
                className="relative rounded-2xl overflow-hidden aspect-[4/5]"
                style={{
                  border: '1px solid var(--border-color)',
                  boxShadow: '0 0 60px rgba(154,75,235,0.1)',
                }}
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: 'url(/landing-curiosity.png)' }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to top, var(--bg-deep) 0%, transparent 40%, transparent 60%, var(--bg-deep) 100%)',
                  }}
                />
                {/* Floating stats */}
                <div className="absolute bottom-8 left-6 right-6 space-y-3">
                  <div
                    className="rounded-xl p-4"
                    style={{ background: 'rgba(15,7,32,0.85)', backdropFilter: 'blur(12px)', border: '1px solid var(--border-color)' }}
                  >
                    <div className="text-xs font-bold mb-1" style={{ color: 'var(--gold)' }}>ENERGI HARI INI</div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
                        <div className="h-full rounded-full" style={{ width: '85%', background: 'linear-gradient(90deg, var(--accent), var(--gold))' }} />
                      </div>
                      <span className="text-sm font-bold" style={{ color: 'var(--gold)' }}>8.5</span>
                    </div>
                  </div>
                  <div
                    className="rounded-xl p-4"
                    style={{ background: 'rgba(15,7,32,0.85)', backdropFilter: 'blur(12px)', border: '1px solid var(--border-color)' }}
                  >
                    <div className="text-xs font-bold mb-1" style={{ color: 'var(--accent-hover)' }}>SINKRONISITAS TERDETEKSI</div>
                    <div className="text-lg font-bold" style={{ color: 'var(--text-title)' }}>
                      Angka 1111 muncul 3x minggu ini
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BENEFITS ─── */}
      <section id="keunggulan" className="py-16 md:py-24 relative">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 text-xs font-semibold tracking-wide"
              style={{
                background: 'rgba(16,185,129,0.15)',
                border: '1px solid rgba(16,185,129,0.3)',
                color: '#34d399',
              }}
            >
              <Shield className="w-3.5 h-3.5" />
              KEUNGGULAN
            </div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
            >
              Kenapa Harus{' '}
              <span style={{ color: 'var(--gold)' }}>Teman Manifestasi</span>?
            </h2>
            <p className="text-base max-w-2xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              Banyak aplikasi afirmasi di luar sana, tapi tidak ada yang seperti ini. Teman Manifestasi bukan sekadar
              kumpulan kutipan motivasi, melainkan sistem lengkap yang memahami psikologi dan spiritualitasmu secara mendalam.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 max-w-4xl mx-auto mb-16">
            {benefitsLeft.map((b, i) => (
              <BenefitItem key={`l-${i}`} text={b} />
            ))}
            {benefitsRight.map((b, i) => (
              <BenefitItem key={`r-${i}`} text={b} />
            ))}
          </div>

          {/* Comparison */}
          <div
            className="rounded-2xl p-6 md:p-8 max-w-4xl mx-auto"
            style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}
          >
            <h3
              className="text-xl font-bold mb-6 text-center"
              style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
            >
              Aplikasi Lain vs Teman Manifestasi
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr>
                    <th className="text-left py-3 px-4" style={{ color: 'var(--text-muted)' }}>Fitur</th>
                    <th className="text-center py-3 px-4" style={{ color: 'var(--text-muted)' }}>Aplikasi Lain</th>
                    <th className="text-center py-3 px-4" style={{ color: 'var(--gold)' }}>Teman Manifestasi</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ['Blueprint AI Personal', false, true],
                    ['Belief Scanner Real-time', false, true],
                    ['Vision Board AI-Generated', false, true],
                    ['AI Coach 24/7', false, true],
                    ['Log Sinkronisitas + Validasi AI', false, true],
                    ['Audio Frekuensi 432Hz', false, true],
                    ['4 Tema Premium Dark Mode', false, true],
                    ['Micro-Action Harian', true, true],
                  ].map(([feature, other, us], i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td className="py-3 px-4" style={{ color: 'var(--text-primary)' }}>{feature as string}</td>
                      <td className="text-center py-3 px-4">
                        {other ? (
                          <Check className="w-4 h-4 mx-auto" style={{ color: '#34d399' }} />
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>-</span>
                        )}
                      </td>
                      <td className="text-center py-3 px-4">
                        <Check className="w-4 h-4 mx-auto" style={{ color: 'var(--gold)' }} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CURIOSITY / CTA ─── */}
      <section className="py-16 md:py-24 relative overflow-hidden">
        {/* Background orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div
            className="absolute w-[500px] h-[500px] rounded-full blur-[180px] opacity-20"
            style={{ background: 'var(--accent)', top: '-10%', left: '20%', animation: 'floatOrb1 20s ease-in-out infinite' }}
          />
          <div
            className="absolute w-[400px] h-[400px] rounded-full blur-[150px] opacity-15"
            style={{ background: 'var(--gold)', bottom: '-10%', right: '15%', animation: 'floatOrb2 25s ease-in-out infinite' }}
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-6 text-center">
          {/* Curiosity questions */}
          <div className="mb-8 space-y-3">
            <p className="text-lg md:text-xl font-medium" style={{ color: 'var(--text-muted)' }}>
              Pernahkah kamu merasa...
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 max-w-3xl mx-auto">
            {[
              { icon: Eye, text: 'Melihat angka kembar terus-menerus dan bertanya-tanya apa artinya?' },
              { icon: Heart, text: 'Merasa ada impian besar dalam diri yang seolah tertahan oleh keraguan?' },
              { icon: Flame, text: 'Pernah mencoba manifestasi tapi tidak tahu apakah kamu melakukannya dengan benar?' },
              { icon: Sparkles, text: 'Ingin percaya bahwa semesta mendukungmu tapi butuh bukti nyata?' },
            ].map((item, i) => (
              <div
                key={i}
                className="glass-card text-left flex items-start gap-3"
              >
                <item.icon className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--gold)' }} />
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
          >
            Mungkin Saatnya Kamu
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, var(--gold), var(--accent))' }}
            >
              Membuktikan Sendiri
            </span>
          </h2>

          <p className="text-base max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Ribuan orang telah merasakan bagaimana sinkronisitas semesta mulai muncul saat mereka menyelaraskan
            vibrasi dan mengambil aksi nyata. Blueprint AI-mu sudah menunggu. Satu klik, dan perjalanan manifestasimu dimulai.
          </p>

          <Link
            href="/app"
            className="btn-gold text-lg px-10 py-4 inline-flex"
            style={{ boxShadow: '0 8px 40px rgba(226,192,68,0.5)' }}
          >
            <Sparkles className="w-5 h-5" />
            Mulai Manifestasi Sekarang
            <ArrowRight className="w-5 h-5" />
          </Link>

          <p className="text-xs mt-6" style={{ color: 'var(--text-muted)' }}>
            Gratis tanpa registrasi. Data tersimpan di perangkatmu sendiri.
          </p>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer
        className="py-10"
        style={{ borderTop: '1px solid var(--border-color)' }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">✨</span>
            <span className="font-bold" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
              Teman Manifestasi
            </span>
          </div>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            Dibuat dengan cinta untuk para manifestor. Semesta selalu mendukung langkahmu.
          </p>
        </div>
      </footer>
    </div>
  );
}
