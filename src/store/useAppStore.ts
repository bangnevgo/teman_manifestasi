'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Blueprint {
  goal: string;
  why: string;
  fear: string;
  reframed: string;
  rituals: string[];
  affirmation: string;
}

export interface JournalEntry {
  date: string;
  text: string;
  beliefsCount: number;
}

export interface VibrationEntry {
  date: string;
  energyValue: number;
  gratitude: string;
}

export interface EvidenceEntry {
  id: string;
  date: string;
  text: string;
  type: string;
  aiResponse: string;
}

export interface VisionCard {
  text: string;
  img: string;
  tag: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  time: string;
}

export interface UserInfo {
  name: string;
  onboardingCompleted: boolean;
}

export interface AppSettings {
  theme: string;
  geminiKey: string;
}

interface AppState {
  user: UserInfo;
  blueprint: Blueprint | null;
  journal: JournalEntry[];
  vibration: VibrationEntry[];
  evidence: EvidenceEntry[];
  settings: AppSettings;
  visionBoard: VisionCard[];
  chatMessages: ChatMessage[];
  currentView: string;
  microActionDone: boolean;
  dailyAffirmationIndex: number;

  // Actions
  setUser: (user: Partial<UserInfo>) => void;
  setBlueprint: (blueprint: Blueprint) => void;
  addJournal: (entry: JournalEntry) => void;
  addVibration: (entry: VibrationEntry) => void;
  addEvidence: (entry: EvidenceEntry) => void;
  removeEvidence: (id: string) => void;
  setSettings: (settings: Partial<AppSettings>) => void;
  addVisionCard: (card: VisionCard) => void;
  removeVisionCard: (index: number) => void;
  addChatMessage: (message: ChatMessage) => void;
  setCurrentView: (view: string) => void;
  setMicroActionDone: (done: boolean) => void;
  setDailyAffirmationIndex: (index: number) => void;
  resetAll: () => void;
}

const defaultVibration: VibrationEntry[] = [
  { date: 'Senin', energyValue: 8, gratitude: 'Kopi pagi hangat' },
  { date: 'Selasa', energyValue: 7, gratitude: 'Bertemu kawan lama' },
  { date: 'Rabu', energyValue: 9, gratitude: 'Aplikasi berjalan lancar' },
  { date: 'Kamis', energyValue: 8, gratitude: 'Bisa istirahat cukup' },
  { date: 'Jumat', energyValue: 6, gratitude: 'Cuaca hujan menenangkan' },
];

const defaultEvidence: EvidenceEntry[] = [
  {
    id: 'ev-1',
    date: '30 Mei 2026',
    text: 'Melihat plat nomor kendaraan kembar 1111 saat berangkat kerja.',
    type: 'Angel Number',
    aiResponse:
      'Ini adalah sinkronisitas kuat! Sistem retikular aktif di otakmu sedang selaras dengan getaran kemudahan dan awal yang baru. Teruskan fokusmu! ✨',
  },
];

const defaultVisionBoard: VisionCard[] = [
  {
    text: 'Laptop kerja di resort Bali, bebas finansial',
    img: '/laptop_beach_sunset.png',
    tag: 'KARIR',
  },
  {
    text: 'Berenang santai di fajar pantai yang tenang',
    img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80',
    tag: 'KESEHATAN',
  },
];

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: { name: '', onboardingCompleted: false },
      blueprint: null,
      journal: [],
      vibration: defaultVibration,
      evidence: defaultEvidence,
      settings: { theme: 'amethyst', geminiKey: '' },
      visionBoard: defaultVisionBoard,
      chatMessages: [],
      currentView: 'dashboard',
      microActionDone: false,
      dailyAffirmationIndex: 0,

      setUser: (user) => set((state) => ({ user: { ...state.user, ...user } })),
      setBlueprint: (blueprint) => set({ blueprint }),
      addJournal: (entry) => set((state) => ({ journal: [...state.journal, entry] })),
      addVibration: (entry) => set((state) => ({ vibration: [...state.vibration, entry] })),
      addEvidence: (entry) => set((state) => ({ evidence: [entry, ...state.evidence] })),
      removeEvidence: (id) => set((state) => ({ evidence: state.evidence.filter((e) => e.id !== id) })),
      setSettings: (settings) => set((state) => ({ settings: { ...state.settings, ...settings } })),
      addVisionCard: (card) => set((state) => ({ visionBoard: [...state.visionBoard, card] })),
      removeVisionCard: (index) => set((state) => ({ visionBoard: state.visionBoard.filter((_, i) => i !== index) })),
      addChatMessage: (message) => set((state) => ({ chatMessages: [...state.chatMessages, message] })),
      setCurrentView: (view) => set({ currentView: view }),
      setMicroActionDone: (done) => set({ microActionDone: done }),
      setDailyAffirmationIndex: (index) => set({ dailyAffirmationIndex: index }),
      resetAll: () =>
        set({
          user: { name: '', onboardingCompleted: false },
          blueprint: null,
          journal: [],
          vibration: defaultVibration,
          evidence: defaultEvidence,
          settings: { theme: 'amethyst', geminiKey: '' },
          visionBoard: defaultVisionBoard,
          chatMessages: [],
          currentView: 'dashboard',
          microActionDone: false,
          dailyAffirmationIndex: 0,
        }),
    }),
    {
      name: 'teman-manifestasi-storage',
    }
  )
);
