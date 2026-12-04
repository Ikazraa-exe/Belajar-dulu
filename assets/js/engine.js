import { TWK_BANK } from './bank-twk.js';
import { buildTiuSessionQuestions } from './bank-tiu.js';
import { TKP_BANK } from './bank-tkp.js';

const STORAGE_RECENT_KEY = 'belajar_dulu_recent_ids_v1';
const STORAGE_ACTIVE_SESSION_KEY = 'belajar_dulu_active_session_v1';

export const TRACK_CONFIGS = {
  umum: {
    id: 'umum',
    label: 'Kebutuhan Formasi Umum',
    durationSeconds: 100 * 60,
    durationLabel: '100 Menit',
    mode: 'per_subtest',
    twkMin: 65,
    tiuMin: 80,
    tkpMin: 166,
    cumulativeMin: null
  },
  cumlaude: {
    id: 'cumlaude',
    label: 'Cum Laude & Diaspora',
    durationSeconds: 100 * 60,
    durationLabel: '100 Menit',
    mode: 'cumulative',
    twkMin: null,
    tiuMin: 85,
    tkpMin: null,
    cumulativeMin: 311
  },
  disabilitas_umum: {
    id: 'disabilitas_umum',
    label: 'Disabilitas & Putra/Putri Papua',
    durationSeconds: 100 * 60,
    durationLabel: '100 Menit',
    mode: 'cumulative',
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    cumulativeMin: 286
  },
  disabilitas_netra: {
    id: 'disabilitas_netra',
    label: 'Disabilitas Sensorik Netra',
    durationSeconds: 130 * 60,
    durationLabel: '130 Menit',
    mode: 'cumulative',
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    cumulativeMin: 286
  }
};

function cryptoRandInt(maxExclusive) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return arr[0] % maxExclusive;
}

export function secureShuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = cryptoRandInt(i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function extractLeadingNumber(text) {
  if (typeof text !== 'string') return null;
  const match = text.trim().match(/^(-?\d+(?:[.,]\d+)?)/);
  if (!match) return null;
  return Number(match[1].replace(',', '.'));
}

function isMonotonicNumeric(options, getLabel) {
  const nums = options.map((opt) => extractLeadingNumber(getLabel(opt)));
  if (nums.some((n) => n === null || Number.isNaN(n))) return false;
  let asc = true;
  let desc = true;
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < nums[i - 1]) asc = false;
    if (nums[i] > nums[i - 1]) desc = false;
  }
  return asc || desc;
}

/**
 * Mengacak opsi pilihan ganda A-E dan memastikan opsi numerik tidak berurutan naik/turun.
 */
function shuffleQuestionOptions(question) {
  const letters = ['A', 'B', 'C', 'D', 'E'];

  if (question.category === 'TKP') {
    const shuffled = secureShuffle(question.options);
    return {
      ...question,
      options: shuffled.map((opt, idx) => ({
        letter: letters[idx],
        text: opt.text,
        score: opt.score
      }))
    };
  }

  if (question.isFiguralOptions) {
    const shuffled = secureShuffle(question.options);
    const normalized = shuffled.map((opt, idx) => ({
      letter: letters[idx],
      text: opt.text,
      html: opt.html,
      isCorrect: opt.key === question.answer
    }));
    const correctOpt = normalized.find((o) => o.isCorrect);
    return {
      ...question,
      options: normalized,
      correctLetter: correctOpt ? correctOpt.letter : 'A'
    };
  }

  // Soal teks/numerik TWK & TIU
  let shuffled = secureShuffle(question.options);
  let guard = 0;
  while (guard < 12 && isMonotonicNumeric(shuffled, (o) => o)) {
    shuffled = secureShuffle(question.options);
    guard++;
  }

  const normalized = shuffled.map((text, idx) => ({
    letter: letters[idx],
    text,
    isCorrect: text === question.answer
  }));
  const correctOpt = normalized.find((o) => o.isCorrect);

  return {
    ...question,
    options: normalized,
    correctLetter: correctOpt ? correctOpt.letter : 'A'
  };
}

function loadRecentIds() {
  try {
    const raw = localStorage.getItem(STORAGE_RECENT_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed) : new Set();
  } catch {
    return new Set();
  }
}

function saveRecentIds(ids) {
  try {
    localStorage.setItem(STORAGE_RECENT_KEY, JSON.stringify([...ids].slice(-160)));
  } catch {
    // Abaikan jika storage terbatas
  }
}

/**
 * Menandai bahwa tab ditutup / sesi ditinggalkan sebelum selesai.
 * Mengakibatkan seluruh progres dibersihkan dan sesi berikutnya mendapat paket acak baru.
 */
export function markSessionActive(active) {
  try {
    if (active) {
      localStorage.setItem(STORAGE_ACTIVE_SESSION_KEY, String(Date.now()));
    } else {
      localStorage.removeItem(STORAGE_ACTIVE_SESSION_KEY);
    }
  } catch {
    // Abaikan
  }
}

export function checkAndClearInterruptedSession() {
  try {
    const wasInterrupted = Boolean(localStorage.getItem(STORAGE_ACTIVE_SESSION_KEY));
    if (wasInterrupted) {
      localStorage.removeItem(STORAGE_ACTIVE_SESSION_KEY);
    }
    return wasInterrupted;
  } catch {
    return false;
  }
}

/**
 * Mengambil soal secara terstratifikasi per subtopik, memprioritaskan ID yang belum muncul.
 */
function pickStratified(bank, groupField, perGroupCounts, totalTarget, recentSet) {
  const groups = new Map();
  for (const q of bank) {
    const key = q[groupField];
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(q);
  }

  const picked = [];
  const pickedIds = new Set();

  for (const [key, list] of groups.entries()) {
    const quota = perGroupCounts[key] ?? Math.floor(totalTarget / groups.size);
    const unseen = secureShuffle(list.filter((q) => !recentSet.has(q.id)));
    const seen = secureShuffle(list.filter((q) => recentSet.has(q.id)));
    const ordered = [...unseen, ...seen].slice(0, quota);
    for (const q of ordered) {
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  if (picked.length < totalTarget) {
    const remaining = secureShuffle(bank.filter((q) => !pickedIds.has(q.id)));
    const unseenRem = remaining.filter((q) => !recentSet.has(q.id));
    const seenRem = remaining.filter((q) => recentSet.has(q.id));
    for (const q of [...unseenRem, ...seenRem]) {
      if (picked.length >= totalTarget) break;
      picked.push(q);
      pickedIds.add(q.id);
    }
  }

  return secureShuffle(picked).slice(0, totalTarget);
}

/**
 * Membangun 110 soal SKD (30 TWK, 35 TIU, 45 TKP) yang sepenuhnya acak dan unik per sesi.
 */
export function generateExamPacket() {
  const recentIds = loadRecentIds();

  const twkRaw = pickStratified(
    TWK_BANK,
    'subtopic',
    {
      Nasionalisme: 6,
      Integritas: 6,
      'Bela Negara': 6,
      'Empat Konsensus Kebangsaan': 6,
      'Bahasa Indonesia': 6
    },
    30,
    recentIds
  );

  const tiuRaw = secureShuffle(buildTiuSessionQuestions(recentIds));

  const tkpRaw = pickStratified(
    TKP_BANK,
    'subtopic',
    {
      'Pelayanan Publik': 8,
      'Sosial Budaya': 8,
      Profesionalisme: 8,
      'Jejaring Kerja': 7,
      'Adaptasi TIK': 7,
      'Anti Radikalisme': 7
    },
    45,
    recentIds
  );

  // Urutan bagian resmi CAT SKD (TWK -> TIU -> TKP), namun soal di dalam tiap subtes acak
  // serta seluruh pilihan ganda A-E acak.
  const combined = [...twkRaw, ...tiuRaw, ...tkpRaw].map((q, index) => ({
    ...shuffleQuestionOptions(q),
    number: index + 1
  }));

  // Simpan ID statis yang baru dipakai agar percobaan berikutnya memprioritaskan soal berbeda
  const nextRecent = new Set();
  for (const q of combined) {
    if (q.id.startsWith('twk-') || q.id.startsWith('tiu-verb-') || q.id.startsWith('tkp-')) {
      nextRecent.add(q.id);
    }
  }
  saveRecentIds(nextRecent);

  return combined;
}

/**
 * Menghasilkan paket latihan fokus (10/15/25 soal) per kategori atau campuran.
 */
export function generatePracticePacket(category = 'all', count = 10) {
  const recentIds = loadRecentIds();
  const safeCount = Math.max(5, Math.min(45, Number(count) || 10));
  let pool = [];

  if (category === 'TWK') {
    pool = secureShuffle(TWK_BANK).slice(0, safeCount);
  } else if (category === 'TIU') {
    pool = secureShuffle(buildTiuSessionQuestions(recentIds)).slice(0, safeCount);
  } else if (category === 'TKP') {
    pool = secureShuffle(TKP_BANK).slice(0, safeCount);
  } else {
    const twkCount = Math.round(safeCount * 0.3);
    const tiuCount = Math.round(safeCount * 0.3);
    const tkpCount = Math.max(1, safeCount - twkCount - tiuCount);
    pool = [
      ...secureShuffle(TWK_BANK).slice(0, twkCount),
      ...secureShuffle(buildTiuSessionQuestions(recentIds)).slice(0, tiuCount),
      ...secureShuffle(TKP_BANK).slice(0, tkpCount)
    ];
  }

  return pool.map((q, index) => ({
    ...shuffleQuestionOptions(q),
    number: index + 1
  }));
}

/**
 * Menghitung skor SKD dan status ambang batas KepmenPANRB Nomor 674 Tahun 2026.
 */
export function evaluateExamResults(questions, answersMap, trackId) {
  const track = TRACK_CONFIGS[trackId] || TRACK_CONFIGS.umum;

  const stats = {
    TWK: { score: 0, max: 150, correct: 0, wrong: 0, empty: 0, total: 30 },
    TIU: { score: 0, max: 175, correct: 0, wrong: 0, empty: 0, total: 35 },
    TKP: { score: 0, max: 225, answered: 0, empty: 0, total: 45 }
  };

  const reviewItems = questions.map((q) => {
    const selectedLetter = answersMap.get(q.number) || null;
    const selectedOpt = selectedLetter
      ? q.options.find((o) => o.letter === selectedLetter) || null
      : null;

    let earned = 0;
    let status = 'empty';

    if (q.category === 'TWK' || q.category === 'TIU') {
      if (!selectedOpt) {
        stats[q.category].empty++;
        status = 'empty';
      } else if (selectedOpt.isCorrect) {
        earned = 5;
        stats[q.category].score += 5;
        stats[q.category].correct++;
        status = 'correct';
      } else {
        stats[q.category].wrong++;
        status = 'wrong';
      }
    } else {
      // TKP: semua opsi bernilai 1-5, kosong = 0
      if (!selectedOpt) {
        stats.TKP.empty++;
        status = 'empty';
      } else {
        earned = selectedOpt.score;
        stats.TKP.score += earned;
        stats.TKP.answered++;
        status = earned === 5 ? 'optimal' : 'partial';
      }
    }

    return {
      question: q,
      selectedLetter,
      selectedOpt,
      earned,
      status
    };
  });

  const totalScore = stats.TWK.score + stats.TIU.score + stats.TKP.score;

  let passed = false;
  let twkPassed = true;
  let tiuPassed = true;
  let tkpPassed = true;
  let cumulativePassed = true;

  if (track.mode === 'per_subtest') {
    twkPassed = stats.TWK.score >= track.twkMin;
    tiuPassed = stats.TIU.score >= track.tiuMin;
    tkpPassed = stats.TKP.score >= track.tkpMin;
    passed = twkPassed && tiuPassed && tkpPassed;
  } else {
    tiuPassed = stats.TIU.score >= track.tiuMin;
    cumulativePassed = totalScore >= track.cumulativeMin;
    passed = tiuPassed && cumulativePassed;
  }

  return {
    track,
    stats,
    totalScore,
    passed,
    twkPassed,
    tiuPassed,
    tkpPassed,
    cumulativePassed,
    reviewItems,
    weaknessAnalysis: analyzeWeaknesses(reviewItems, stats, track, {
      twkPassed,
      tiuPassed,
      tkpPassed,
      cumulativePassed,
      totalScore
    })
  };
}

const SUBTOPIC_STUDY_TIPS = {
  // TWK
  'Nasionalisme': 'Pelajari konsep wawasan nusantara, Bhinneka Tunggal Ika, nasionalisme sipil, serta peran tokoh pergerakan nasional dalam menjaga persatuan bangsa.',
  'Integritas': 'Perdalam nilai antikorupsi (jujur, tanggung jawab, disiplin, adil), kode etik ASN, serta studi kasus konflik kepentingan dan gratifikasi.',
  'Bela Negara': 'Pahami 5 nilai dasar bela negara, sistem pertahanan semesta (Sishankamrata), serta implementasi bela negara sesuai profesi non-militer.',
  'Empat Konsensus Kebangsaan': 'Tinjau ulang pengamalan butir Pancasila (sila 1–5), pasal kunci UUD 1945 beserta amandemennya, prinsip NKRI, dan makna Bhinneka Tunggal Ika.',
  'Bahasa Indonesia': 'Latih ketelitian ejaan EYD V (huruf kapital, kata baku, tanda baca), struktur kalimat efektif, dan teknik menentukan ide pokok paragraf.',

  // TIU
  'Verbal - Silogisme': 'Latih hukum penarikan kesimpulan (modus ponens, modus tollens, silogisme) dan hindari jebakan pernyataan "sebagian/beberapa" versus "semua".',
  'Verbal - Analogi': 'Rumuskan kalimat hubungan yang spesifik antar-kata (fungsi, sebab-akibat, bagian-keseluruhan, urutan) sebelum mencocokkan dengan opsi jawaban.',
  'Verbal - Penalaran Induktif': 'Fokus memilih kesimpulan yang pasti benar sesuai fakta pada teks tanpa menambahkan asumsi di luar informasi yang tertulis.',
  'Verbal - Analitis': 'Gunakan sketsa tabel, garis urutan, atau simbol syarat (<, >, ≠) saat membaca soal posisi duduk, jadwal, maupun pemeringkatan.',
  'Numerik - Deret Angka': 'Biasakan menguji pola selisih bertingkat, rasio perkalian, kombinasi selang-seling (2 atau 3 sub-deret), serta pola bilangan kuadrat atau prima.',
  'Numerik - Berhitung': 'Perkuat teknik hitung cepat pecahan, persentase, desimal, akar/pangkat, serta estimasi pembulatan agar waktu pengerjaan lebih efisien.',
  'Numerik - Perbandingan Kuantitatif': 'Sederhanakan hubungan P dan Q ke bentuk aljabar paling ringkas, lalu uji dengan bilangan positif, negatif, nol, dan pecahan.',
  'Numerik - Soal Cerita': 'Latih penerjemahan soal cerita ke persamaan linear, perbandingan senilai/berbalik nilai, kecepatan-jarak-waktu, dan persentase untung-rugi.',
  'Figural - Serial': 'Amati perubahan tiap elemen secara terpisah per langkah: sudut rotasi (45°/90°), arah pergeseran, perubahan jumlah, dan pola arsiran.',
  'Figural - Analogi': 'Identifikasi transformasi pasti dari gambar 1 ke gambar 2 (pencerminan, rotasi, inversi warna, atau pertukaran posisi), lalu terapkan ke gambar 3.',
  'Figural - Penalaran Matriks': 'Periksa aturan secara horizontal (baris) dan vertikal (kolom), termasuk pola penjumlahan bentuk atau eliminasi elemen yang sama.',

  // TKP
  'Pelayanan Publik': 'Prioritaskan opsi yang menunjukkan sikap ramah, cekatan, solutif, berorientasi pada kepuasan masyarakat, serta patuh pada prosedur.',
  'Sosial Budaya': 'Pilih tindakan yang proaktif merangkul keberagaman, mengedepankan toleransi, empati, dan menjaga keharmonisan lingkungan kerja maupun masyarakat.',
  'Profesionalisme': 'Utamakan tanggung jawab menyelesaikan tugas sesuai tenggat dan standar mutu, bersikap objektif, serta tidak menunda pekerjaan.',
  'Jejaring Kerja': 'Fokus pada kolaborasi lintas tim, komunikasi terbuka, pembagian peran yang adil, serta keterbukaan terhadap masukan rekan kerja.',
  'Adaptasi TIK': 'Pilih respons yang antusias mempelajari teknologi baru, memanfaatkannya untuk efisiensi layanan, sekaligus menjaga keamanan data instansi.',
  'Anti Radikalisme': 'Utamakan sikap tegas namun konstruktif dalam mencegah intoleransi, ujaran kebencian, maupun paham yang bertentangan dengan Pancasila dan NKRI.'
};

const CATEGORY_FALLBACK_TIPS = {
  TWK: 'Perkuat pemahaman konsep dasar kebangsaan, konstitusi, dan ketelitian membaca kasus kontekstual pada TWK.',
  TIU: 'Perbanyak latihan soal berbatas waktu untuk meningkatkan akurasi logika dan kecepatan berhitung pada TIU.',
  TKP: 'Biasakan memilih tindakan paling solutif, profesional, dan berorientasi pelayanan agar memperoleh bobot poin 5.'
};

/**
 * Menganalisis kelemahan pengerjaan peserta per subtopik dan kategori subtes
 * agar menjadi panduan belajar yang terarah setelah simulasi selesai.
 */
function analyzeWeaknesses(reviewItems, stats, track, passInfo) {
  const topicMap = new Map();

  for (const item of reviewItems) {
    const q = item.question;
    const key = `${q.category}::${q.subtopic}`;
    if (!topicMap.has(key)) {
      topicMap.set(key, {
        key,
        category: q.category,
        subtopic: q.subtopic,
        totalQuestions: 0,
        maxPoints: 0,
        earnedPoints: 0,
        correctOrOptimalCount: 0,
        wrongCount: 0,
        partialCount: 0,
        emptyCount: 0
      });
    }

    const entry = topicMap.get(key);
    entry.totalQuestions += 1;
    entry.maxPoints += 5;
    entry.earnedPoints += item.earned;

    if (q.category === 'TKP') {
      if (item.status === 'empty') entry.emptyCount += 1;
      else if (item.earned === 5) entry.correctOrOptimalCount += 1;
      else entry.partialCount += 1;
    } else {
      if (item.status === 'correct') entry.correctOrOptimalCount += 1;
      else if (item.status === 'wrong') entry.wrongCount += 1;
      else entry.emptyCount += 1;
    }
  }

  const subtopics = Array.from(topicMap.values()).map((entry) => {
    const lostPoints = Math.max(0, entry.maxPoints - entry.earnedPoints);
    const pct = entry.maxPoints > 0 ? Math.round((entry.earnedPoints / entry.maxPoints) * 100) : 0;

    let priority = 'strong';
    let priorityLabel = 'Sudah Baik';
    if (pct < 60) {
      priority = 'critical';
      priorityLabel = 'Prioritas Utama';
    } else if (pct < 80) {
      priority = 'moderate';
      priorityLabel = 'Perlu Ditingkatkan';
    }

    const studyTip = SUBTOPIC_STUDY_TIPS[entry.subtopic] || CATEGORY_FALLBACK_TIPS[entry.category] || '';

    return {
      ...entry,
      lostPoints,
      pct,
      priority,
      priorityLabel,
      studyTip
    };
  });

  // Urutkan dari persentase terendah (terlemah) lalu kehilangan poin terbesar
  subtopics.sort((a, b) => {
    if (a.pct !== b.pct) return a.pct - b.pct;
    if (b.lostPoints !== a.lostPoints) return b.lostPoints - a.lostPoints;
    return a.subtopic.localeCompare(b.subtopic, 'id');
  });

  const weakSubtopics = subtopics.filter((t) => t.priority !== 'strong');

  // Identifikasi subtes dengan persentase terendah
  const categoryBreakdown = [
    {
      category: 'TWK',
      label: 'TWK (Wawasan Kebangsaan)',
      score: stats.TWK.score,
      max: stats.TWK.max,
      pct: Math.round((stats.TWK.score / stats.TWK.max) * 100),
      lostPoints: stats.TWK.max - stats.TWK.score,
      empty: stats.TWK.empty,
      wrong: stats.TWK.wrong
    },
    {
      category: 'TIU',
      label: 'TIU (Intelegensia Umum)',
      score: stats.TIU.score,
      max: stats.TIU.max,
      pct: Math.round((stats.TIU.score / stats.TIU.max) * 100),
      lostPoints: stats.TIU.max - stats.TIU.score,
      empty: stats.TIU.empty,
      wrong: stats.TIU.wrong
    },
    {
      category: 'TKP',
      label: 'TKP (Karakteristik Pribadi)',
      score: stats.TKP.score,
      max: stats.TKP.max,
      pct: Math.round((stats.TKP.score / stats.TKP.max) * 100),
      lostPoints: stats.TKP.max - stats.TKP.score,
      empty: stats.TKP.empty,
      wrong: 0
    }
  ].sort((a, b) => a.pct - b.pct);

  const diagnostics = [];

  // 1. Diagnostik gap Passing Grade
  if (track.mode === 'per_subtest') {
    const gaps = [];
    if (!passInfo.twkPassed) gaps.push(`TWK kurang ${track.twkMin - stats.TWK.score} poin dari batas ${track.twkMin}`);
    if (!passInfo.tiuPassed) gaps.push(`TIU kurang ${track.tiuMin - stats.TIU.score} poin dari batas ${track.tiuMin}`);
    if (!passInfo.tkpPassed) gaps.push(`TKP kurang ${track.tkpMin - stats.TKP.score} poin dari batas ${track.tkpMin}`);

    if (gaps.length > 0) {
      diagnostics.push({
        type: 'danger',
        title: 'Celah Nilai Ambang Batas (Passing Grade)',
        text: `${gaps.join('; ')}. Fokuskan belajar pada topik berlabel Prioritas Utama di bawah agar skor melewati batas minimum.`
      });
    } else {
      diagnostics.push({
        type: 'success',
        title: 'Ambang Batas Terpenuhi',
        text: `Seluruh nilai minimum subtes sudah terlampaui. Pertahankan konsistensi dan perbaiki topik yang masih kehilangan poin agar posisi peringkat SKD makin aman.`
      });
    }
  } else {
    const gaps = [];
    if (!passInfo.tiuPassed) gaps.push(`TIU kurang ${track.tiuMin - stats.TIU.score} poin dari batas ${track.tiuMin}`);
    if (!passInfo.cumulativePassed) {
      gaps.push(`skor total kurang ${track.cumulativeMin - passInfo.totalScore} poin dari target kumulatif ${track.cumulativeMin}`);
    }

    if (gaps.length > 0) {
      diagnostics.push({
        type: 'danger',
        title: `Celah Target Formasi ${track.label}`,
        text: `Saat ini ${gaps.join(' dan ')}. Prioritaskan perbaikan pada topik dengan kehilangan poin tertinggi di bawah.`
      });
    } else {
      diagnostics.push({
        type: 'success',
        title: `Target Formasi ${track.label} Tercapai`,
        text: `Skor TIU dan total kumulatif telah melampaui ketentuan. Tingkatkan topik yang belum mencapai 80% untuk memaksimalkan total nilai.`
      });
    }
  }

  // 2. Diagnostik soal kosong (manajemen waktu)
  const totalEmpty = stats.TWK.empty + stats.TIU.empty + stats.TKP.empty;
  if (totalEmpty > 0) {
    diagnostics.push({
      type: 'warning',
      title: `Manajemen Waktu: ${totalEmpty} Soal Tidak Terjawab`,
      text: `Terdapat ${totalEmpty} soal kosong (hilang potensi hingga ${totalEmpty * 5} poin). Biasakan tidak terpaku lebih dari 1 menit pada soal yang sulit; tandai ragu-ragu lalu lanjutkan terlebih dahulu.`
    });
  }

  // 3. Diagnostik subtes terlemah & 3 topik terlemah
  const weakestCat = categoryBreakdown[0];
  const topWeakNames = weakSubtopics.slice(0, 3).map((t) => `${t.subtopic} (${t.pct}%)`);
  if (weakSubtopics.length > 0) {
    diagnostics.push({
      type: 'info',
      title: `Area Terlemah: ${weakestCat.label} (${weakestCat.pct}%)`,
      text: `Anda kehilangan ${weakestCat.lostPoints} poin di ${weakestCat.category}. Topik yang paling perlu segera dilatih: ${topWeakNames.join(', ')}.`
    });
  } else {
    diagnostics.push({
      type: 'success',
      title: 'Penguasaan Topik Merata',
      text: `Seluruh ${subtopics.length} subtopik mencapai skor ≥ 80%. Anda bisa memantau detail tiap subtopik lewat tab "Semua Topik" untuk menyempurnakan skor menuju 550.`
    });
  }

  return {
    subtopics,
    weakSubtopics,
    categoryBreakdown,
    diagnostics
  };
}
