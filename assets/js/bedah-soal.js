/**
 * Dataset "Bedah Soal" untuk 12 jenis soal sesuai Kisi-Kisi Materi SKD CPNS 2026.
 * Setiap entri membedah 1 soal representatif:
 * - maksudSoal: Apa inti yang diuji, kata kunci utama, dan jebakan pengecoh.
 * - tipsTrik: Langkah pengerjaan efisien (< 45 detik) & pola eliminasi opsi.
 * - pembahasan: Mengapa opsi kunci paling tepat (atau pemeringkatan poin 5–1 pada TKP).
 */

const FIGURAL_BEDAH_SVG = `
<svg viewBox="0 0 540 130" width="540" height="130" role="img" aria-label="Pola serial figural empat langkah dengan persegi, titik sudut, dan panah berotasi">
  <rect x="2" y="2" width="536" height="126" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1.5"/>

  <!-- Langkah 1 -->
  <g transform="translate(18, 20)">
    <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="20" cy="20" r="7" fill="#2563eb"/>
    <line x1="45" y1="62" x2="45" y2="28" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <polygon points="45,20 37,33 53,33" fill="#0f172a"/>
    <text x="45" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">1</text>
  </g>

  <path d="M116 65 L129 65 M124 60 L130 65 L124 70" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Langkah 2 -->
  <g transform="translate(138, 20)">
    <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="70" cy="20" r="7" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>
    <line x1="28" y1="45" x2="62" y2="45" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <polygon points="70,45 57,37 57,53" fill="#0f172a"/>
    <text x="45" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">2</text>
  </g>

  <path d="M236 65 L249 65 M244 60 L250 65 L244 70" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Langkah 3 -->
  <g transform="translate(258, 20)">
    <rect x="0" y="0" width="90" height="90" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
    <circle cx="70" cy="70" r="7" fill="#2563eb"/>
    <line x1="45" y1="28" x2="45" y2="62" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <polygon points="45,70 37,57 53,57" fill="#0f172a"/>
    <text x="45" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#64748b">3</text>
  </g>

  <path d="M356 65 L369 65 M364 60 L370 65 L364 70" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Langkah 4 (?) -->
  <g transform="translate(378, 20)">
    <rect x="0" y="0" width="90" height="90" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2" stroke-dasharray="6 4"/>
    <text x="45" y="54" text-anchor="middle" font-size="28" font-weight="800" fill="#2563eb">?</text>
    <text x="45" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#2563eb">4</text>
  </g>
</svg>
`;

function buildBedahFiguralOptionSvg(arrowDir, dotCorner, dotFilled) {
  const dots = {
    tl: [20, 20],
    tr: [70, 20],
    br: [70, 70],
    bl: [20, 70]
  };
  const [cx, cy] = dots[dotCorner] || [20, 20];
  const dotSvg = dotFilled
    ? `<circle cx="${cx}" cy="${cy}" r="7" fill="#2563eb"/>`
    : `<circle cx="${cx}" cy="${cy}" r="7" fill="#ffffff" stroke="#2563eb" stroke-width="2.5"/>`;

  const arrows = {
    up: '<line x1="45" y1="62" x2="45" y2="28" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><polygon points="45,20 37,33 53,33" fill="#0f172a"/>',
    right: '<line x1="28" y1="45" x2="62" y2="45" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><polygon points="70,45 57,37 57,53" fill="#0f172a"/>',
    down: '<line x1="45" y1="28" x2="45" y2="62" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><polygon points="45,70 37,57 53,57" fill="#0f172a"/>',
    left: '<line x1="62" y1="45" x2="28" y2="45" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/><polygon points="20,45 33,37 33,53" fill="#0f172a"/>'
  };

  return `<svg viewBox="0 0 90 90" width="76" height="76" aria-hidden="true"><rect x="3" y="3" width="84" height="84" rx="8" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>${dotSvg}${arrows[arrowDir] || arrows.left}</svg>`;
}

export const BEDAH_SOAL_DATA = [
  {
    id: 'twk-nasionalisme',
    order: 1,
    category: 'TWK',
    title: 'Nasionalisme',
    focusTag: 'Kesadaran Berbangsa & Persatuan',
    prompt:
      'Sebagai ASN di daerah perbatasan dengan masyarakat yang beragam suku dan bahasa, Dito dihadapkan pada usulan warga agar pengumuman layanan kantor hanya memakai satu bahasa daerah dominan agar lebih cepat dipahami mayoritas. Sikap nasionalisme yang paling tepat dilakukan Dito adalah...',
    options: [
      { letter: 'A', text: 'Menyetujui usulan tersebut demi efisiensi komunikasi bagi mayoritas warga.' },
      { letter: 'B', text: 'Menolak seluruh penggunaan bahasa daerah dalam komunikasi lisan petugas dengan warga.' },
      { letter: 'C', text: 'Menggunakan bahasa Indonesia sebagai bahasa resmi pengumuman utama, sambil menyediakan pendampingan atau terjemahan inklusif tanpa mengistimewakan satu kelompok.' },
      { letter: 'D', text: 'Menyerahkan keputusan sepenuhnya kepada tokoh adat kelompok mayoritas agar tidak terjadi konflik.' },
      { letter: 'E', text: 'Menghentikan sementara penyebaran pengumuman hingga seluruh warga fasih berbahasa Indonesia.' }
    ],
    correctLetter: 'C',
    maksudSoal:
      'Soal menguji penerapan nasionalisme sipil dan Bhinneka Tunggal Ika dalam pelayanan publik: menyeimbangkan fungsi bahasa Indonesia sebagai pemersatu bangsa dengan keadilan inklusif bagi kelompok minoritas, bukan tunduk pada tekanan mayoritas atau bersikap kaku.',
    tipsTrik: [
      'Cari kata kunci konflik nilai: "hanya satu bahasa daerah dominan" berbenturan dengan asas keadilan dan persatuan.',
      'Eliminasi opsi ekstrem/diskriminatif (A memihak mayoritas, B melarang komunikasi lisan daerah, E menghentikan layanan publik).',
      'Pilih opsi jalan tengah konstitusional: bahasa Indonesia tetap utama untuk dokumen/pengumuman resmi, disertai fasilitas inklusif bagi semua warga.'
    ],
    pembahasan:
      'Opsi C tepat karena menempatkan bahasa Indonesia sebagai bahasa negara dan alat pemersatu tanpa mengabaikan akses warga lain. Opsi A dan D diskriminatif terhadap minoritas, B kaku dalam pelayanan lisan, dan E menghambat pelayanan.',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'hanya memakai satu bahasa daerah dominan',
        title: '1. Tangkap Kata Kunci Konflik',
        text: 'Cari kata kunci konflik nilai: "hanya satu bahasa daerah dominan" berbenturan dengan asas keadilan dan persatuan.'
      },
      {
        targetType: 'option',
        letter: 'B',
        title: '2. Eliminasi Opsi Ekstrem',
        text: 'Opsi A memihak mayoritas, opsi B melarang komunikasi lisan daerah secara kaku, dan opsi E menghentikan layanan publik.'
      },
      {
        targetType: 'option',
        letter: 'C',
        title: '3. Pilih Jalan Tengah Konstitusional',
        text: 'Bahasa Indonesia tetap utama untuk dokumen resmi, disertai pendampingan/terjemahan inklusif bagi semua warga.'
      }
    ]
  },
  {
    id: 'twk-integritas',
    order: 2,
    category: 'TWK',
    title: 'Integritas',
    focusTag: 'Kejujuran & Konflik Kepentingan',
    prompt:
      'Saat menjadi panitia pengadaan barang di instansi, Rina mengetahui bahwa salah satu vendor peserta lelang adalah perusahaan milik sepupunya yang sebenarnya memenuhi syarat administrasi. Tindakan berintegritas yang paling tepat dilakukan Rina adalah...',
    options: [
      { letter: 'A', text: 'Tetap menilai seperti biasa secara diam-diam asalkan sepupunya tidak diberi bocoran harga perkiraan.' },
      { letter: 'B', text: 'Langsung menggugurkan perusahaan sepupunya meskipun seluruh dokumen administrasi lengkap dan sah.' },
      { letter: 'C', text: 'Melaporkan adanya hubungan kekerabatan kepada atasan/ketua pokja dan menyatakan mundur atau mengecualikan diri dari proses penilaian vendor tersebut.' },
      { letter: 'D', text: 'Meminta sepupunya meminjam nama perusahaan rekan lain agar tidak terdeteksi memiliki hubungan keluarga.' },
      { letter: 'E', text: 'Meloloskan perusahaan sepupunya pada tahap administrasi lalu menyerahkan sisanya kepada panitia lain tanpa melapor.' }
    ],
    correctLetter: 'C',
    maksudSoal:
      'Soal menguji pemahaman tata kelola konflik kepentingan (conflict of interest) dan transparansi. Meskipun vendor memenuhi syarat dan tidak ada suap, kedekatan keluarga tetap menimbulkan potensi bias penilaian dan ketidakpercayaan publik.',
    tipsTrik: [
      'Jika soal integritas menyebut hubungan keluarga/kenalan dalam seleksi, lelang, atau pengawasan, kata kuncinya adalah DEKLARASI + RECUSAL (melapor & menarik diri dari penilaian).',
      'Jangan terkecoh oleh opsi "menilai secara objektif diam-diam" (opsi A)—dalam standar integritas ASN, potensi konflik kepentingan wajib dibuka secara resmi, bukan disimpan sendiri.'
    ],
    pembahasan:
      'Opsi C mencerminkan kejujuran, transparansi, dan tanggung jawab profesional dengan melaporkan konflik kepentingan serta melepaskan wewenang penilaian agar lelang tetap kredibel. Opsi A/E menyembunyikan potensi bias, B tidak adil bagi vendor yang sah, dan D merupakan rekayasa.',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'perusahaan milik sepupunya',
        title: '1. Deteksi Konflik Kepentingan',
        text: 'Kedekatan keluarga dalam lelang tetap menimbulkan potensi bias penilaian meski administrasinya lengkap.'
      },
      {
        targetType: 'option',
        letter: 'A',
        title: '2. Hindari Jebakan "Diam-Diam Objektif"',
        text: 'Dalam standar integritas ASN, potensi konflik kepentingan wajib dibuka secara resmi, bukan disimpan sendiri.'
      },
      {
        targetType: 'option',
        letter: 'C',
        title: '3. Deklarasi + Recusal',
        text: 'Kata kunci integritas: laporkan hubungan kekerabatan kepada atasan/pokja dan tarik diri dari penilaian.'
      }
    ]
  },
  {
    id: 'twk-bela-negara',
    order: 3,
    category: 'TWK',
    title: 'Bela Negara',
    focusTag: 'Implementasi Non-Militer & Profesi',
    prompt:
      'Di era transformasi digital, serangan siber terhadap situs layanan pemerintah dan penyebaran disinformasi menjelang kebijakan publik baru makin sering terjadi. Contoh wujud bela negara yang paling relevan bagi ASN pengelola sistem informasi adalah...',
    options: [
      { letter: 'A', text: 'Menuntut seluruh masyarakat mengikuti wajib militer agar ancaman digital berhenti.' },
      { letter: 'B', text: 'Menjaga keamanan data instansi, menerapkan audit kerentanan secara berkala, dan mengedukasi publik dengan informasi terverifikasi.' },
      { letter: 'C', text: 'Menonaktifkan seluruh situs layanan publik daring untuk selamanya agar tidak dapat diretas.' },
      { letter: 'D', text: 'Membalas serangan dengan meretas balik situs pihak asing secara pribadi di luar prosedur hukum.' },
      { letter: 'E', text: 'Menganggap gangguan keamanan siber sepenuhnya tanggung jawab TNI dan bukan bagian tugas sipil.' }
    ],
    correctLetter: 'B',
    maksudSoal:
      'Soal menguji kesadaran bahwa Bela Negara tidak terbatas pada angkat senjata (militer), melainkan pengabdian sesuai profesi untuk menjaga kedaulatan negara menghadapi ancaman nirmiliter (siber, hoaks, ketahanan layanan publik).',
    tipsTrik: [
      'Kenali pola soal Bela Negara modern: selalu hubungkan "ancaman masa kini" + "profesi tokoh dalam soal".',
      'Eliminasi jawaban yang mengandalkan tindakan ilegal (D meretas balik), mematikan layanan (C), atau melempar tanggung jawab hanya ke aparat pertahanan (E).'
    ],
    pembahasan:
      'Opsi B menunjukkan pengabdian sesuai profesi yang proaktif, terukur, dan legal dalam menjaga ketahanan informasi negara sebagai bagian dari sistem pertahanan keamanan rakyat semesta (Sishankamrata).',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'serangan siber terhadap situs layanan pemerintah dan penyebaran disinformasi',
        title: '1. Identifikasi Ancaman Nirmiliter',
        text: 'Hubungkan ancaman masa kini (serangan siber & disinformasi) dengan peran profesi tokoh dalam soal.'
      },
      {
        targetType: 'option',
        letter: 'D',
        title: '2. Eliminasi Tindakan Ilegal & Pasif',
        text: 'Meretas balik (D) melanggar hukum, mematikan situs (C) menghentikan layanan, dan opsi E melempar tanggung jawab.'
      },
      {
        targetType: 'option',
        letter: 'B',
        title: '3. Bela Negara Sesuai Profesi',
        text: 'Menjaga keamanan data, audit berkala, dan edukasi informasi terverifikasi adalah wujud bela negara ASN.'
      }
    ]
  },
  {
    id: 'twk-konsensus',
    order: 4,
    category: 'TWK',
    title: 'Empat Konsensus Kebangsaan',
    focusTag: 'Pancasila, UUD 1945, NKRI & Bhinneka Tunggal Ika',
    prompt:
      'Dalam musyawarah desa mengenai penentuan lokasi pembangunan embung air, dua kelompok warga sempat bersitegang. Setelah berdiskusi terbuka, disepakati lokasi alternatif di tengah wilayah desa dan seluruh pihak berkomitmen mendukung pengerjaannya meskipun usulan awal mereka berubah. Peristiwa ini terutama mencerminkan pengamalan Pancasila sila ke-...',
    options: [
      { letter: 'A', text: 'Pertama, karena menghormati kebebasan warga dalam berpendapat.' },
      { letter: 'B', text: 'Kedua, karena mendahulukan bantuan kemanusiaan bagi korban kekeringan.' },
      { letter: 'C', text: 'Ketiga, karena pembangunan dilakukan di wilayah perbatasan desa.' },
      { letter: 'D', text: 'Keempat, karena keputusan diambil melalui musyawarah mufakat dan hasil kesepakatan bersama dijalankan dengan penuh tanggung jawab.' },
      { letter: 'E', text: 'Kelima, karena pembagian anggaran desa diserahkan secara merata.' }
    ],
    correctLetter: 'D',
    maksudSoal:
      'Soal menguji ketepatan membedakan butir pengamalan sila Pancasila pada studi kasus nyata. Fokus utamanya adalah proses pengambilan keputusan kolektif serta sikap menerima hasil mufakat.',
    tipsTrik: [
      'Jangan hanya melihat objek kalimat ("embung air" atau "wilayah desa"), tetapi fokus pada KATA KERJA UTAMA peristiwa: "berdiskusi terbuka", "disepakati", dan "berkomitmen mendukung hasil".',
      'Peta cepat sila Pancasila: Sila 1 = ketuhanan/toleransi ibadah; Sila 2 = martabat manusia/empati; Sila 3 = persatuan/cinta tanah air; Sila 4 = musyawarah/menerima hasil mufakat; Sila 5 = keadilan sosial/keseimbangan hak & kewajiban.'
    ],
    pembahasan:
      'Opsi D paling tepat karena mekanisme musyawarah untuk mufakat serta tanggung jawab melaksanakan keputusan bersama secara ikhlas merupakan inti pengamalan sila ke-4 (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan).',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'Setelah berdiskusi terbuka, disepakati lokasi alternatif',
        title: '1. Fokus pada Kata Kerja Utama',
        text: 'Jangan terkecoh objek ("embung air"). Fokus pada prosesnya: diskusi terbuka untuk mencapai kesepakatan bersama.'
      },
      {
        targetType: 'prompt',
        phrase: 'seluruh pihak berkomitmen mendukung pengerjaannya',
        title: '2. Sikap Menerima Hasil Mufakat',
        text: 'Menjalankan keputusan bersama dengan tanggung jawab meski usulan awal berubah adalah ciri khas sila ke-4.'
      },
      {
        targetType: 'option',
        letter: 'D',
        title: '3. Kunci Sila Keempat',
        text: 'Musyawarah mufakat dan komitmen menjalankan hasil keputusan bersama merujuk tepat pada sila ke-4.'
      }
    ]
  },
  {
    id: 'twk-bahasa',
    order: 5,
    category: 'TWK',
    title: 'Bahasa Indonesia',
    focusTag: 'Kalimat Efektif & Ejaan Baku (EYD V)',
    prompt:
      'Manakah kalimat berikut yang memenuhi kaidah kalimat efektif dan penulisan kata baku sesuai EYD V?',
    options: [
      { letter: 'A', text: 'Bagi para peserta ujian diharapkan segera memasuki ruangan sebelum pukul 08.00 WIB.' },
      { letter: 'B', text: 'Analisa terhadap data kepegawaian dilakukan guna untuk meningkatkan kwalitas layanan.' },
      { letter: 'C', text: 'Para peserta ujian dimohon segera memasuki ruangan sebelum pukul 08.00 WIB.' },
      { letter: 'D', text: 'Meskipun sudah diingatkan berkali-kali, namun pegawai tersebut tetap tidak merubah jadwal rapat.' },
      { letter: 'E', text: 'Surat keputusan itu telah di tanda tangani oleh Kepala Dinas kemarin sore.' }
    ],
    correctLetter: 'C',
    maksudSoal:
      'Soal menguji kepekaan terhadap kesalahan umum bahasa Indonesia resmi: hilangnya subjek akibat preposisi ("Bagi..."), pleonasme kata tugas ("guna untuk"), konjungsi ganda ("Meskipun..., namun..."), penulisan kata berimbuhan ("di tanda tangani"), serta bentuk tidak baku ("analisa", "kwalitas", "merubah").',
    tipsTrik: [
      'Lakukan scan 4 jebakan klasik dalam < 20 detik:',
      '1) Preposisi di awal kalimat + pasif ("Bagi para peserta... diharapkan") -> hilangkan "Bagi" agar ada Subjek jelas.',
      '2) Konjungsi ganda ("Meskipun..., namun...") dan bentuk ganda ("guna untuk") -> cukup satu.',
      '3) Kata baku KBBI: analisis (bukan analisa), kualitas (bukan kwalitas), mengubah (bukan merubah), ditandatangani (serangkai karena ada awalan + akhiran).'
    ],
    pembahasan:
      'Opsi C memiliki subjek jelas ("Para peserta ujian"), predikat ("dimohon"), kata baku tepat, dan tanpa pemborosan kata. Opsi A cacat subjek akibat kata "Bagi"; B memakai "analisa", "guna untuk", dan "kwalitas"; D memiliki konjungsi ganda serta "merubah"; E memisah "di tanda tangani" padahal gabungan kata berawalan dan berakhiran harus ditulis serangkai ("ditandatangani").',
    guidedSteps: [
      {
        targetType: 'option',
        letter: 'A',
        title: '1. Cek Jebakan Preposisi Awal',
        text: 'Kata "Bagi" di awal kalimat membuat subjek hilang. Opsi D punya konjungsi ganda ("Meskipun..., namun").'
      },
      {
        targetType: 'option',
        letter: 'B',
        title: '2. Cek Kata Baku & Pleonasme',
        text: '"analisa", "kwalitas", dan "guna untuk" tidak baku/boros. Pada opsi E, "di tanda tangani" seharusnya serangkai.'
      },
      {
        targetType: 'option',
        letter: 'C',
        title: '3. Kalimat Efektif & Baku',
        text: 'Subjek jelas ("Para peserta ujian"), predikat jelas ("dimohon"), ejaan baku, dan hemat kata.'
      }
    ]
  },
  {
    id: 'tiu-verbal',
    order: 6,
    category: 'TIU',
    title: 'Verbal',
    focusTag: 'Silogisme & Penalaran Logis',
    prompt:
      'Semua pendaftar yang lolos seleksi administrasi wajib mengikuti tes SKD. Sebagian pendaftar formasi analis tidak memiliki sertifikat bahasa asing. Riko adalah pendaftar formasi analis yang lolos seleksi administrasi. Kesimpulan yang paling tepat adalah...',
    options: [
      { letter: 'A', text: 'Riko pasti tidak memiliki sertifikat bahasa asing.' },
      { letter: 'B', text: 'Riko wajib mengikuti tes SKD.' },
      { letter: 'C', text: 'Semua pendaftar formasi analis wajib memiliki sertifikat bahasa asing.' },
      { letter: 'D', text: 'Riko mungkin tidak wajib mengikuti tes SKD karena belum punya sertifikat bahasa asing.' },
      { letter: 'E', text: 'Semua pendaftar yang mengikuti tes SKD berasal dari formasi analis.' }
    ],
    correctLetter: 'B',
    maksudSoal:
      'Soal menguji penarikan kesimpulan deduktif (modus ponens) sambil menyelipkan informasi pengalih ("sebagian... tidak memiliki sertifikat") untuk memancing peserta membuat asumsi yang tidak pasti.',
    tipsTrik: [
      'Abaikan dulu premis "Sebagian..." jika premis universal "Semua A -> B" sudah terhubung langsung dengan fakta individu.',
      'Terapkan aturan "Semua lolos administrasi => wajib SKD" pada fakta "Riko lolos administrasi" -> pasti "Riko wajib SKD".',
      'Waspada kata "Sebagian": hal yang berlaku pada "sebagian" tidak pernah bisa dipastikan berlaku pada Riko secara individu (menggugurkan A).'
    ],
    pembahasan:
      'Berdasarkan premis pertama (Jika lolos seleksi administrasi, maka wajib mengikuti tes SKD) dan premis ketiga (Riko lolos seleksi administrasi), disimpulkan secara sah bahwa Riko wajib mengikuti tes SKD (opsi B). Opsi A keliru karena informasi sertifikat hanya berlaku untuk "sebagian" pendaftar analis.',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'Sebagian pendaftar formasi analis tidak memiliki sertifikat bahasa asing.',
        title: '1. Abaikan Premis Pengalih "Sebagian"',
        text: 'Kalimat "Sebagian..." tidak bisa dipastikan berlaku pada Riko secara individu — ini jebakan untuk opsi A.'
      },
      {
        targetType: 'prompt',
        phrase: 'Semua pendaftar yang lolos seleksi administrasi wajib mengikuti tes SKD.',
        title: '2. Hubungkan Premis Universal & Fakta',
        text: 'Premis "Semua lolos administrasi -> wajib SKD" langsung terhubung dengan fakta bahwa Riko lolos seleksi administrasi.'
      },
      {
        targetType: 'option',
        letter: 'B',
        title: '3. Kesimpulan Pasti (Modus Ponens)',
        text: 'Karena Riko lolos seleksi administrasi, maka kesimpulan yang pasti sah adalah Riko wajib mengikuti tes SKD.'
      }
    ]
  },
  {
    id: 'tiu-numerik',
    order: 7,
    category: 'TIU',
    title: 'Numerik',
    focusTag: 'Pola Deret & Hitung Cepat',
    prompt:
      'Tentukan nilai selanjutnya dari barisan bilangan berikut: 4, 7, 13, 25, 49, ...',
    options: [
      { letter: 'A', text: '73' },
      { letter: 'B', text: '85' },
      { letter: 'C', text: '97' },
      { letter: 'D', text: '98' },
      { letter: 'E', text: '101' }
    ],
    correctLetter: 'C',
    maksudSoal:
      'Soal menguji kemampuan mengenali pola pertumbuhan selisih bertingkat (geometri pada selisih) atau aturan rekursif perkalian-pengurangan antar suku berurutan.',
    tipsTrik: [
      'Tulis selisih antar suku bersebelahan terlebih dahulu: 7−4 = +3, 13−7 = +6, 25−13 = +12, 49−25 = +24.',
      'Begitu terlihat rasio selisih dikali 2 (+3, +6, +12, +24), selisih berikutnya pasti +48, sehingga 49 + 48 = 97.',
      'Cara alternatif cepat: cek pola 2n − 1 -> (4×2)−1 = 7, (7×2)−1 = 13, (25×2)−1 = 49, maka (49×2)−1 = 97.'
    ],
    pembahasan:
      'Selisih antar suku membentuk barisan geometri dengan rasio ×2 (+3, +6, +12, +24, +48). Suku keenam adalah 49 + 48 = 97 (opsi C).',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: '4, 7, 13, 25, 49, ...',
        title: '1. Catat Selisih Antar Suku',
        text: 'Hitung selisih berurutan: 7-4 = +3, 13-7 = +6, 25-13 = +12, 49-25 = +24. Terlihat pola selisih selalu dikali 2.'
      },
      {
        targetType: 'prompt',
        phrase: '49, ...',
        title: '2. Hitung Selisih Berikutnya',
        text: 'Karena rasio selisih ×2, selisih berikutnya adalah +24 × 2 = +48, atau gunakan rumus cepat (49 × 2) - 1.'
      },
      {
        targetType: 'option',
        letter: 'C',
        title: '3. Hasil Akhir',
        text: '49 + 48 = 97. Jawaban tepat adalah opsi C (97).'
      }
    ]
  },
  {
    id: 'tiu-figural',
    order: 8,
    category: 'TIU',
    title: 'Figural',
    focusTag: 'Serial Rotasi & Perubahan Elemen',
    isFiguralOptions: true,
    stimulusHtml: FIGURAL_BEDAH_SVG,
    prompt:
      'Perhatikan perubahan pola gambar dari langkah 1 ke langkah 3 pada diagram di atas. Gambar yang tepat untuk mengisi kotak ke-4 (?) adalah...',
    options: [
      {
        letter: 'A',
        text: 'Panah mengarah ke kiri, titik berada di sudut kiri bawah berwarna putih (garis tepi biru).',
        html: buildBedahFiguralOptionSvg('left', 'bl', false)
      },
      {
        letter: 'B',
        text: 'Panah mengarah ke kiri, titik berada di sudut kiri bawah berwarna biru penuh.',
        html: buildBedahFiguralOptionSvg('left', 'bl', true)
      },
      {
        letter: 'C',
        text: 'Panah mengarah ke atas, titik berada di sudut kiri bawah berwarna putih (garis tepi biru).',
        html: buildBedahFiguralOptionSvg('up', 'bl', false)
      },
      {
        letter: 'D',
        text: 'Panah mengarah ke kanan, titik berada di sudut kanan atas berwarna putih (garis tepi biru).',
        html: buildBedahFiguralOptionSvg('right', 'tr', false)
      },
      {
        letter: 'E',
        text: 'Panah mengarah ke kiri, titik berada di sudut kiri atas berwarna biru penuh.',
        html: buildBedahFiguralOptionSvg('left', 'tl', true)
      }
    ],
    correctLetter: 'A',
    maksudSoal:
      'Soal figural menggabungkan lebih dari satu elemen yang berubah bersamaan (rotasi panah, perpindahan posisi titik sudut, dan pergantian warna isi titik) agar peserta yang hanya melihat satu komponen saja terjebak.',
    tipsTrik: [
      'JANGAN amati gambar sekaligus; pecah dan lacak 1 elemen per langkah:',
      '1) Panah tengah: Atas -> Kanan -> Bawah -> berputar 90° searah jarum jam, maka langkah 4 mengarah ke KIRI (eliminasi C & D).',
      '2) Posisi titik sudut: Kiri Atas -> Kanan Atas -> Kanan Bawah -> bergeser searah jarum jam 1 sudut, maka langkah 4 di KIRI BAWAH (eliminasi E).',
      '3) Isi titik: Penuh -> Kosong -> Penuh -> berselang-seling, maka langkah 4 KOSONG/putih bertepi biru (eliminasi B).'
    ],
    pembahasan:
      'Dengan memisahkan tiga aturan (rotasi panah +90° searah jarum jam -> Kiri, pergeseran titik sudut searah jarum jam -> Kiri Bawah, dan alternasi warna penuh-putih -> Putih bertepi biru), satu-satunya jawaban yang memenuhi ketiganya adalah opsi A.',
    guidedSteps: [
      {
        targetType: 'stimulus',
        title: '1. Lacak Rotasi Panah pada Gambar',
        text: 'Amati panah tengah pada gambar 1 -> 2 -> 3: Atas -> Kanan -> Bawah (berputar 90° searah jarum jam), sehingga langkah 4 mengarah ke KIRI.'
      },
      {
        targetType: 'stimulus',
        title: '2. Lacak Posisi & Warna Titik Sudut',
        text: 'Titik sudut bergeser searah jarum jam (Kiri Atas -> Kanan Atas -> Kanan Bawah -> Kiri Bawah) dan warnanya berselang-seling: Penuh -> Kosong -> Penuh -> KOSONG bertepi biru.'
      },
      {
        targetType: 'option',
        letter: 'A',
        title: '3. Cocokkan Ketiga Syarat',
        text: 'Hanya opsi A yang memenuhi ketiganya: panah ke kiri, titik di sudut kiri bawah, dan berwarna putih bertepi biru.'
      }
    ]
  },
  {
    id: 'tkp-pelayanan-sosial',
    order: 9,
    category: 'TKP',
    title: 'Pelayanan Publik & Sosial Budaya',
    focusTag: 'Layanan Inklusif & Empati Keragaman',
    prompt:
      'Anda bertugas di loket layanan kependudukan ketika seorang lansia yang kurang fasih berbahasa Indonesia tampak kebingungan mengisi formulir elektronik, sementara antrean di belakangnya mulai panjang. Sikap Anda yang paling tepat adalah...',
    options: [
      { letter: 'A', text: 'Meminta lansia tersebut keluar dari antrean terlebih dahulu dan kembali lagi bersama pendamping keluarga yang bisa membaca formulir digital.', score: 2 },
      { letter: 'B', text: 'Tetap menyapa ramah, membantu mengarahkan pengisian poin penting secara singkat atau menugaskan petugas pendamping/pojok prioritas agar lansia terbantu tanpa membuat antrean tersendat.', score: 5 },
      { letter: 'C', text: 'Mengisi seluruh formulir lansia tersebut dengan waktu tak terbatas meski antrean lain menunggu hampir satu jam.', score: 3 },
      { letter: 'D', text: 'Menjelaskan dengan suara keras bahwa seluruh pemohon wajib mengisi formulir secara mandiri sesuai aturan antrean.', score: 1 },
      { letter: 'E', text: 'Menenangkan antrean di belakang sebentar, lalu membimbing lansia tersebut langkah demi langkah hingga selesai meski waktu layanan menjadi sedikit lebih lama.', score: 4 }
    ],
    correctLetter: 'B',
    maksudSoal:
      'Soal menguji kemampuan menggabungkan DUA kebutuhan sekaligus: keramahan/kepekaan sosial terhadap kelompok rentan (lansia + kendala bahasa) sekaligus efisiensi layanan bagi pengguna lain yang sedang mengantre.',
    tipsTrik: [
      'Pada soal antrean & kelompok rentan, hindari opsi yang menolak layanan (A, D) maupun yang mengabaikan hak pengantre lain sepenuhnya (C).',
      'Bandingkan poin 4 (E) vs poin 5 (B): opsi bernilai 5 selalu menawarkan solusi sistemik yang adil bagi KEDUA pihak—lansia terlayani dengan ramah dan antrean tetap berjalan lancar.'
    ],
    pembahasan:
      'Pemeringkatan nilai TKP: Opsi B (5 poin) paling solutif karena melayani kelompok rentan sekaligus menjaga kelancaran antrean lewat bantuan terarah/petugas pendamping. Opsi E (4 poin) ramah namun belum memitigasi antrean; C (3 poin) menelantarkan antrean lain; A (2 poin) menunda layanan; D (1 poin) tidak empatik.',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'seorang lansia yang kurang fasih berbahasa Indonesia tampak kebingungan',
        title: '1. Kenali Kelompok Rentan & Konteks',
        text: 'Soal menguji kepekaan terhadap lansia dengan kendala bahasa sekaligus menjaga antrean di belakangnya tetap berjalan.'
      },
      {
        targetType: 'option',
        letter: 'E',
        title: '2. Bandingkan Poin 4 vs Poin 5',
        text: 'Opsi E (poin 4) ramah dan membantu, tetapi membuat antrean di belakang ikut melambat.'
      },
      {
        targetType: 'option',
        letter: 'B',
        title: '3. Kunci Poin 5: Solusi Sistemik',
        text: 'Opsi B (poin 5) adil bagi kedua pihak: lansia terlayani lewat bantuan/pojok prioritas dan antrean tetap lancar.'
      }
    ]
  },
  {
    id: 'tkp-profesional-jejaring',
    order: 10,
    category: 'TKP',
    title: 'Profesionalisme & Jejaring Kerja',
    focusTag: 'Tanggung Jawab Tim & Kolaborasi',
    prompt:
      'Dua hari menjelang batas akhir penyusunan laporan evaluasi lintas bidang, rekan satu tim yang memegang data utama mendadak dirawat di rumah sakit tanpa sempat mengirimkan berkas terbarunya. Sebagai anggota tim, tindakan yang sebaiknya Anda lakukan adalah...',
    options: [
      { letter: 'A', text: 'Menunda pengerjaan laporan hingga rekan tersebut sembuh agar data tetap menjadi tanggung jawabnya.', score: 1 },
      { letter: 'B', text: 'Mengumpulkan data cadangan dari unit sumber lain dan mengoordinasikan pembagian ulang tugas bersama anggota tim serta atasan agar laporan selesai tepat waktu.', score: 5 },
      { letter: 'C', text: 'Melaporkan kepada atasan bahwa laporan dipastikan terlambat karena ketidakhadiran rekan tersebut.', score: 2 },
      { letter: 'D', text: 'Mengerjakan bagian lain yang bukan data utama sendirian sambil menunggu atasan menunjuk pengganti.', score: 3 },
      { letter: 'E', text: 'Mencoba menghubungi unit sumber terkait untuk melengkapi data sebisanya lalu menyusun draf laporan agar tidak kosong saat tenggat.', score: 4 }
    ],
    correctLetter: 'B',
    maksudSoal:
      'Soal menilai inisiatif profesional di tengah krisis kerja sekaligus kemampuan menggerakkan jejaring kerja (koordinasi antar-unit, tim, dan atasan) agar target organisasi tetap tercapai tanpa menyalahkan rekan yang sakit.',
    tipsTrik: [
      'Cari opsi yang menunjukkan KEPEMILIKAN MASALAH (ownership) + KOLABORASI AKTIF.',
      'Opsi pasif ("menunggu", "menyalahkan keadaan", "lapor terlambat tanpa solusi") selalu bernilai 1–3. Opsi nilai 5 (B) mengambil inisiatif mencari sumber alternatif DAN berkoordinasi dengan tim/atasan.'
    ],
    pembahasan:
      'Opsi B (5 poin) memadukan profesionalisme (menjaga tenggat laporan) dan jejaring kerja (koordinasi dengan unit sumber, tim, dan atasan). Opsi E (4 poin) proaktif namun kurang melibatkan koordinasi tim; D (3 poin) pasif; C (2 poin) menyerah pada tenggat; A (1 poin) menghentikan target kerja.',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'rekan satu tim yang memegang data utama mendadak dirawat di rumah sakit',
        title: '1. Tangkap Krisis & Tenggat Tim',
        text: 'Dua hari menuju tenggat, pemilik data utama sakit. Opsi pasif (A/C/D) yang menunggu atau menyerah hanya bernilai 1–3.'
      },
      {
        targetType: 'option',
        letter: 'E',
        title: '2. Opsi Proaktif Parsial (Poin 4)',
        text: 'Opsi E sudah proaktif mencari data ke unit sumber, namun belum menggerakkan koordinasi tim dan atasan.'
      },
      {
        targetType: 'option',
        letter: 'B',
        title: '3. Ownership + Kolaborasi Aktif (Poin 5)',
        text: 'Opsi B mengambil inisiatif mengumpulkan data cadangan sekaligus berkoordinasi dengan tim dan atasan.'
      }
    ]
  },
  {
    id: 'tkp-tik-antiradikalisme',
    order: 11,
    category: 'TKP',
    title: 'Adaptasi TIK & Anti Radikalisme',
    focusTag: 'Literasi Keamanan Digital & Sikap Kritis',
    prompt:
      'Di grup percakapan kerja internal, seorang rekan membagikan tautan aplikasi tidak resmi berformat APK sekaligus unggahan bernada kebencian yang menuding kelompok tertentu sebagai ancaman negara tanpa sumber jelas. Sikap terbaik Anda adalah...',
    options: [
      { letter: 'A', text: 'Mengunduh tautan tersebut terlebih dahulu untuk membuktikan keamanannya sebelum berkomentar.', score: 1 },
      { letter: 'B', text: 'Mengabaikan pesan tersebut dan keluar diam-diam dari grup kerja agar tidak ikut terlibat.', score: 2 },
      { letter: 'C', text: 'Mengingatkan anggota grup agar tidak mengklik file APK mencurigakan, meluruskan secara santun pentingnya cek fakta sebelum menyebarkan narasi kebencian, serta melaporkan ke admin/keamanan informasi bila berlanjut.', score: 5 },
      { letter: 'D', text: 'Menghapus pesan atau menegur rekan tersebut dengan kata-kata keras di depan umum agar merasa jera.', score: 3 },
      { letter: 'E', text: 'Memperingatkan anggota grup untuk mewaspadai file APK berbahaya dan mengajak tetap berdiskusi secara tenang tanpa terprovokasi isu.', score: 4 }
    ],
    correctLetter: 'C',
    maksudSoal:
      'Soal ini menggabungkan kesadaran keamanan siber (risiko malware file APK asing di grup instansi) dengan ketegasan anti radikalisme/ujaran kebencian secara konstruktif dan prosedural.',
    tipsTrik: [
      'Jika soal menyangkut ancaman keamanan TIK sekaligus konten intoleran/hoaks, pastikan jawaban pilihanmu menangani KEDUA masalah secara langsung namun santun.',
      'Jangan pernah memilih opsi mengklik tautan mencurigakan (A) atau bersikap pasif membiarkan grup terpapar risiko (B).'
    ],
    pembahasan:
      'Opsi C (5 poin) tuntas mengamankan rekan kerja dari ancaman siber, meredam provokasi intoleransi secara edukatif, dan menjaga eskalasi prosedural ke admin/tim keamanan informasi. Opsi E (4 poin) baik namun belum menegaskan tindak lanjut pengawasan; D (3 poin) terlalu konfrontatif; B (2 poin) pasif; A (1 poin) berbahaya.',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'tautan aplikasi tidak resmi berformat APK sekaligus unggahan bernada kebencian',
        title: '1. Dua Risiko Sekaligus',
        text: 'Ada risiko keamanan siber (APK berbahaya) dan narasi kebencian. Jawaban poin 5 harus menangani keduanya.'
      },
      {
        targetType: 'option',
        letter: 'A',
        title: '2. Hindari Tindakan Berbahaya & Pasif',
        text: 'Mengunduh APK mencurigakan (A) berisiko malware; diam dan keluar grup (B) membiarkan rekan lain terpapar.'
      },
      {
        targetType: 'option',
        letter: 'C',
        title: '3. Edukatif + Prosedural (Poin 5)',
        text: 'Opsi C memperingatkan bahaya APK, meluruskan cek fakta dengan santun, serta melapor ke admin/keamanan informasi.'
      }
    ]
  },
  {
    id: 'tkp-tips-umum',
    order: 12,
    category: 'TKP',
    title: 'Tips Menjawab TKP',
    focusTag: 'Strategi Membedakan Poin 5 vs Poin 4',
    prompt:
      'Kantor Anda baru meluncurkan sistem absensi dan persuratan daring baru. Banyak pegawai senior kesulitan memakainya sehingga alur surat melambat. Sebagai pegawai yang lebih cepat beradaptasi dengan teknologi, langkah paling ideal Anda adalah...',
    options: [
      { letter: 'A', text: 'Menawarkan diri menyusun panduan singkat langkah demi langkah dan mengadakan sesi pendampingan praktis bersama tim agar seluruh pegawai terbiasa menggunakan sistem baru.', score: 5 },
      { letter: 'B', text: 'Mengambil alih seluruh penginputan surat pegawai senior selamanya supaya alur surat di kantor cepat selesai.', score: 3 },
      { letter: 'C', text: 'Meminta bagian IT pusat untuk menghentikan penggunaan sistem baru dan kembali ke cara manual.', score: 1 },
      { letter: 'D', text: 'Membantu rekan senior yang kebetulan duduk di dekat meja Anda setiap kali mereka meminta pertolongan.', score: 4 },
      { letter: 'E', text: 'Menyarankan rekan senior untuk mencari tutorialnya sendiri di internet agar lebih mandiri.', score: 2 }
    ],
    correctLetter: 'A',
    maksudSoal:
      'Soal ini menunjukkan pola khas TKP: tidak ada jawaban yang bernilai 0, namun selisih 1 poin per soal (4 vs 5) di 45 soal TKP berarti perbedaan 45 poin di skor akhir. Kunci soal ini adalah membedakan bantuan reaktif-parsial (poin 4) dengan solusi berdampak luas dan berkelanjutan (poin 5).',
    tipsTrik: [
      'Gunakan rumus cepat "3P + Dampak Luas" untuk mengunci poin 5 di seluruh soal TKP:',
      '1) Posisi Positif: Jangan menolak perubahan (gugurkan C) dan jangan pasif/acuh (gugurkan E).',
      '2) Pemberdayaan (Empowerment): Mengambil alih pekerjaan orang lain (B) terlihat baik, tapi membuat organisasi tidak mandiri — poin 3.',
      '3) Skala Dampak: Bantuan pasif menunggu diminta (D) hanya berdampak kecil (poin 4), sedangkan membuat panduan & pendampingan kolektif (A) memberdayakan seluruh tim (poin 5).'
    ],
    pembahasan:
      'Opsi A (5 poin) mendorong adaptasi TIK secara berkelanjutan dan kolaboratif bagi seluruh pegawai. Opsi D (4 poin) membantu namun terbatas pada orang terdekat saat diminta; B (3 poin) menciptakan ketergantungan; E (2 poin) kurang berempati; C (1 poin) menolak inovasi sistem.',
    guidedSteps: [
      {
        targetType: 'prompt',
        phrase: 'Banyak pegawai senior kesulitan memakainya sehingga alur surat melambat.',
        title: '1. Rumus "3P + Dampak Luas"',
        text: 'Selisih 1 poin per soal di 45 soal TKP berarti 45 poin. Cari solusi yang memberdayakan semua orang secara luas.'
      },
      {
        targetType: 'option',
        letter: 'D',
        title: '2. Bantuan Reaktif (Poin 4)',
        text: 'Opsi D membantu bila diminta oleh rekan di sebelah meja, sehingga dampaknya masih terbatas (poin 4).'
      },
      {
        targetType: 'option',
        letter: 'A',
        title: '3. Pemberdayaan Kolektif (Poin 5)',
        text: 'Membuat panduan langkah demi langkah dan pendampingan praktis bersama tim memberdayakan seluruh kantor (poin 5).'
      }
    ]
  }
];
