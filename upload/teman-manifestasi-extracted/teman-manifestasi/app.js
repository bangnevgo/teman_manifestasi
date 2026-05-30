/* ==========================================================================
   STATE MANAGEMENT & CONFIGURATION
   ========================================================================== */

const APP_STORAGE_KEY = 'teman_manifestasi_state';

// Default App State Structure
let state = {
  user: { name: "", onboardingCompleted: false },
  blueprint: null, // { goal, why, fear, reframed, rituals: [], affirmation }
  journal: [],     // Array of { date, text, beliefsCount }
  vibration: [],   // Array of { date, energyValue, gratitude }
  evidence: [],    // Array of { id, date, text, type, aiResponse }
  settings: { geminiKey: "", theme: "theme-amethyst" }
};

// Initial Core Mock Data (Used if the user resets or has empty history)
const DEFAULT_VIB_HISTORY = [
  { date: 'Senin', energyValue: 8, gratitude: 'Kopi pagi hangat' },
  { date: 'Selasa', energyValue: 7, gratitude: 'Bertemu kawan lama' },
  { date: 'Rabu', energyValue: 9, gratitude: 'Aplikasi berjalan lancar' },
  { date: 'Kamis', energyValue: 8, gratitude: 'Bisa istirahat cukup' },
  { date: 'Jumat', energyValue: 6, gratitude: 'Cuaca hujan menenangkan' }
];

const DEFAULT_EVIDENCE = [
  {
    id: 'ev-1',
    date: '30 Mei 2026',
    text: 'Melihat plat nomor kendaraan kembar 1111 saat berangkat kerja.',
    type: 'Angel Number',
    aiResponse: 'Ini adalah sinkronisitas kuat! Sistem retikular aktif di otakmu sedang selaras dengan getaran kemudahan dan awal yang baru. Teruskan fokusmu! ✨'
  }
];

// Load State from LocalStorage
function loadState() {
  const saved = localStorage.getItem(APP_STORAGE_KEY);
  if (saved) {
    try {
      state = JSON.parse(saved);
    } catch (e) {
      console.error("Gagal memuat data lokal:", e);
    }
  } else {
    // Populate some default vibration data so the chart isn't empty initially
    state.vibration = [...DEFAULT_VIB_HISTORY];
    state.evidence = [...DEFAULT_EVIDENCE];
    saveState();
  }
}

// Save State to LocalStorage
function saveState() {
  localStorage.setItem(APP_STORAGE_KEY, JSON.stringify(state));
}

// Modal Helper Functions — purely CSS class based, works in ALL browsers
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
  }
}

/* ==========================================================================
   WEB AUDIO API: 432HZ AMBIENT SOUND GENERATOR
   ========================================================================== */

let audioCtx = null;
let oscillators = [];
let gainNodes = [];
let masterGain = null;
let isAudioPlaying = false;

// Initialize and Play 432Hz calming drone sound
function start432HzAmbient() {
  if (isAudioPlaying) return;

  try {
    // Standard AudioContext fallback
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    
    // Master volume node
    masterGain = audioCtx.createGain();
    const currentVol = parseFloat(document.getElementById('ambient-volume').value);
    masterGain.gain.setValueAtTime(currentVol, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // Create a rich harmonic chord around 432Hz:
    // 1. Root bass drone: 108Hz (432Hz / 4) - provides deep warmth
    // 2. Harmonic: 216Hz (432Hz / 2) - solid core
    // 3. Perfect Fifth: 324Hz (216 * 1.5) - spiritual clarity
    // 4. Crown/Resonance: 432Hz - the focal healing frequency
    // 5. Ambient Modulation: 435Hz - creates a slow 3Hz binaural beating effect
    
    const frequencies = [108, 216, 324, 432, 435];
    const types = ['sawtooth', 'triangle', 'sine', 'sine', 'sine'];
    const volumes = [0.15, 0.25, 0.2, 0.3, 0.1]; // Balances

    frequencies.forEach((freq, index) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = types[index];
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      // Soft start ramp
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(volumes[index], audioCtx.currentTime + 3);
      
      // Add very slow filter/pitch modulation to make it feel "organic" and alive
      if (index === 3 || index === 4) {
        const lfo = audioCtx.createOscillator();
        const lfoGain = audioCtx.createGain();
        lfo.frequency.value = 0.1; // 0.1Hz - once every 10 seconds
        lfoGain.gain.value = 1.5;   // Modulate pitch slightly
        lfo.connect(lfoGain);
        lfoGain.connect(osc.frequency);
        lfo.start();
        oscillators.push(lfo);
      }

      osc.connect(gain);
      gain.connect(masterGain);
      osc.start();

      oscillators.push(osc);
      gainNodes.push(gain);
    });

    isAudioPlaying = true;
    document.getElementById('wave-anim').classList.add('playing');
    document.getElementById('ambient-status-text').innerText = "432Hz Playing ✨";
    document.getElementById('ambient-toggle').setAttribute('aria-label', 'Matikan Musik Meditasi 432Hz');
  } catch (error) {
    console.error("Gagal meluncurkan Web Audio Context:", error);
  }
}

// Stop ambient audio with smooth fade out
function stop432HzAmbient() {
  if (!isAudioPlaying) return;

  if (masterGain && audioCtx) {
    // Fade out over 1.5 seconds
    masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);
    
    setTimeout(() => {
      oscillators.forEach(osc => { try { osc.stop(); } catch(e) {} });
      oscillators = [];
      gainNodes = [];
      audioCtx.close();
      audioCtx = null;
      masterGain = null;
    }, 1600);
  }

  isAudioPlaying = false;
  document.getElementById('wave-anim').classList.remove('playing');
  document.getElementById('ambient-status-text').innerText = "432Hz Ambient";
  document.getElementById('ambient-toggle').setAttribute('aria-label', 'Nyalakan Musik Meditasi 432Hz');
}

// Update volume on slide change
function updateAmbientVolume(val) {
  if (masterGain && audioCtx) {
    masterGain.gain.setValueAtTime(val, audioCtx.currentTime);
  }
}

/* ==========================================================================
   WEB SPEECH API: AFFIRMATION PLAYBACK
   ========================================================================== */

let isSpeaking = false;

function speakAffirmation(text) {
  if (isSpeaking) {
    window.speechSynthesis.cancel();
    isSpeaking = false;
    toggleSpeechUI(false);
    return;
  }

  if ('speechSynthesis' in window) {
    // Standard Speech Synthesis Setup
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose indonesian voice if available
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find(voice => voice.lang.includes('id') || voice.lang.includes('ID'));
    if (idVoice) utterance.voice = idVoice;

    utterance.rate = 0.85; // Warm, slow pace
    utterance.pitch = 1.05; // Slightly soothing crown tone

    utterance.onstart = () => {
      isSpeaking = true;
      toggleSpeechUI(true);
    };

    utterance.onend = () => {
      isSpeaking = false;
      toggleSpeechUI(false);
    };

    utterance.onerror = () => {
      isSpeaking = false;
      toggleSpeechUI(false);
    };

    window.speechSynthesis.speak(utterance);
  } else {
    alert("Maaf, penyuaraan teks (Text-to-Speech) tidak didukung di browsermu.");
  }
}

function toggleSpeechUI(active) {
  const btn = document.getElementById('voice-affirmation-btn');
  const vis = document.getElementById('voice-visualizer');
  if (active) {
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="btn-icon"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" /></svg>
      <span>Hentikan Suara</span>
    `;
    vis.style.display = 'flex';
  } else {
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="btn-icon"><path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" /></svg>
      <span>Dengarkan Audio</span>
    `;
    vis.style.display = 'none';
  }
}

// Make sure voices are populated asynchronously in browsers
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {};
}

/* ==========================================================================
   AI CORE ENGINE: SIMULATED / GEMINI API CALLS
   ========================================================================== */

// Helper to make API requests to Google Gemini
async function callGemini(systemPrompt, userPrompt) {
  const apiKey = state.settings.geminiKey;
  if (!apiKey) throw new Error("API Key kosong");

  // Modern Gemini models: gemini-2.5-flash is ideal for fast responses
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{
          role: "user",
          parts: [{ text: `${systemPrompt}\n\nUser Input:\n${userPrompt}` }]
        }],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 1024,
        }
      })
    });

    if (!response.ok) {
      const err = await response.json();
      throw new Error(err.error?.message || "Kesalahan server Gemini");
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.error("Panggilan Gemini gagal:", error);
    throw error;
  }
}

/* ==========================================================================
   FEATURE MODULES
   ========================================================================== */

/* 1. Onboarding & Blueprint Engine */
const ONBOARDING_LOADER_PHASES = [
  { progress: 20, title: "Menganalisis Impian Terbesarmu...", desc: "Mengidentifikasi goal SMART dan menyelaraskan getaran jiwamu." },
  { progress: 50, title: "Mendekonstruksi Limiting Belief...", desc: "Scanning ketakutan bawah sadar dan memecahnya secara psikologis." },
  { progress: 80, title: "Merumuskan Afirmasi & Ritual...", desc: "Menciptakan kalimat penarik energi tinggi dan jadwal kebiasaan." },
  { progress: 100, title: "Peta Manifestasimu Siap! ✨", desc: "Membuka lembaran masa depan yang selaras." }
];

async function generateBlueprint(name, goal, why, fear) {
  const loaderTitle = document.getElementById('onb-loader-title');
  const loaderDesc = document.getElementById('onb-loader-desc');
  const loaderBar = document.getElementById('onb-loader-bar');

  // Launch loading visual sequence
  const animateLoader = (phaseIndex) => {
    return new Promise(resolve => {
      const phase = ONBOARDING_LOADER_PHASES[phaseIndex];
      loaderBar.style.width = `${phase.progress}%`;
      loaderTitle.innerText = phase.title;
      loaderDesc.innerText = phase.desc;
      setTimeout(resolve, 1500);
    });
  };

  await animateLoader(0);
  await animateLoader(1);
  await animateLoader(2);

  let blueprintOutput = null;

  // Attempt real API if available
  if (state.settings.geminiKey) {
    try {
      const systemPrompt = `Kamu adalah Teman Manifestasi, seorang coach spiritual modern dan pakar psikologi positif/LoA. Tugasmu adalah membuat blueprint manifestasi personal 3-bulan dalam format JSON terstruktur. 
Bahasa: Indonesia hangat, akrab ("kamu & aku"), suportif dengan emoji bintang/cahaya.
Input user berisi: nama, goal utama, alasan emosional (why), ketakutan/limiting belief.

Kembalikan respon JSON persis dalam format berikut, jangan tambahkan markdown code blocks or any other characters. Hanya JSON mentah:
{
  "goalSmart": "Goal SMART yang disempurnakan",
  "affirmation": "Satu kalimat afirmasi present tense terkuat yang personal",
  "beliefReframed": "Kalimat reframe positif dari limiting belief/ketakutan user",
  "rituals": [
    "Saran ritual harian ke-1",
    "Saran ritual harian ke-2",
    "Saran ritual harian ke-3"
  ]
}`;
      const userPrompt = `Nama: ${name}\nGoal 3 Bulan: ${goal}\nAlasan Emosional (Why): ${why}\nLimiting Belief/Ketakutan: ${fear}`;
      const responseText = await callGemini(systemPrompt, userPrompt);
      
      // Clean possible JSON code blocks if models leaked it
      const cleaned = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      blueprintOutput = JSON.parse(cleaned);
    } catch (e) {
      console.warn("Gemini Blueprint error, falling back to simulated AI:", e);
    }
  }

  // Fallback to simulated AI Engine (gives extremely high-quality parsed results)
  if (!blueprintOutput) {
    blueprintOutput = simulateBlueprintAI(goal, why, fear);
  }

  // Set blueprint to state and local storage
  state.user.name = name;
  state.user.onboardingCompleted = true;
  state.blueprint = {
    goal: blueprintOutput.goalSmart,
    why: why,
    fear: fear,
    reframed: blueprintOutput.beliefReframed,
    rituals: blueprintOutput.rituals,
    affirmation: blueprintOutput.affirmation
  };
  saveState();

  await animateLoader(3);
  
  // Close onboarding modal using custom helper (works in all browsers)
  closeModal('onboarding-modal');

  // Reload Views
  document.getElementById('user-greeting').innerText = `Halo, ${name} ✨`;
  renderDashboard();
  renderBlueprintView();

  // Navigate to blueprint view to amaze them
  navigateToView('blueprint');
}

// Sophisticated Indonesian parsing for mock LoA Blueprint
function simulateBlueprintAI(goal, why, fear) {
  // Extract keywords
  const goalClean = goal.toLowerCase();
  let smartGoal = `Meraih "${goal}" dalam 3 bulan ke depan secara konsisten.`;
  let dailyAction = "Menyisihkan 15 menit per hari untuk melangkah fisik.";
  
  if (goalClean.includes("bisnis") || goalClean.includes("usaha") || goalClean.includes("jual")) {
    smartGoal = `Membangun fondasi bisnis mandiri yang sukses, menargetkan pelanggan ideal pertamamu dan menghasilkan omzet berkah dalam 3 bulan.`;
    dailyAction = "Melakukan 1 aksi prospekting / berinteraksi dengan calon pembeli potensial harian.";
  } else if (goalClean.includes("uang") || goalClean.includes("dana") || goalClean.includes("kaya")) {
    smartGoal = `Membuka keran kelimpahan finansial baru, menabung nominal impianmu, dan melipatgandakan penghasilan secara berkah.`;
    dailyAction = "Mengecek pencatatan finansial dan mengirim sinyal syukur kelimpahan.";
  } else if (goalClean.includes("kerja") || goalClean.includes("karir") || goalClean.includes("lulus")) {
    smartGoal = `Mengamankan karir impian di posisi ideal dengan lingkungan suportif dan gaji yang adil.`;
    dailyAction = "Mengasah 1 keahlian teknis harian atau melamar peluang baru.";
  } else if (goalClean.includes("sehat") || goalClean.includes("kurus") || goalClean.includes("tubuh")) {
    smartGoal = `Membentuk vitalitas tubuh ideal yang sehat, bugar, dan penuh energi sejalan dengan nutrisi baik.`;
    dailyAction = "Menggerakkan fisik aktif 15 menit dan minum 2L air murni.";
  }

  // Reframing Limiting Belief
  let reframed = "Aku mampu melangkah melampaui keraguanku, karena semesta selalu mendukung setiap niat baikku.";
  const fearClean = fear.toLowerCase();
  
  if (fearClean.includes("tidak bisa") || fearClean.includes("mampu") || fearClean.includes("bakat") || fearClean.includes("bodoh")) {
    reframed = "Keterbatasan masa lalu tidak mendikte hari esokku. Setiap hari keahlianku bertambah secara alami dan cemerlang.";
  } else if (fearClean.includes("uang") || fearClean.includes("modal") || fearClean.includes("mahal")) {
    reframed = "Kelimpahan tidak diukur dari apa yang kupunya hari ini, melainkan getaran ide dan kemampuanku menciptakan peluang yang tak terbatas.";
  } else if (fearClean.includes("gagal") || fearClean.includes("takut")) {
    reframed = "Kegagalan adalah pupuk pertumbuhan jiwamu. Setiap rintangan adalah batu loncatan menuju peluncuran impian terbesarku.";
  } else if (fearClean.includes("telat") || fearClean.includes("tua") || fearClean.includes("umur")) {
    reframed = "Waktuku sempurna. Alam semesta bekerja dengan keadilan absolut, meluncurkan mimpiku pada momen terbaiknya.";
  }

  // Personalized Affirmation
  let affirmation = `"Aku membuka lebar pintu kelimpahan dan meyakini setiap langkah kecilku dihargai oleh semesta."`;
  if (goalClean.includes("bisnis") || goalClean.includes("usaha")) {
    affirmation = `"Ide-ide kreatifku berharga, dan aku menarik pembeli ideal yang menghargai karyaku sepenuh hati."`;
  } else if (goalClean.includes("uang") || goalClean.includes("finansial")) {
    affirmation = `"Aku adalah magnet magnet uang. Aliran rezeki masuk ke hidupku secara konstan dan berkah."`;
  } else if (goalClean.includes("karir") || goalClean.includes("kerja")) {
    affirmation = `"Pintu peluang emas terbuka lebar untukku. Keahlianku dihargai dan diakui secara luar biasa."`;
  }

  return {
    goalSmart: smartGoal,
    beliefReframed: reframed,
    affirmation: affirmation,
    rituals: [
      "Visualisasi pagi 3 menit seolah impianmu sudah terwujud diiringi audio 432Hz.",
      "Menyelesaikan 1 micro-action harian: " + dailyAction,
      "Gratitude log malam: Mencatat 3 hal kecil yang membahagiakan harimu."
    ]
  };
}

/* 2. Dashboard renderer */
function renderDashboard() {
  const container = document.getElementById('dashboard-affirmation-container');
  if (state.blueprint) {
    document.getElementById('daily-affirmation-text').innerText = state.blueprint.affirmation;
    
    // Generate Micro-action suggestion based on goal
    const actionText = document.getElementById('micro-action-text');
    let microAction = "Lakukan visualisasi kelimpahan selama 2 menit.";
    
    const goal = state.blueprint.goal.toLowerCase();
    if (goal.includes("bisnis") || goal.includes("usaha")) {
      microAction = "Kirim 1 pesan ramah atau posting 1 ide karyamu ke media sosial.";
    } else if (goal.includes("uang") || goal.includes("finansial")) {
      microAction = "Hitung pengeluaran kecilmu dan katakan 'Aku bersyukur atas uang yang berputar keluar masuk'.";
    } else if (goal.includes("karir") || goal.includes("kerja")) {
      microAction = "Rapikan profil portofoliomu atau bagikan 1 insight menarik ke jaringan profesionalmu.";
    } else if (goal.includes("sehat") || goal.includes("tubuh")) {
      microAction = "Minum 1 gelas air murni sambil membayangkan sel-sel tubuhmu bersinar sehat.";
    }
    
    actionText.innerText = microAction;
  }
  
  // Render Vibration Chart & Insights
  renderVibrationChart();
  renderEvidenceQuickView();
}

/* 3. My Blueprint View renderer */
function renderBlueprintView() {
  if (!state.blueprint) return;
  
  document.getElementById('bp-display-goal').innerText = state.blueprint.goal;
  document.getElementById('bp-display-why').innerText = state.blueprint.why;
  document.getElementById('bp-display-affirmation').innerText = state.blueprint.affirmation;
  document.getElementById('bp-display-fear').innerText = state.blueprint.fear;
  document.getElementById('bp-display-reframed').innerText = state.blueprint.reframed;
  
  const ritualsList = document.getElementById('bp-display-rituals');
  ritualsList.innerHTML = "";
  state.blueprint.rituals.forEach(ritual => {
    const li = document.createElement('li');
    li.innerText = ritual;
    ritualsList.appendChild(li);
  });
}

/* 4. Journaling (Scripting)belief scanner */
// Indonesian doubt keywords
const LIMITING_BELIEFS_REGEX = /(tidak bisa|takut gagal|sulit|mustahil|ragu|khawatir|tidak mungkin|miskin|bodoh|lemah|tidak layak|gagal lagi|selalu sial|tidak berbakat)/gi;

const BELIEF_EXPLANATIONS = {
  "tidak bisa": "Ini menghalangi potensi belajarmu. Otakmu adaptif!",
  "takut gagal": "Ketakutan adalah ilusi masa lalu. Kegagalan adalah umpan balik.",
  "sulit": "Mengganti kata 'sulit' dengan 'menantang' memicu motivasi kognitif.",
  "mustahil": "Semesta bekerja dengan aturan probabilitas tak terduga.",
  "ragu": "Ragu itu wajar. Gunakan keraguan sebagai alarm kehati-hatian, bukan penghenti langkah.",
  "khawatir": "Kekhawatiran adalah memvisualisasikan hal buruk. Ubah arah visualisasimu.",
  "tidak mungkin": "Fisika kuantum membuktikan ketidakmungkinan bisa terpecahkan dengan pergeseran fokus.",
  "tidak layak": "Secara biologis & spiritual, kamu adalah keajaiban probabilitas alam semesta.",
  "gagal": "Penyelaras getaran: setiap kegagalan mendekatkanmu pada keberhasilan sejati."
};

function runBeliefScanner(text) {
  const container = document.getElementById('scanner-matches-list');
  container.innerHTML = "";

  // Reset search
  LIMITING_BELIEFS_REGEX.lastIndex = 0;
  
  const matches = [];
  let match;
  while ((match = LIMITING_BELIEFS_REGEX.exec(text)) !== null) {
    const word = match[0].toLowerCase();
    if (!matches.includes(word)) matches.push(word);
  }

  if (matches.length === 0) {
    container.innerHTML = `<p class="scanner-empty-state">Tulisanmu bersih dari getaran membatasi! Semuanya terdengar sangat positif & selaras ✨💪</p>`;
    return;
  }

  matches.forEach(word => {
    const explanation = BELIEF_EXPLANATIONS[word] || "Keyakinan membatasi ini memblokir aliran energi tinggi.";
    const card = document.createElement('div');
    card.className = "belief-alert-card";
    
    // Find a match key that represents this word closely
    let matchedKey = word;
    for (let key in BELIEF_EXPLANATIONS) {
      if (word.includes(key)) {
        matchedKey = key;
        break;
      }
    }
    
    card.innerHTML = `
      <div class="belief-phrase">"${word}"</div>
      <p class="belief-explain"><strong>Dampak:</strong> ${BELIEF_EXPLANATIONS[matchedKey] || explanation}</p>
      <button class="btn-reframe-action" data-word="${word}">✨ Reframe Kalimat</button>
    `;
    container.appendChild(card);
  });
}

// Function to automatically reframe the phrase inside scripting box
function executeLiveReframe(word) {
  const textarea = document.getElementById('scripting-textarea');
  let currentText = textarea.value;

  let replacement = "mampu";
  if (word === "tidak bisa") replacement = "bisa belajar dan mampu";
  else if (word === "takut gagal") replacement = "siap bertumbuh dari rintangan";
  else if (word === "sulit") replacement = "menantang namun menyenangkan";
  else if (word === "mustahil" || word === "tidak mungkin") replacement = "sangat mungkin terwujud";
  else if (word === "ragu") replacement = "yakin";
  else if (word === "khawatir") replacement = "tenang";
  else if (word === "tidak layak") replacement = "sangat layak menerima berkah";

  // Case-insensitive globally replaced
  const regex = new RegExp(word, 'gi');
  textarea.value = currentText.replace(regex, replacement);
  
  // Trigger scan again
  runBeliefScanner(textarea.value);
}

/* 5. Mood Tracker & Vibration SVG Chart */
function renderVibrationChart() {
  const chartWrapper = document.getElementById('vibration-chart-wrapper');
  const insightText = document.getElementById('chart-insight-text');
  
  const history = state.vibration.slice(-7); // Get last 7 checks
  if (history.length === 0) {
    chartWrapper.innerHTML = `<p class="empty-state-text">Silakan simpan energi harianmu dulu untuk melihat grafik!</p>`;
    return;
  }

  // Render beautiful interactive SVG path
  const width = 300;
  const height = 120;
  const paddingX = 30;
  const paddingY = 20;

  const pointsCount = history.length;
  const segmentWidth = pointsCount > 1 ? (width - paddingX * 2) / (pointsCount - 1) : width - paddingX * 2;

  let pathD = "";
  let circlePoints = "";
  let textLabels = "";

  history.forEach((data, index) => {
    const x = paddingX + index * segmentWidth;
    // Map energy value 1-10 to Y coordinates (10 at top, 1 at bottom)
    const y = height - paddingY - ((data.energyValue - 1) / 9) * (height - paddingY * 2);

    if (index === 0) {
      pathD += `M ${x},${y}`;
    } else {
      pathD += ` L ${x},${y}`;
    }

    circlePoints += `<circle cx="${x}" cy="${y}" r="4" fill="var(--gold)" stroke="#120720" stroke-width="2" class="chart-point" data-insight="${data.gratitude}" />`;
    textLabels += `<text x="${x}" y="${height - 5}" font-size="8" fill="var(--text-muted)" text-anchor="middle">${data.date.substring(0, 3)}</text>`;
  });

  const svgContent = `
    <svg width="100%" height="100%" viewBox="0 0 ${width} ${height}" class="vib-chart-svg">
      <!-- Grid Lines -->
      <line x1="${paddingX}" y1="${paddingY}" x2="${width - paddingX}" y2="${paddingY}" stroke="rgba(255,255,255,0.03)" stroke-dasharray="2" />
      <line x1="${paddingX}" y1="${height - paddingY}" x2="${width - paddingX}" y2="${height - paddingY}" stroke="rgba(255,255,255,0.03)" stroke-dasharray="2" />
      
      <!-- Chart Path -->
      <path d="${pathD}" fill="none" stroke="var(--gold)" stroke-width="3" stroke-linecap="round" />
      
      <!-- Circles and Days -->
      ${circlePoints}
      ${textLabels}
    </svg>
  `;

  chartWrapper.innerHTML = svgContent;

  // Add Dynamic insights
  const avg = history.reduce((acc, curr) => acc + curr.energyValue, 0) / pointsCount;
  let insight = `Vibrasi rata-rata kamu di angka ${avg.toFixed(1)}/10. Getaran energi kamu sangat selaras! ✨`;
  if (avg < 5) {
    insight = `Vibrasi rata-rata kamu drop (${avg.toFixed(1)}/10). Luangkan 2 menit di tombol 'Ragu' untuk mengisi ulang energi. 🤍`;
  } else if (avg >= 8.5) {
    insight = `Energi luar biasa (${avg.toFixed(1)}/10)! Kemungkinan sinkronisitas meningkat hari ini. Tetap waspada! 🌌`;
  }
  insightText.innerText = insight;
}

/* 6. Vision Board Image generator */
const AESTHETIC_THEMES = [
  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=300&q=80', // Beach sunset
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=300&q=80', // Mountain starry night
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=300&q=80', // Laptop workspace
  'https://images.unsplash.com/photo-1518173946687-a4c8a383392e?auto=format&fit=crop&w=300&q=80', // Serene nature forest
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=300&q=80', // Creative fitness/health
  'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=300&q=80'  // Dynamic business collaboration
];

function generateAestheticImage(prompt) {
  // Select matching image based on keywords in prompt
  const p = prompt.toLowerCase();
  let img = AESTHETIC_THEMES[0]; // default beach

  if (p.includes("gunung") || p.includes("bintang") || p.includes("camping")) {
    img = AESTHETIC_THEMES[1];
  } else if (p.includes("laptop") || p.includes("kopi") || p.includes("kerja") || p.includes("code") || p.includes("coding")) {
    img = AESTHETIC_THEMES[2];
  } else if (p.includes("hutan") || p.includes("daun") || p.includes("alam") || p.includes("segar")) {
    img = AESTHETIC_THEMES[3];
  } else if (p.includes("gym") || p.includes("sehat") || p.includes("tubuh") || p.includes("otot")) {
    img = AESTHETIC_THEMES[4];
  } else if (p.includes("sukses") || p.includes("bisnis") || p.includes("kantor") || p.includes("klien") || p.includes("tim")) {
    img = AESTHETIC_THEMES[5];
  } else {
    // Pick random to ensure variety
    img = AESTHETIC_THEMES[Math.floor(Math.random() * AESTHETIC_THEMES.length)];
  }
  return img;
}

function renderVisionBoard() {
  const grid = document.getElementById('vision-grid');
  grid.innerHTML = "";

  const savedBoards = JSON.parse(localStorage.getItem('teman_vision_board')) || [
    { text: "Laptop kerja di resort Bali, bebas finansial", img: "laptop_beach_sunset.png", tag: "KARIR" },
    { text: "Berenang santai di fajar pantai yang tenang", img: AESTHETIC_THEMES[0], tag: "KESEHATAN" }
  ];

  savedBoards.forEach((board, index) => {
    const card = document.createElement('div');
    card.className = "vision-card";
    card.innerHTML = `
      <img src="${board.img}" class="card-img-overlay" alt="${board.text}" loading="lazy">
      <div class="card-gradient"></div>
      <button class="btn-delete-vision" data-index="${index}" aria-label="Hapus Kartu">×</button>
      <div class="card-content">
        <span class="vision-tag">${board.tag}</span>
        <h4 class="vision-quote">${board.text}</h4>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addVisionCard(text) {
  const savedBoards = JSON.parse(localStorage.getItem('teman_vision_board')) || [
    { text: "Laptop kerja di resort Bali, bebas finansial", img: "laptop_beach_sunset.png", tag: "KARIR" },
    { text: "Berenang santai di fajar pantai yang tenang", img: AESTHETIC_THEMES[0], tag: "KESEHATAN" }
  ];

  const img = generateAestheticImage(text);
  
  // Categorize tags
  let tag = "MANIFESTASI";
  const p = text.toLowerCase();
  if (p.includes("kerja") || p.includes("laptop") || p.includes("bisnis") || p.includes("uang")) tag = "KELIMPAHAN";
  else if (p.includes("sehat") || p.includes("gym") || p.includes("diet") || p.includes("tubuh")) tag = "KESEHATAN";
  else if (p.includes("cinta") || p.includes("nikah") || p.includes("pasangan") || p.includes("teman")) tag = "ASMARA & SOSIAL";
  else if (p.includes("tuhan") || p.includes("doa") || p.includes("meditasi")) tag = "SPIRITUAL";

  savedBoards.push({ text, img, tag });
  localStorage.setItem('teman_vision_board', JSON.stringify(savedBoards));
  renderVisionBoard();
}

function deleteVisionCard(index) {
  const savedBoards = JSON.parse(localStorage.getItem('teman_vision_board')) || [];
  savedBoards.splice(index, 1);
  localStorage.setItem('teman_vision_board', JSON.stringify(savedBoards));
  renderVisionBoard();
}

/* 7. AI Coach Chat Window */
const COACH_MOCK_REPLIES = [
  "Wah, menarik banget impianmu ini! Menyelaraskan getaran kelimpahan dimulai dengan meyakini bahwa kamu berhak menerimanya. Apa 1 rintangan kecil pikiran yang paling sering mengganggumu saat ini? ✨",
  "Wajar banget merasa cemas. Rasa takut adalah pelindung biologis otak. Mari kita reframe: 'Ketakutan ini adalah pertanda jiwaku siap bertumbuh melebihi zona nyamanku.' Yuk, ambil napas dalam-dalam. 🤍",
  "Semesta itu merespon getaran emosimu, bukan sekadar kata-katamu. Cobalah bayangkan perasaan gembira yang luar biasa saat impianmu itu terwujud sekarang. Bisakah kamu merasakannya? 😍",
  "Langkah kecil fisik mengalahkan seribu visualisasi pasif. Ingat rumus manifestasi kita: 40% energi penyelarasan + 60% tindakan nyata yang terarah. Apa satu tindakan kecil yang bisa kamu ambil hari ini? 🚀"
];

let mockReplyIndex = 0;

async function sendCoachMessage(text) {
  const chatBox = document.getElementById('coach-chat-box');

  // 1. Append User Bubble
  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  const userBubble = document.createElement('div');
  userBubble.className = "chat-bubble user";
  userBubble.innerHTML = `
    <div class="bubble-sender">Kamu 👤</div>
    <div class="bubble-text">${text}</div>
    <span class="bubble-time">${timeStr}</span>
  `;
  chatBox.appendChild(userBubble);
  chatBox.scrollTop = chatBox.scrollHeight;

  // 2. Append Coach Typing Indicator
  const typingBubble = document.createElement('div');
  typingBubble.className = "chat-bubble coach";
  typingBubble.id = "coach-typing";
  typingBubble.innerHTML = `
    <div class="bubble-sender">Teman Manifestasi ✨</div>
    <div class="bubble-text">Ketik... 🌌</div>
  `;
  chatBox.appendChild(typingBubble);
  chatBox.scrollTop = chatBox.scrollHeight;

  let replyText = "";

  // 3. Dual-mode AI Response Generation
  if (state.settings.geminiKey) {
    try {
      const systemPrompt = `Kamu adalah Teman Manifestasi, seorang coach spiritual modern, ahli psikologi positif, dan sahabat penuh empati yang memahami Law of Attraction (LoA). 
Gaya bahasa: Indonesia yang hangat, akrab ("kamu & aku"), suportif, tidak pernah kaku (seperti robot), dan menggunakan emoji bintang/cahaya secara alami. 
Peranmu: mendengarkan keluh kesah, memecah keyakinan buruk (limiting belief), mengarahkan ritual kecil, serta menyemangati aksi nyata (reality check).`;
      replyText = await callGemini(systemPrompt, text);
    } catch (e) {
      console.warn("Koneksi chat live AI gagal, beralih ke mock-reply:", e);
    }
  }

  if (!replyText) {
    // Simulated chat sequence delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    replyText = COACH_MOCK_REPLIES[mockReplyIndex];
    mockReplyIndex = (mockReplyIndex + 1) % COACH_MOCK_REPLIES.length;
  }

  // 4. Swap typing indicator with real reply bubble
  chatBox.removeChild(typingBubble);

  const coachBubble = document.createElement('div');
  coachBubble.className = "chat-bubble coach";
  coachBubble.innerHTML = `
    <div class="bubble-sender">Teman Manifestasi ✨</div>
    <div class="bubble-text">${replyText}</div>
    <span class="bubble-time">${timeStr}</span>
  `;
  chatBox.appendChild(coachBubble);
  chatBox.scrollTop = chatBox.scrollHeight;
}

/* 8. Evidence Log Module */
function renderEvidenceView() {
  const container = document.getElementById('evidence-list-container');
  
  if (state.evidence.length === 0) {
    container.innerHTML = `
      <p class="empty-state-text text-center w-full pad-lg" id="evidence-empty-state">Belum ada tanda sinkronisitas yang kamu catat. Semesta berkomunikasi dengan halus, perhatikan sekitarmu! ✨🔎</p>
    `;
    return;
  }

  container.innerHTML = "";
  state.evidence.forEach(item => {
    const card = document.createElement('article');
    card.className = "glass-card evidence-log-card";
    card.innerHTML = `
      <div>
        <div class="ev-card-header">
          <span class="ev-date">${item.date}</span>
          <span class="badge-evidence">${item.type}</span>
        </div>
        <p class="ev-desc">${item.text}</p>
      </div>
      <p class="ev-validation">${item.aiResponse}</p>
    `;
    container.appendChild(card);
  });
}

function renderEvidenceQuickView() {
  const container = document.getElementById('quick-evidence-list');
  if (state.evidence.length === 0) {
    container.innerHTML = `<p class="empty-state-text">Belum ada tanda tercatat hari ini. Tetap waspada terhadap pesan semesta ✨</p>`;
    return;
  }

  container.innerHTML = "";
  // Take last 2 signs
  const recent = state.evidence.slice(-2).reverse();
  recent.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = "quick-evidence-item";
    itemEl.innerHTML = `
      <span class="ev-text">${item.text}</span>
      <span class="badge-evidence">${item.type.substring(0, 5)}...</span>
    `;
    container.appendChild(itemEl);
  });
}

async function addEvidence(text, type) {
  const now = new Date();
  const dateStr = `${now.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][now.getMonth()]} ${now.getFullYear()}`;
  
  let validation = "Menakjubkan! Ini tanda sinkronisitas yang membuktikan energimu selaras dengan impianmu. ✨";
  
  // Real API if available
  if (state.settings.geminiKey) {
    try {
      const systemPrompt = `Kamu adalah Teman Manifestasi. Validasi tanda semesta / kebetulan (sinkronisitas) yang dicatat user dengan perspektif LoA dan psikologi positif. Berikan penjelasan singkat, mystis namun logis, maks 2 kalimat dalam Bahasa Indonesia yang akrab ("kamu & aku").`;
      validation = await callGemini(systemPrompt, `Tipe Tanda: ${type}\nKejadian: ${text}`);
    } catch (e) {
      console.warn("Failed live validation, falling back to smart simulation.");
    }
  } else {
    // High-quality mock validation based on type
    if (type === "Angel Number") {
      validation = "Ini sinkronisitas nomor malaikat! Semesta memberitahumu bahwa fokus pikiranmu sedang didengar kuat. ✨";
    } else if (type === "Intuitive Hit") {
      validation = "Intuisimu tajam! Ini pertanda koneksi bawah sadarmu dengan alam semesta sedang sangat aktif dan sinkron. 🌌";
    } else if (type === "Happy Coincidence") {
      validation = "Tidak ada kebetulan mutlak! Pikiran magnetismu sedang menarik realitas ini mendekat kepadamu secara nyata. 💫";
    }
  }

  const newItem = {
    id: `ev-${Date.now()}`,
    date: dateStr,
    text,
    type,
    aiResponse: validation
  };

  state.evidence.push(newItem);
  saveState();
  
  // Re-render
  renderEvidenceView();
  renderDashboard();
}

/* 9. Emergency Doubt Modal Breathing logic */
let breathingTimer = null;
let breathingPhase = 0; // 0: inhale, 1: hold, 2: exhale

function startEmergencyBreathing() {
  const circle = document.getElementById('breathing-circle');
  const instruction = document.getElementById('breathing-text');
  
  const runCycle = () => {
    if (breathingPhase === 0) {
      // Tarik Napas (4s)
      circle.style.transform = "scale(2.2)";
      instruction.innerText = "Tarik Napas... 🌬️";
      breathingPhase = 1;
      breathingTimer = setTimeout(runCycle, 4000);
    } else if (breathingPhase === 1) {
      // Tahan Napas (4s)
      instruction.innerText = "Tahan Napas... 🧘";
      breathingPhase = 2;
      breathingTimer = setTimeout(runCycle, 4000);
    } else {
      // Hembuskan Napas (4s)
      circle.style.transform = "scale(1)";
      instruction.innerText = "Hembuskan... 🌊";
      breathingPhase = 0;
      breathingTimer = setTimeout(runCycle, 4000);
    }
  };

  breathingPhase = 0;
  runCycle();
}

function stopEmergencyBreathing() {
  if (breathingTimer) {
    clearTimeout(breathingTimer);
    breathingTimer = null;
  }
}

/* ==========================================================================
   VIEW ROUTER SYSTEM
   ========================================================================== */

function navigateToView(viewId) {
  // Hide all sections
  document.querySelectorAll('.viewport-section').forEach(section => {
    section.classList.remove('active');
  });

  // Reveal selected section
  const target = document.getElementById(`view-${viewId}`);
  if (target) {
    target.classList.add('active');
  }

  // Deactivate all nav buttons, activate selected
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-view') === viewId) {
      btn.classList.add('active');
    }
  });

  // Update Header Title
  const titles = {
    dashboard: "Dashboard Manifestasi",
    blueprint: "Manifestation Blueprint",
    journal: "Future Scripting Journal",
    vision: "Digital Vision Board",
    coach: "AI Manifestation Coach Chat",
    evidence: "Evidence Log"
  };
  
  document.getElementById('view-title').innerText = titles[viewId] || "Teman Manifestasi";
  
  // Specific view loaders
  if (viewId === 'dashboard') renderDashboard();
  if (viewId === 'blueprint') renderBlueprintView();
  if (viewId === 'journal') {
    // focus scripting text area
    document.getElementById('scripting-textarea').focus();
  }
  if (viewId === 'vision') renderVisionBoard();
  if (viewId === 'evidence') renderEvidenceView();
}

/* ==========================================================================
   THEME SWITCHING & GLOBAL DATA RESET
   ========================================================================== */

function switchTheme(themeName) {
  // Remove all theme classes
  document.body.className = "";
  document.body.classList.add(`theme-${themeName}`);
  
  // Update state and storage
  state.settings.theme = `theme-${themeName}`;
  saveState();

  // Update theme button visuals
  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.getAttribute('data-theme') === themeName) {
      btn.classList.add('active');
    }
  });
}

function resetAllData() {
  const conf = confirm("Apakah kamu yakin ingin menghapus seluruh data blueprint, jurnal, dan vibration history? Tindakan ini tidak bisa dibatalkan.");
  if (conf) {
    localStorage.removeItem(APP_STORAGE_KEY);
    localStorage.removeItem('teman_vision_board');
    location.reload();
  }
}

/* ==========================================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Load local settings
  loadState();

  // Check Onboarding completion
  if (!state.user.onboardingCompleted) {
    openModal('onboarding-modal');
  } else {
    // Welcome existing Manifestor
    document.getElementById('user-greeting').innerText = `Halo, ${state.user.name} ✨`;
    renderDashboard();
    renderBlueprintView();
  }

  // Load Saved Theme
  if (state.settings.theme) {
    const rawName = state.settings.theme.replace('theme-', '');
    switchTheme(rawName);
  }

  // Initialize live API indicator status
  const apiStatus = document.getElementById('api-status-text');
  const apiKeyField = document.getElementById('gemini-key-input');
  if (state.settings.geminiKey) {
    apiStatus.className = "api-status-badge active";
    apiStatus.innerText = "Koneksi Gemini AI Aktif 🚀";
    apiKeyField.value = state.settings.geminiKey;
  }

  /* --- Navigation router clicks --- */
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const viewId = btn.getAttribute('data-view');
      navigateToView(viewId);
    });
  });

  /* --- Ambient Audio Controls --- */
  document.getElementById('ambient-toggle').addEventListener('click', () => {
    if (isAudioPlaying) {
      stop432HzAmbient();
    } else {
      start432HzAmbient();
    }
  });

  document.getElementById('ambient-volume').addEventListener('input', (e) => {
    updateAmbientVolume(parseFloat(e.target.value));
  });

  /* --- Onboarding Wizard Steps --- */
  document.querySelectorAll('.onb-next-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextStep = btn.getAttribute('data-next');
      
      // Validation check before moving forward
      if (nextStep === "2") {
        const name = document.getElementById('onb-name-input').value.trim();
        if (!name) { alert("Masukkan namamu terlebih dahulu."); return; }
      } else if (nextStep === "3") {
        const goal = document.getElementById('onb-goal-input').value.trim();
        if (!goal) { alert("Masukkan impian terbesarmu."); return; }
      } else if (nextStep === "4") {
        const why = document.getElementById('onb-why-input').value.trim();
        if (!why) { alert("Ceritakan alasan mengapa goal ini penting."); return; }
      }
      
      // Move views
      document.querySelectorAll('.onboarding-step-view').forEach(view => view.classList.remove('active'));
      document.getElementById(`onb-step-${nextStep}`).classList.add('active');

      // Update dots
      document.querySelectorAll('.onb-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index + 1 === parseInt(nextStep));
      });
    });
  });

  document.querySelectorAll('.onb-back-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const prevStep = btn.getAttribute('data-prev');
      document.querySelectorAll('.onboarding-step-view').forEach(view => view.classList.remove('active'));
      document.getElementById(`onb-step-${prevStep}`).classList.add('active');

      document.querySelectorAll('.onb-dot').forEach((dot, index) => {
        dot.classList.toggle('active', index + 1 === parseInt(prevStep));
      });
    });
  });

  // Blueprint submission triggers blueprint AI generation
  document.getElementById('onb-submit-blueprint').addEventListener('click', () => {
    const name = document.getElementById('onb-name-input').value.trim();
    const goal = document.getElementById('onb-goal-input').value.trim();
    const why = document.getElementById('onb-why-input').value.trim();
    const fear = document.getElementById('onb-fear-input').value.trim();
    
    generateBlueprint(name, goal, why, fear);
  });

  // Restart Onboarding triggers relaunching modal
  document.getElementById('reboot-blueprint-btn').addEventListener('click', () => {
    document.getElementById('onb-name-input').value = state.user.name;
    document.getElementById('onb-goal-input').value = state.blueprint?.goal || "";
    document.getElementById('onb-why-input').value = state.blueprint?.why || "";
    document.getElementById('onb-fear-input').value = state.blueprint?.fear || "";
    
    // reset steps
    document.querySelectorAll('.onboarding-step-view').forEach(view => view.classList.remove('active'));
    document.getElementById('onb-step-1').classList.add('active');
    document.querySelectorAll('.onb-dot').forEach((dot, i) => dot.classList.toggle('active', i === 0));
    
    openModal('onboarding-modal');
  });

  /* --- Voice Affirmations Click --- */
  document.getElementById('voice-affirmation-btn').addEventListener('click', () => {
    const quote = document.getElementById('daily-affirmation-text').innerText;
    speakAffirmation(quote);
  });

  document.getElementById('refresh-affirmation-btn').addEventListener('click', () => {
    if (state.blueprint) {
      const newAffs = [
        `"Aku adalah penarik kesuksesan, dan alam semesta bekerja membantuku merealisasikan: ${state.blueprint.goal}"`,
        `"Setiap hari kelimpahan mengalir deras ke hidupku, dan keyakinan burukku telah bertransformasi menjadi kekuatan nyata."`,
        `"Aku melepaskan segala keraguan dan melangkah masuk ke gerbang mimpiku dengan keberanian."`,
        state.blueprint.affirmation
      ];
      // Select random different one
      const current = document.getElementById('daily-affirmation-text').innerText;
      let selected = newAffs[Math.floor(Math.random() * newAffs.length)];
      if (selected === current) selected = newAffs[(newAffs.indexOf(selected) + 1) % newAffs.length];
      
      document.getElementById('daily-affirmation-text').innerText = selected;
    }
  });

  /* --- Micro action check --- */
  document.getElementById('micro-action-checkbox').addEventListener('change', (e) => {
    const celeb = document.getElementById('action-completed-msg');
    if (e.target.checked) {
      celeb.style.display = 'block';
      // Play a little crystal chime noise
      if (audioCtx || window.AudioContext) {
        const tempCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
        const osc = tempCtx.createOscillator();
        const gain = tempCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(880, tempCtx.currentTime); // high chime A5
        osc.frequency.exponentialRampToValueAtTime(1320, tempCtx.currentTime + 0.1); // glide
        gain.gain.setValueAtTime(0.1, tempCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, tempCtx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(tempCtx.destination);
        osc.start();
        osc.stop(tempCtx.currentTime + 0.6);
      }
    } else {
      celeb.style.display = 'none';
    }
  });

  /* --- Vibration Tracker Form --- */
  document.querySelectorAll('.vib-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vib-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  document.getElementById('mood-checkin-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const activeBtn = document.querySelector('.vib-btn.active');
    const energyValue = activeBtn ? parseInt(activeBtn.getAttribute('data-val')) : 8;
    const gratitudeText = document.getElementById('gratitude-input').value.trim();

    if (!gratitudeText) return;

    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const now = new Date();
    const dayName = days[now.getDay()];

    const newVibe = {
      date: dayName,
      energyValue,
      gratitude: gratitudeText
    };

    state.vibration.push(newVibe);
    saveState();
    
    // Clear & Re-render
    document.getElementById('gratitude-input').value = "";
    renderDashboard();
    
    alert("Energi harianmu berhasil direkam semesta! Tetap pertahankan vibrasi tinggi kamu. ✨💫");
  });

  /* --- Future Scripting Editor & belief scanner trigger --- */
  const journalInput = document.getElementById('scripting-textarea');
  journalInput.addEventListener('input', (e) => {
    runBeliefScanner(e.target.value);
  });

  // Handle reframe click inside scanner sidebar
  document.getElementById('scanner-matches-list').addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-reframe-action')) {
      const word = e.target.getAttribute('data-word');
      executeLiveReframe(word);
    }
  });

  document.getElementById('save-script-btn').addEventListener('click', () => {
    const text = journalInput.value.trim();
    if (!text) { alert("Tuliskan skenario masa depanmu dulu sebelum menyimpan."); return; }

    const entry = {
      date: new Date().toLocaleDateString('id-ID'),
      text: text,
      beliefsCount: document.querySelectorAll('.belief-alert-card').length
    };

    state.journal.push(entry);
    saveState();

    alert("Lembaran jurnal jiwamu berhasil diamankan. Impianmu sedang menuju kepadamu! ✍️✨");
  });

  document.getElementById('clear-script-btn').addEventListener('click', () => {
    journalInput.value = "";
    runBeliefScanner("");
  });

  // Prompt chips clicks
  document.getElementById('btn-prompt-1').addEventListener('click', () => {
    journalInput.value = "Hari ini aku bangun dengan perasaan sangat damai dan bahagia. Segala kerja keras dan visualisasiku membuahkan hasil luar biasa...";
    journalInput.focus();
    runBeliefScanner(journalInput.value);
  });
  document.getElementById('btn-prompt-2').addEventListener('click', () => {
    journalInput.value = "Aku membuka aplikasi M-Banking dan tersentak kaget melihat angka saldo tabunganku bertambah drastis berkali lipat secara ajaib...";
    journalInput.focus();
    runBeliefScanner(journalInput.value);
  });
  document.getElementById('btn-prompt-3').addEventListener('click', () => {
    journalInput.value = "Semua sahabat, rekan, dan keluarga mengucapkan selamat atas pencapaian impianku. Mereka bangga melihat kemandirian dan kesuksesanku...";
    journalInput.focus();
    runBeliefScanner(journalInput.value);
  });

  /* --- Vision Board Submission --- */
  document.getElementById('vision-board-container').addEventListener('click', (e) => {
    if (e.target.classList.contains('btn-delete-vision')) {
      const idx = parseInt(e.target.getAttribute('data-index'));
      deleteVisionCard(idx);
    }
  });

  document.getElementById('vision-generator-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('vision-text-input');
    const text = input.value.trim();
    if (!text) return;
    
    // Add visual loading state
    const grid = document.getElementById('vision-grid');
    const loadCard = document.createElement('div');
    loadCard.className = "vision-card skeleton";
    loadCard.innerHTML = `<p class="badge-gold">Generating...</p>`;
    grid.appendChild(loadCard);

    setTimeout(() => {
      addVisionCard(text);
      input.value = "";
    }, 1000);
  });

  /* --- Coach Chat Window Clicks --- */
  document.getElementById('coach-chat-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('coach-chat-input');
    const text = input.value.trim();
    if (!text) return;
    
    sendCoachMessage(text);
    input.value = "";
  });

  // Suggestion chips inside coach window
  document.querySelectorAll('.chat-suggestion-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const text = chip.getAttribute('data-val') || chip.getAttribute('data-msg');
      sendCoachMessage(text);
    });
  });

  /* --- Evidence Log Popover triggers --- */
  document.getElementById('evidence-add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const text = document.getElementById('evidence-desc-input').value.trim();
    const type = document.getElementById('evidence-type-select').value;
    if (!text) return;
    
    addEvidence(text, type);
    
    document.getElementById('evidence-desc-input').value = "";
    // Natively close popover using target popover trigger
    document.getElementById('evidence-popover').hidePopover();
  });

  document.getElementById('go-to-evidence-btn').addEventListener('click', () => {
    navigateToView('evidence');
  });

  /* --- Settings API & Theme Switchers --- */
  document.getElementById('gemini-key-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const key = document.getElementById('gemini-key-input').value.trim();
    
    state.settings.geminiKey = key;
    saveState();

    if (key) {
      apiStatus.className = "api-status-badge active";
      apiStatus.innerText = "Koneksi Gemini AI Aktif 🚀";
      alert("API Key disimpan aman secara lokal. Live AI Core diaktifkan!");
    } else {
      apiStatus.className = "api-status-badge inactive";
      apiStatus.innerText = "Simulated Engine Aktif";
    }
  });

  document.getElementById('btn-delete-key').addEventListener('click', () => {
    document.getElementById('gemini-key-input').value = "";
    state.settings.geminiKey = "";
    saveState();
    apiStatus.className = "api-status-badge inactive";
    apiStatus.innerText = "Simulated Engine Aktif";
    alert("API Key dihapus. Beralih ke Simulated Engine bawaan.");
  });

  document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const th = btn.getAttribute('data-theme');
      switchTheme(th);
    });
  });

  document.getElementById('reset-all-data-btn').addEventListener('click', resetAllData);

  /* --- Emergency Doubt Modal triggers --- */
  document.getElementById('emergency-doubt-btn').addEventListener('click', () => {
    openModal('doubt-dialog');
    startEmergencyBreathing();
    // Soft single frequency chime when doubts modal is opened
    if (audioCtx || window.AudioContext) {
      const tempCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = tempCtx.createOscillator();
      const gain = tempCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(528, tempCtx.currentTime); // Solfeggio 528Hz Transformation chime
      gain.gain.setValueAtTime(0.08, tempCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, tempCtx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(tempCtx.destination);
      osc.start();
      osc.stop(tempCtx.currentTime + 1.3);
    }
  });

  document.getElementById('close-doubt-btn').addEventListener('click', () => {
    closeModal('doubt-dialog');
    stopEmergencyBreathing();
  });

  document.getElementById('doubt-done-btn').addEventListener('click', () => {
    closeModal('doubt-dialog');
    stopEmergencyBreathing();
  });

  // Close modals when clicking on the dark overlay background
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      // Only close if click is directly on the overlay (not on modal content)
      if (e.target === overlay) {
        closeModal(overlay.id);
        if (overlay.id === 'doubt-dialog') stopEmergencyBreathing();
      }
    });
  });

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(overlay => {
        // Don't allow closing onboarding until complete
        if (overlay.id === 'onboarding-modal' && !state.user.onboardingCompleted) return;
        closeModal(overlay.id);
        if (overlay.id === 'doubt-dialog') stopEmergencyBreathing();
      });
    }
  });

  // Re-sync dashboard on view clicks
  document.getElementById('go-to-evidence-btn').addEventListener('click', () => navigateToView('evidence'));
});
