import type { Blueprint } from '@/store/useAppStore';

const goalTemplates: Record<string, string> = {
  bisnis: 'Membangun bisnis yang berdampak positif dan menghasilkan kebebasan finansial',
  karir: 'Mencapai posisi karir impian yang memberi makna dan kemakmuran',
  kesehatan: 'Mencapai vitalitas dan kesehatan optimal untuk menikmati hidup sepenuhnya',
  hubungan: 'Membangun hubungan yang penuh cinta, saling mendukung, dan tumbuh bersama',
  pendidikan: 'Menguasai keahlian baru yang membuka pintu peluang tanpa batas',
  finansial: 'Mencapai kebebasan finansial yang memungkinkan hidup sesuai passion',
};

const ritualTemplates: string[][] = [
  [
    'Melakukan meditasi visualisasi 3 menit di pagi hari diiringi audio 432Hz.',
    'Mencatat 3 hal bermakna yang disyukuri pada siang hari.',
    'Menulis 1 baris skenario masa depan seolah-olah impian telah tercapai.',
  ],
  [
    'Berdiri di depan cermin dan ucapkan afirmasi utama dengan penuh keyakinan.',
    'Berjalan kaki 10 menit sambil membayangkan goal sudah terwujud.',
    'Menulis surat dari "diri masa depan" yang sudah sukses kepada diri sekarang.',
  ],
  [
    'Mendengarkan musik 432Hz selama 5 menit sebelum tidur sambil membayangkan impian.',
    'Mencatat 1 tanda sinkronisitas yang muncul setiap hari.',
    'Melakukan tarik napas 4-4-4 setiap kali pikiran ragu muncul.',
  ],
];

function detectGoalCategory(goal: string): string {
  const lower = goal.toLowerCase();
  if (lower.includes('bisnis') || lower.includes('usaha') || lower.includes('startup')) return 'bisnis';
  if (lower.includes('karir') || lower.includes('kerja') || lower.includes('promosi')) return 'karir';
  if (lower.includes('sehat') || lower.includes('diet') || lower.includes('fit') || lower.includes('badan')) return 'kesehatan';
  if (lower.includes('cinta') || lower.includes('pasangan') || lower.includes('keluarga')) return 'hubungan';
  if (lower.includes('belajar') || lower.includes('sekolah') || lower.includes('kursus')) return 'pendidikan';
  if (lower.includes('uang') || lower.includes('finansial') || lower.includes('kaya') || lower.includes('miskin')) return 'finansial';
  return 'bisnis';
}

function generateReframed(fear: string): string {
  const lower = fear.toLowerCase();
  if (lower.includes('tidak bisa')) return 'Setiap hari kemampuanku bertambah, dan aku bisa belajar apa saja.';
  if (lower.includes('gagal')) return 'Kegagalan adalah batu loncatan menuju kesuksesan yang lebih besar.';
  if (lower.includes('tidak cukup')) return 'Aku sudah cukup dan semesta menyediakan segala yang kubutuhkan.';
  if (lower.includes('takut')) return 'Keberanian bukan tidak memiliki rasa takut, tapi melangkah meski takut.';
  if (lower.includes('sulit')) return 'Setiap tantangan adalah peluang bertumbuh dan aku menikmati prosesnya.';
  if (lower.includes('mustahil') || lower.includes('tidak mungkin')) return 'Apa yang tampak mustahil bagi orang lain, sangat mungkin bagiku.';
  return 'Aku memiliki kekuatan dalam diriku dan alam semesta selalu mendukung langkahku.';
}

function generateAffirmation(goal: string, why: string): string {
  const category = detectGoalCategory(goal);
  const templates: Record<string, string[]> = {
    bisnis: [
      `"Aku adalah magnet bagi ide-ide cemerlang dan kemudahan finansial. Bisnisku tumbuh pesat setiap hari."`,
      `"Aku menarik peluang emas dan setiap langkah bisnisku dibimbing oleh semesta."`,
    ],
    karir: [
      `"Aku layak menduduki posisi tertinggi dan karirku melesat melampaui ekspektasi."`,
      `"Setiap hari aku berkembang menjadi versi profesional terbaik dari diriku."`,
    ],
    kesehatan: [
      `"Tubuhku semakin sehat dan vital setiap hari. Aku menghormati tubuhku dengan pilihan yang tepat."`,
      `"Energi dan vitalitasku melimpah, aku hidup sepenuhnya di setiap momen."`,
    ],
    hubungan: [
      `"Aku layak mendapat cinta yang tulus dan hubunganku penuh kehangatan."`,
      `"Cinta mengalir deras dalam hidupku dan aku memancarkan kebaikan kepada semua."`,
    ],
    pendidikan: [
      `"Pikiranku tajam dan sanggup menguasai keahlian apapun. Aku belajar dengan cepat dan efektif."`,
      `"Aku adalah pembelajar sejati dan setiap ilmu membuka pintu kemudahan."`,
    ],
    finansial: [
      `"Aku adalah magnet bagi kemakmuran dan uang mengalir deras ke dalam hidupku."`,
      `"Kebebasan finansial adalah hak kelahiranku dan semesta membukakan jalan kemakmuranku."`,
    ],
  };

  const options = templates[category] || templates['bisnis'];
  const hash = (goal + why).length % options.length;
  return options[hash];
}

export function generateBlueprint(name: string, goal: string, why: string, fear: string): Blueprint {
  const category = detectGoalCategory(goal);
  const smartGoal = goalTemplates[category] || goal;
  const affirmation = generateAffirmation(goal, why);
  const reframed = generateReframed(fear);
  const ritualSetIndex = (goal + fear).length % ritualTemplates.length;
  const rituals = ritualTemplates[ritualSetIndex];

  return {
    goal: smartGoal,
    why,
    fear,
    reframed,
    rituals,
    affirmation,
  };
}
