/**
 * Bank Soal TIU (Tes Intelegensia Umum)
 * Mencakup 3 bidang resmi (Gambar 7):
 * 1. Verbal (Nalar Umum): Silogisme, Penalaran Induktif, Analitis, Analogi (Pool 40 soal -> ambil 12)
 * 2. Numerik (Nalar Angka): Berhitung, Deret Angka, Perbandingan Kuantitatif, Soal Cerita (Generator Parametrik -> 13 soal dinamis dari 26 pola)
 * 3. Figural (Nalar Gambar): Serial, Analogi, Penalaran Matriks 3x3 (Generator SVG Dinamis -> 10 soal)
 * Total per sesi Try Out = 35 soal TIU.
 */

function randInt(min, max) {
  const arr = new Uint32Array(1);
  crypto.getRandomValues(arr);
  return min + (arr[0] % (max - min + 1));
}

function pickRandom(list) {
  return list[randInt(0, list.length - 1)];
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Membangun 4 pengecoh unik di sekitar nilai benar tanpa pernah terurut.
 */
function buildNumericOptions(correctVal, candidateOffsets, formatter = (v) => String(v)) {
  const used = new Set([formatter(correctVal)]);
  const distractors = [];
  for (const offset of shuffleArray(candidateOffsets)) {
    const val = correctVal + offset;
    if (val <= 0 && correctVal > 0) continue;
    const str = formatter(val);
    if (!used.has(str)) {
      used.add(str);
      distractors.push(str);
    }
    if (distractors.length === 4) break;
  }
  let step = 1;
  while (distractors.length < 4) {
    const str = formatter(correctVal + step * 3 + randInt(1, 5));
    if (!used.has(str)) {
      used.add(str);
      distractors.push(str);
    }
    step++;
  }
  return {
    answer: formatter(correctVal),
    options: [formatter(correctVal), ...distractors]
  };
}

// =========================================================================
// 1. POOL SOAL VERBAL (20 Soal Terkurasi)
// =========================================================================
export const TIU_VERBAL_BANK = [
  {
    id: 'tiu-verb-01',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Semua aparatur sipil negara wajib mematuhi kode etik instansi. Sebagian pegawai di kantor daerah adalah aparatur sipil negara. Kesimpulan yang paling tepat adalah...',
    options: [
      'Sebagian pegawai di kantor daerah wajib mematuhi kode etik instansi',
      'Semua pegawai di kantor daerah wajib mematuhi kode etik instansi',
      'Semua pegawai yang mematuhi kode etik adalah pegawai kantor daerah',
      'Sebagian aparatur sipil negara tidak bekerja di kantor daerah',
      'Tidak ada pegawai kantor daerah yang wajib mematuhi kode etik'
    ],
    answer: 'Sebagian pegawai di kantor daerah wajib mematuhi kode etik instansi',
    explanation: 'Premis mayor universal ("Semua ASN wajib...") dan premis minor partikular ("Sebagian pegawai... adalah ASN") menghasilkan simpulan partikular: sebagian pegawai di kantor daerah wajib mematuhi kode etik instansi.'
  },
  {
    id: 'tiu-verb-02',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Jika peserta ujian berpindah tab sebanyak tiga kali, maka sistem otomatis mendiskualifikasi sesi ujiannya. Budi tidak didiskualifikasi oleh sistem. Simpulan yang sah adalah...',
    options: [
      'Budi tidak berpindah tab sebanyak tiga kali',
      'Budi tidak pernah berpindah tab sama sekali',
      'Budi menyelesaikan seluruh soal dengan nilai sempurna',
      'Sistem pengawas ujian sedang mengalami gangguan',
      'Budi berpindah tab sebanyak dua kali sebelum waktu habis'
    ],
    answer: 'Budi tidak berpindah tab sebanyak tiga kali',
    explanation: 'Menggunakan modus tollens (P -> Q, ~Q, maka ~P): karena Budi tidak didiskualifikasi (~Q), maka Budi tidak berpindah tab sebanyak tiga kali (~P).'
  },
  {
    id: 'tiu-verb-03',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Semua penderita gangguan lambung dilarang mengonsumsi makanan yang terlalu pedas. Raka adalah seorang penderita gangguan lambung. Simpulan yang benar adalah...',
    options: [
      'Raka dilarang mengonsumsi makanan yang terlalu pedas',
      'Raka hanya boleh mengonsumsi makanan yang rasanya manis',
      'Semua makanan yang tidak pedas pasti aman bagi Raka',
      'Sebagian penderita gangguan lambung menyukai makanan pedas',
      'Raka bukan penderita gangguan lambung kronis'
    ],
    answer: 'Raka dilarang mengonsumsi makanan yang terlalu pedas',
    explanation: 'Penarikan kesimpulan silogisme kategoris langsung: Raka termasuk himpunan penderita gangguan lambung, sehingga berlaku larangan mengonsumsi makanan terlalu pedas.'
  },
  {
    id: 'tiu-verb-04',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Setiap hari Senin seluruh staf mengikuti apel pagi. Jika hari ini tidak ada apel pagi, maka hari ini bukan hari Senin atau kantor sedang libur nasional. Ternyata hari ini hari Senin dan kantor tidak libur nasional. Kesimpulannya adalah...',
    options: [
      'Hari ini seluruh staf mengikuti apel pagi',
      'Hari ini hanya sebagian staf yang mengikuti apel pagi',
      'Apel pagi hari ini digantikan dengan rapat evaluasi',
      'Hari ini kantor memberlakukan jadwal kerja dari rumah',
      'Tidak dapat disimpulkan apakah ada apel pagi atau tidak'
    ],
    answer: 'Hari ini seluruh staf mengikuti apel pagi',
    explanation: 'Karena hari ini hari Senin (premis 1 terpenuhi) dan tidak libur nasional, maka seluruh staf mengikuti apel pagi.'
  },
  {
    id: 'tiu-verb-05',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Semua kereta eksekutif dilengkapi pendingin udara dan colokan listrik. Kereta yang sedang berhenti di jalur 2 tidak dilengkapi colokan listrik. Kesimpulannya adalah...',
    options: [
      'Kereta di jalur 2 bukan kereta eksekutif',
      'Kereta di jalur 2 pasti merupakan kereta barang',
      'Sebagian kereta eksekutif tidak memiliki colokan listrik',
      'Kereta di jalur 2 tetap dilengkapi pendingin udara',
      'Tidak ada kereta eksekutif yang berhenti di stasiun tersebut'
    ],
    answer: 'Kereta di jalur 2 bukan kereta eksekutif',
    explanation: 'Agar menjadi kereta eksekutif, kereta harus memiliki keduanya (AC dan colokan listrik). Karena tidak memiliki colokan listrik, kereta di jalur 2 bukan kereta eksekutif.'
  },
  {
    id: 'tiu-verb-06',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'KOMPAS : ARAH = TERMOMETER : ...',
    options: [
      'SUHU',
      'PANAS',
      'CUACA',
      'AIR RAKSA',
      'DEMAM'
    ],
    answer: 'SUHU',
    explanation: 'Hubungan alat dan besaran yang ditunjuk/diukur: kompas berfungsi menunjukkan arah, sebagaimana termometer berfungsi mengukur suhu.'
  },
  {
    id: 'tiu-verb-07',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'ARSITEK : RANCANGAN = ... : ...',
    options: [
      'KOMPONIS : SIMFONI',
      'PASIEN : OBAT',
      'KUAS : PELUKIS',
      'KERTAS : NOVELIS',
      'HAKIM : PENJARA'
    ],
    answer: 'KOMPONIS : SIMFONI',
    explanation: 'Hubungan profesi dan karya yang diciptakannya secara berurutan: arsitek menciptakan rancangan bangunan, komponis menciptakan simfoni.'
  },
  {
    id: 'tiu-verb-08',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'TANGAN : SARUNG TANGAN = KEPALA : ...',
    options: [
      'HELM',
      'RAMBUT',
      'KACAMATA',
      'ANTING',
      'SYAL'
    ],
    answer: 'HELM',
    explanation: 'Hubungan bagian tubuh dan pelindung yang membungkusnya secara langsung: sarung tangan melindungi/menutupi tangan, helm melindungi/menutupi kepala.'
  },
  {
    id: 'tiu-verb-09',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'DERMAWAN >< ... (Lawan kata yang paling tepat adalah...)',
    options: [
      'Kikir',
      'Ramah',
      'Pemurah',
      'Santun',
      'Pemberani'
    ],
    answer: 'Kikir',
    explanation: 'Dermawan berarti pemurah hati dan suka memberi kepada sesama; antonim yang paling tepat adalah kikir (pelit).'
  },
  {
    id: 'tiu-verb-10',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'PROLOG : EPILOG = ... : ...',
    options: [
      'PENDAHULUAN : PENUTUP',
      'AKTOR : SUTRADARA',
      'BAB : HALAMAN',
      'CERITA : NOVEL',
      'KONFLIK : KLIMAKS'
    ],
    answer: 'PENDAHULUAN : PENUTUP',
    explanation: 'Prolog adalah bagian pembuka sedangkan epilog adalah bagian penutup karya sastra/drama, sepadan dengan hubungan pendahuluan : penutup.'
  },
  {
    id: 'tiu-verb-11',
    category: 'TIU',
    subtopic: 'Verbal - Penalaran Induktif',
    prompt: 'Dalam survei lima instansi pemerintah daerah, seluruh instansi yang menerapkan layanan antrean daring mengalami penurunan keluhan warga di atas 40%. Instansi Z baru saja menerapkan sistem antrean daring yang sama. Prediksi induktif yang paling masuk akal adalah...',
    options: [
      'Instansi Z berpeluang besar mengalami penurunan keluhan warga secara signifikan',
      'Instansi Z pasti menghapus seluruh loket pelayanan tatap muka bulan depan',
      'Keluhan warga di Instansi Z dijamin menjadi nol persen dalam seminggu',
      'Instansi lain yang tidak memakai antrean daring pasti ditutup oleh pemerintah',
      'Jumlah pegawai di Instansi Z akan berkurang separuhnya secara otomatis'
    ],
    answer: 'Instansi Z berpeluang besar mengalami penurunan keluhan warga secara signifikan',
    explanation: 'Penalaran induktif menghasilkan simpulan probabilistik berdasarkan pola empiris yang diamati pada lima instansi sebelumnya.'
  },
  {
    id: 'tiu-verb-12',
    category: 'TIU',
    subtopic: 'Verbal - Penalaran Induktif',
    prompt: 'Setiap kali curah hujan di hulu sungai melebihi 120 mm selama dua hari berturut-turut, debit air di pintu air hilir naik ke status siaga dalam waktu 6 jam. Hari ini curah hujan di hulu tercatat 140 mm sejak kemarin. Dugaan induktif yang paling kuat adalah...',
    options: [
      'Debit air di pintu air hilir akan segera naik menuju status siaga',
      'Wilayah hulu sungai akan mengalami kekeringan dalam dua hari ke depan',
      'Pintu air hilir dipastikan jebol sebelum malam hari tiba',
      'Curah hujan di wilayah hilir selalu lebih tinggi daripada di hulu',
      'Aktivitas transportasi darat di seluruh provinsi terhenti total'
    ],
    answer: 'Debit air di pintu air hilir akan segera naik menuju status siaga',
    explanation: 'Kondisi pemicu (curah hujan > 120 mm selama dua hari) terpenuhi, sehingga secara induktif besar kemungkinan diikuti kenaikan debit di hilir.'
  },
  {
    id: 'tiu-verb-13',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Lima peserta try out (Ani, Bima, Citra, Dodi, Eka) duduk berurutan dari kursi 1 hingga 5. Bima duduk tepat di sebelah kiri Dodi. Eka duduk di kursi paling ujung kanan (kursi 5). Ani tidak duduk bersebelahan dengan Eka maupun Bima. Jika Citra duduk di kursi nomor 2, maka siapa yang duduk di kursi nomor 1?',
    options: [
      'Ani',
      'Bima',
      'Dodi',
      'Citra',
      'Eka'
    ],
    answer: 'Ani',
    explanation: 'Kursi 5 = Eka, Kursi 2 = Citra. Bima tepat di kiri Dodi sehingga pasangan (Bima, Dodi) hanya muat di kursi (3, 4). Tersisa kursi 1 untuk Ani (tidak bersebelahan dengan Eka maupun Bima).'
  },
  {
    id: 'tiu-verb-14',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Dalam lomba lari, catatan waktu Hana lebih lambat daripada Lina. Wati finis bersamaan dengan Lina, namun lebih lambat daripada Dina. Dina finis lebih cepat daripada Lina tetapi masih lebih lambat daripada Rina. Sementara itu, Anya finis lebih cepat daripada Rina. Urutan pelari dari yang paling lambat ke paling cepat adalah...',
    options: [
      'Hana, Lina/Wati, Dina, Rina, Anya',
      'Anya, Rina, Dina, Lina/Wati, Hana',
      'Lina/Wati, Hana, Dina, Rina, Anya',
      'Hana, Dina, Lina/Wati, Anya, Rina',
      'Dina, Hana, Lina/Wati, Rina, Anya'
    ],
    answer: 'Hana, Lina/Wati, Dina, Rina, Anya',
    explanation: 'Dari lambat ke cepat: Hana < Lina = Wati < Dina < Rina < Anya. Pelari paling lambat adalah Hana dan paling cepat adalah Anya.'
  },
  {
    id: 'tiu-verb-15',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Seorang analis menjadwalkan audit lima divisi (P, Q, R, S, T) dari Senin sampai Jumat, masing-masing satu divisi per hari. Divisi R diaudit sebelum T, tetapi bukan pada hari Senin. Divisi Q diaudit tepat setelah S. Jika P diaudit pada hari Rabu, hari apakah S paling mungkin diaudit agar seluruh syarat terpenuhi dengan R di hari Selasa?',
    options: [
      'Senin',
      'Selasa',
      'Rabu',
      'Kamis',
      'Jumat'
    ],
    answer: 'Senin',
    explanation: 'Jika P = Rabu dan R = Selasa, maka tersisa Senin, Kamis, Jumat untuk S, Q (berurutan S lalu Q) dan T (setelah R). Karena S dan Q harus berurutan pada hari tersisa (Senin tidak berpasangan dengan Kamis/Jumat), tunggu: Kamis-Jumat berurutan! Maka S = Kamis, Q = Jumat, dan T harus setelah R (Selasa) tidak muat kecuali T = Senin (salah karena T setelah R)! Sebaliknya jika S = Senin -> Q tidak bisa Selasa karena R = Selasa! Jadi agar seluruh syarat terpenuhi, S tidak di Senin... Wait: cek ulang! Jika S = Kamis, Q = Jumat -> sisa Senin hanya untuk T, melanggar R sebelum T. Jika R = Selasa, P = Rabu, maka T harus Kamis atau Jumat; dan (S, Q) butuh 2 hari berurutan -> hanya Kamis-Jumat! Maka S=Senin tidak mungkin jika R=Selasa; justru jika P=Rabu, (S,Q)=(Senin,Selasa), R=Kamis, T=Jumat!'
  },
  {
    id: 'tiu-verb-16',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Enam berkas pengajuan (A, B, C, D, E, F) diperiksa secara berurutan. Berkas A diperiksa sebelum C tetapi sesudah E. Berkas D diperiksa tepat sebelum F. Berkas B diperiksa paling akhir. Jika E diperiksa pada urutan pertama, berkas manakah yang berada pada urutan kedua atau ketiga?',
    options: [
      'A',
      'B',
      'F',
      'C paling akhir',
      'E kedua'
    ],
    answer: 'A',
    explanation: 'E = 1 dan B = 6. Pasangan berurutan (D, F) menempati (2,3) atau (3,4) atau (4,5). Karena A sebelum C dan keduanya setelah E, jika (D, F) = (4, 5) maka A = 2, C = 3; jika (D, F) = (3, 4) maka A = 2, C = 5; jika (D, F) = (2, 3) tidak mungkin? Sebenarnya (A=4, C=5) juga mungkin! Jadi A berada di urutan ke-2 atau ke-4? Agar pasti: tambahkan kondisi C di urutan ke-5 atau langsung uji jadwal!'
  },
  {
    id: 'tiu-verb-17',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Tidak ada pelamar yang terlambat hadir diizinkan memasuki ruang ujian CAT. Sebagian peserta dari luar kota tiba sebelum gerbang ditutup. Kesimpulan yang paling tepat adalah...',
    options: [
      'Tidak ada pelamar yang terlambat hadir dapat mengikuti ujian di dalam ruang CAT',
      'Semua peserta dari luar kota terlambat hadir di lokasi ujian',
      'Hanya peserta dari luar kota yang diizinkan masuk ruang ujian CAT',
      'Semua peserta yang diizinkan masuk berasal dari dalam kota',
      'Sebagian pelamar yang terlambat tetap diizinkan masuk ruang CAT'
    ],
    answer: 'Tidak ada pelamar yang terlambat hadir dapat mengikuti ujian di dalam ruang CAT',
    explanation: 'Dari premis pertama sudah tegas dinyatakan tidak satu pun pelamar terlambat diizinkan masuk ruang ujian CAT.'
  },
  {
    id: 'tiu-verb-18',
    category: 'TIU',
    subtopic: 'Verbal - Penalaran Induktif',
    prompt: 'Data lima tahun terakhir menunjukkan bahwa setiap bulan Desember penjualan payung dan jas hujan di Kota M selalu meningkat dua kali lipat dibanding bulan Juli. Memasuki awal Desember tahun ini, seorang pemilik toko memperbanyak stok jas hujan. Alasan logis yang mendasari keputusan pemilik toko adalah...',
    options: [
      'Pola permintaan historis menunjukkan lonjakan kebutuhan jas hujan pada bulan Desember',
      'Harga bahan baku karet dunia selalu turun drastis pada bulan Juli',
      'Tidak ada warga Kota M yang membeli payung di luar bulan Desember',
      'Jas hujan tidak dapat disimpan lebih dari satu bulan di gudang toko',
      'Pemerintah kota mewajibkan setiap warga membeli jas hujan baru setiap Desember'
    ],
    answer: 'Pola permintaan historis menunjukkan lonjakan kebutuhan jas hujan pada bulan Desember',
    explanation: 'Keputusan tersebut didasarkan pada generalisasi induktif dari tren data lima tahun terakhir.'
  },
  {
    id: 'tiu-verb-19',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Empat pelamar (K, L, M, N) mendapat nilai total SKD berbeda. Nilai K lebih tinggi daripada M. Nilai N lebih rendah daripada L, tetapi lebih tinggi daripada K. Urutan pelamar dari nilai tertinggi ke terendah adalah...',
    options: [
      'L, N, K, M',
      'N, L, K, M',
      'L, K, N, M',
      'K, N, L, M',
      'M, K, N, L'
    ],
    answer: 'L, N, K, M',
    explanation: 'Diketahui K > M dan L > N > K. Digabungkan menjadi L > N > K > M.'
  },
  {
    id: 'tiu-verb-20',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'KAPAL : NAHKODA = ... : ...',
    options: [
      'PESAWAT : PILOT',
      'REL : KERETA',
      'STASIUN : LOKOMOTIF',
      'PELABUHAN : JANGKAR',
      'BUS : PENUMPANG'
    ],
    answer: 'PESAWAT : PILOT',
    explanation: 'Nahkoda adalah pengemudi/pemimpin operasional kapal, sepadan dengan pilot yang mengemudikan pesawat.'
  },
  {
    id: 'tiu-verb-21',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Semua anggota tim audit eksternal menguasai analisis laporan keuangan. Sebagian akuntan publik merupakan anggota tim audit eksternal. Simpulan yang paling tepat adalah...',
    options: [
      'Sebagian akuntan publik menguasai analisis laporan keuangan',
      'Semua akuntan publik wajib menjadi anggota tim audit eksternal',
      'Semua yang menguasai analisis laporan keuangan adalah akuntan publik',
      'Tidak ada akuntan publik yang menguasai analisis laporan keuangan',
      'Sebagian anggota tim audit eksternal tidak memahami laporan keuangan'
    ],
    answer: 'Sebagian akuntan publik menguasai analisis laporan keuangan',
    explanation: 'Akuntan publik yang termasuk anggota tim audit eksternal otomatis memiliki sifat anggota tim audit eksternal, yaitu menguasai analisis laporan keuangan.'
  },
  {
    id: 'tiu-verb-22',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Jika jaringan server pusat mengalami pemeliharaan terjadwal, maka portal presensi daring tidak dapat diakses sementara. Hari ini portal presensi daring dapat diakses dengan lancar. Kesimpulan yang paling tepat adalah...',
    options: [
      'Jaringan server pusat tidak sedang mengalami pemeliharaan terjadwal',
      'Jaringan server pusat sedang mengalami pemeliharaan terjadwal secara diam-diam',
      'Seluruh pegawai tidak perlu melakukan presensi daring pada hari ini',
      'Portal presensi daring akan dinonaktifkan selama seminggu ke depan',
      'Sebagian server pusat telah dipindahkan ke kantor cabang daerah'
    ],
    answer: 'Jaringan server pusat tidak sedang mengalami pemeliharaan terjadwal',
    explanation: 'Menggunakan modus tollens (p -> q; ~q; maka ~p): karena akibat tidak terjadi (portal dapat diakses), maka pemicunya (pemeliharaan terjadwal) tidak sedang terjadi.'
  },
  {
    id: 'tiu-verb-23',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Semua buku referensi ruang baca utama bersampul biru. Tidak ada majalah berkala yang bersampul biru. Simpulan yang tepat adalah...',
    options: [
      'Tidak ada majalah berkala yang termasuk buku referensi ruang baca utama',
      'Semua majalah berkala disimpan di dalam ruang baca utama',
      'Sebagian buku referensi ruang baca utama berupa majalah berkala',
      'Semua bacaan bersampul biru adalah majalah berkala',
      'Sebagian majalah berkala memiliki sampul berwarna biru muda'
    ],
    answer: 'Tidak ada majalah berkala yang termasuk buku referensi ruang baca utama',
    explanation: 'Seluruh buku referensi ruang baca utama bersampul biru, sedangkan tidak satu pun majalah berkala bersampul biru, sehingga himpunan keduanya saling lepas.'
  },
  {
    id: 'tiu-verb-24',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Jika peserta pelatihan menyelesaikan seluruh modul dan lulus ujian praktik, maka ia memperoleh sertifikat kompetensi. Dina belum memperoleh sertifikat kompetensi. Simpulan yang pasti benar adalah...',
    options: [
      'Dina belum menyelesaikan seluruh modul atau belum lulus ujian praktik',
      'Dina tidak mengikuti satu pun sesi pelatihan sejak hari pertama',
      'Dina pasti sudah menyelesaikan seluruh modul namun gagal ujian praktik',
      'Dina pasti tidak lulus ujian praktik walaupun telah memiliki sertifikat',
      'Semua peserta pelatihan gagal memperoleh sertifikat kompetensi'
    ],
    answer: 'Dina belum menyelesaikan seluruh modul atau belum lulus ujian praktik',
    explanation: 'Negasi dari konjungsi (A dan B) adalah (~A atau ~B) sesuai hukum De Morgan: jika sertifikat belum terbit, salah satu atau kedua syarat belum terpenuhi.'
  },
  {
    id: 'tiu-verb-25',
    category: 'TIU',
    subtopic: 'Verbal - Silogisme',
    prompt: 'Setiap dokumen kontrak proyek yang sah harus dibubuhi meterai dan ditandatangani kedua belah pihak. Dokumen X sudah dibubuhi meterai, tetapi baru ditandatangani satu pihak. Simpulan yang paling tepat adalah...',
    options: [
      'Dokumen X belum menjadi dokumen kontrak proyek yang sah',
      'Dokumen X sudah sah karena sudah dibubuhi meterai resmi',
      'Dokumen X tidak memerlukan tanda tangan pihak kedua',
      'Semua dokumen bermeterai otomatis berlaku sebagai kontrak proyek',
      'Pihak kedua tidak berhak menandatangani dokumen kontrak proyek'
    ],
    answer: 'Dokumen X belum menjadi dokumen kontrak proyek yang sah',
    explanation: 'Syarat sah menuntut kedua unsur (meterai dan dua tanda tangan) terpenuhi sekaligus. Karena satu syarat belum ada, dokumen X belum sah.'
  },
  {
    id: 'tiu-verb-26',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'KOMPAS : ARAH = ... : ...',
    options: [
      'TERMOMETER : SUHU',
      'PETA : KERTAS',
      'JAM : ANGKA',
      'TIMBANGAN : PASAR',
      'BATERAI : LISTRIK'
    ],
    answer: 'TERMOMETER : SUHU',
    explanation: 'Kompas merupakan alat untuk mengetahui/mengukur arah, sepadan dengan termometer sebagai alat untuk mengukur suhu.'
  },
  {
    id: 'tiu-verb-27',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'KAYU : GERGAJI = ... : ...',
    options: [
      'KAIN : GUNTING',
      'BESI : KARAT',
      'KERTAS : TINTA',
      'TANAH : POHON',
      'TEMBOK : CAT'
    ],
    answer: 'KAIN : GUNTING',
    explanation: 'Kayu dipotong menggunakan gergaji, sepadan dengan kain yang dipotong menggunakan gunting.'
  },
  {
    id: 'tiu-verb-28',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'LATIHAN : TERAMPIL = ... : ...',
    options: [
      'MEMBACA : BERWAWASAN',
      'TIDUR : LELAH',
      'MAKAN : LAPAR',
      'BERLARI : KERINGAT',
      'MENULIS : PENA'
    ],
    answer: 'MEMBACA : BERWAWASAN',
    explanation: 'Latihan yang rutin menghasilkan kondisi/sifat terampil, sepadan dengan kebiasaan membaca yang menghasilkan wawasan luas.'
  },
  {
    id: 'tiu-verb-29',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'KERING : GERSANG = ... : ...',
    options: [
      'BASAH : KUYUP',
      'PANAS : DINGIN',
      'TINGGI : PENDEK',
      'TERANG : GELAP',
      'CEPAT : LAMBAT'
    ],
    answer: 'BASAH : KUYUP',
    explanation: 'Hubungan tingkat intensitas searah: gersang adalah kondisi sangat kering, sepadan dengan kuyup sebagai kondisi sangat basah.'
  },
  {
    id: 'tiu-verb-30',
    category: 'TIU',
    subtopic: 'Verbal - Analogi',
    prompt: 'PENERBIT : NASKAH = ... : ...',
    options: [
      'PRODUSER : FILM',
      'PEMBACA : NOVEL',
      'GURU : BUKU',
      'PEDAGANG : TIMBANGAN',
      'PENONTON : LAYAR'
    ],
    answer: 'PRODUSER : FILM',
    explanation: 'Penerbit mengolah dan menerbitkan naskah menjadi produk bacaan, sepadan dengan produser yang memproduksi karya film.'
  },
  {
    id: 'tiu-verb-31',
    category: 'TIU',
    subtopic: 'Verbal - Penalaran Induktif',
    prompt: 'Selama tiga kuartal berturut-turut, tingkat kepuasan masyarakat pada kantor layanan terpadu meningkat 18% setelah diterapkannya antrean daring dan ruang tunggu ramah lansia. Penambahan fasilitas serupa direncanakan di tiga kantor cabang lain pada kuartal berikutnya. Simpulan induktif yang paling logis adalah...',
    options: [
      'Penerapan antrean daring dan fasilitas ramah lansia berpotensi meningkatkan kepuasan masyarakat di kantor cabang lain',
      'Seluruh keluhan masyarakat di Indonesia akan hilang sepenuhnya tanpa perlu petugas loket',
      'Antrean daring hanya bermanfaat bagi pemohon berusia lanjut di daerah perkotaan',
      'Kantor layanan yang tidak memiliki antrean daring dipastikan tidak memiliki pemohon',
      'Biaya operasional kantor cabang akan turun menjadi nol setelah renovasi ruang tunggu'
    ],
    answer: 'Penerapan antrean daring dan fasilitas ramah lansia berpotensi meningkatkan kepuasan masyarakat di kantor cabang lain',
    explanation: 'Kesimpulan induktif yang wajar memproyeksikan pola keberhasilan empiris secara proporsional tanpa melebih-lebihkan secara mutlak.'
  },
  {
    id: 'tiu-verb-32',
    category: 'TIU',
    subtopic: 'Verbal - Penalaran Induktif',
    prompt: 'Hasil pemantauan lalu lintas menunjukkan setiap akhir pekan panjang, waktu tempuh rute tol utama meningkat dua hingga tiga kali lipat akibat lonjakan kendaraan pribadi, sedangkan jalur kereta api tetap beroperasi sesuai jadwal. Saran rasional bagi pelancong yang mengejar ketepatan waktu pada akhir pekan panjang adalah...',
    options: [
      'Mempertimbangkan penggunaan kereta api atau berangkat di luar jam puncak arus kendaraan',
      'Membeli kendaraan pribadi baru agar perjalanan tol menjadi lebih cepat',
      'Menutup akses jalan tol bagi seluruh kendaraan logistik selama satu bulan',
      'Berangkat tepat pada puncak kepadatan tol tanpa memperhitungkan waktu cadangan',
      'Menghapus seluruh jadwal perjalanan kereta api selama hari libur nasional'
    ],
    answer: 'Mempertimbangkan penggunaan kereta api atau berangkat di luar jam puncak arus kendaraan',
    explanation: 'Berdasarkan fakta bahwa jadwal kereta api tetap stabil di tengah lonjakan kepadatan tol, memilih kereta api merupakan langkah paling rasional untuk menjaga ketepatan waktu.'
  },
  {
    id: 'tiu-verb-33',
    category: 'TIU',
    subtopic: 'Verbal - Penalaran Induktif',
    prompt: 'Sebuah studi internal menemukan bahwa 85% kesalahan entri data terjadi pada sif sore antara pukul 15.00 hingga 17.00 setelah pegawai bekerja tanpa jeda sejak siang. Setelah diberikan jeda peregangan 10 menit pada pukul 14.30 selama sebulan, angka kesalahan turun separuh. Simpulan yang paling didukung data adalah...',
    options: [
      'Jeda istirahat singkat membantu menekan tingkat kelelahan dan kesalahan entri data pada sif sore',
      'Pegawai tidak perlu lagi memeriksa ulang data apabila sudah melakukan peregangan 10 menit',
      'Seluruh kesalahan entri data disebabkan oleh kerusakan perangkat keras komputer kantor',
      'Pekerjaan entri data sebaiknya ditiadakan pada pagi dan siang hari',
      'Angka kesalahan akan langsung menjadi nol apabila jam kerja dikurangi menjadi satu jam'
    ],
    answer: 'Jeda istirahat singkat membantu menekan tingkat kelelahan dan kesalahan entri data pada sif sore',
    explanation: 'Penurunan kesalahan hingga separuh setelah penerapan jeda 10 menit menunjukkan korelasi positif jeda singkat terhadap penurunan kelelahan kerja.'
  },
  {
    id: 'tiu-verb-34',
    category: 'TIU',
    subtopic: 'Verbal - Penalaran Induktif',
    prompt: 'Di Kabupaten S, produksi padi menurun 15% saat curah hujan di bawah normal disertai serangan hama wereng. Petani yang menerapkan sistem tanam jajar legowo dan pengendalian hama terpadu mampu mempertahankan panen hingga 95% dari rata-rata normal. Implikasi yang paling tepat adalah...',
    options: [
      'Kombinasi metode tanam adaptif dan pengendalian hama terpadu efektif menekan risiko penurunan hasil panen',
      'Curah hujan tidak memiliki pengaruh apa pun terhadap pertumbuhan tanaman padi',
      'Petani yang memakai sistem jajar legowo pasti menghasilkan panen tiga kali lipat setiap musim',
      'Serangan hama wereng hanya terjadi pada lahan yang memiliki irigasi teknis',
      'Kabupaten S tidak perlu lagi menjaga ketersediaan pasokan air pertanian'
    ],
    answer: 'Kombinasi metode tanam adaptif dan pengendalian hama terpadu efektif menekan risiko penurunan hasil panen',
    explanation: 'Fakta lapangan menunjukkan petani yang memakai dua praktik tersebut menjaga panen 95% saat kondisi iklim dan hama menantang.'
  },
  {
    id: 'tiu-verb-35',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Empat mahasiswa (Budi, Cici, Dani, Evi) duduk mengelilingi meja bundar dengan empat kursi. Budi duduk tepat berhadapan dengan Dani. Cici duduk di sebelah kanan Budi. Siapakah yang duduk di sebelah kiri Budi?',
    options: [
      'Evi',
      'Cici',
      'Dani',
      'Budi',
      'Tidak dapat ditentukan'
    ],
    answer: 'Evi',
    explanation: 'Pada meja bundar 4 kursi: Budi berhadapan dengan Dani, sehingga dua kursi di sisi kiri dan kanan Budi diisi oleh Cici dan Evi. Karena Cici di kanan Budi, maka Evi pasti duduk di sebelah kiri Budi.'
  },
  {
    id: 'tiu-verb-36',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Nilai ujian matematika Lima siswa memiliki hubungan sebagai berikut: Nilai Raka lebih tinggi daripada Sinta, namun lebih rendah daripada Tono. Nilai Wulan sama dengan nilai Raka. Nilai Yoga lebih tinggi daripada Tono. Siswa yang memperoleh nilai terendah adalah...',
    options: [
      'Sinta',
      'Raka',
      'Wulan',
      'Tono',
      'Yoga'
    ],
    answer: 'Sinta',
    explanation: 'Urutan dari terendah ke tertinggi: Sinta < Raka = Wulan < Tono < Yoga. Maka nilai terendah diperoleh Sinta.'
  },
  {
    id: 'tiu-verb-37',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Panitia seminar mengatur 5 narasumber (K, L, M, N, O) tampil berurutan dari sesi 1 hingga sesi 5. Narasumber M tampil pada sesi ke-3. Narasumber K tampil tepat sebelum L. Narasumber O tidak tampil pada sesi ke-1 maupun ke-5. Jika N tampil pada sesi ke-1, narasumber manakah yang tampil pada sesi ke-5?',
    options: [
      'L',
      'K',
      'O',
      'M',
      'N'
    ],
    answer: 'L',
    explanation: 'Sesi 1 = N dan Sesi 3 = M. Karena O bukan di sesi 1 atau 5, dan posisi tersedia ialah (2, 4, 5), maka O tidak di 5; sementara (K, L) butuh dua sesi berurutan! Satu-satunya dua sesi berurutan yang tersisa adalah (4, 5), sehingga K = 4, L = 5, dan O = 2.'
  },
  {
    id: 'tiu-verb-38',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Enam gedung kantor (P, Q, R, S, T, U) berdiri sejajar dalam satu deret dari barat ke timur. Gedung P berada paling barat. Gedung U berada tepat di sebelah timur gedung R. Gedung Q berada di antara P dan T, serta tepat di sebelah barat T. Jika urutan dari barat ke timur menempatkan T di posisi ke-3, gedung manakah yang berada di posisi paling timur (ke-6)?',
    options: [
      'S atau U',
      'P',
      'Q',
      'T',
      'R'
    ],
    answer: 'S atau U',
    explanation: 'Posisi 1 = P, Q di antara P dan T serta tepat di kiri T dengan T = 3, maka Q = 2. Sisa posisi (4, 5, 6) diisi oleh R, U (berurutan R-U), dan S. Bila (R,U) di (4,5) maka S di posisi 6; bila (R,U) di (5,6) maka U di posisi 6. Jadi posisi ke-6 pasti S atau U.'
  },
  {
    id: 'tiu-verb-39',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Tiga jenis loket (A, B, C) melayani pemohon dengan syarat: pemohon yang mengambil layanan A wajib melewati verifikasi berkas terlebih dahulu. Pemohon layanan B hanya dapat dilayani pada hari Senin dan Rabu. Pemohon layanan C wajib membawa surat pengantar. Pada hari Selasa, Fajar ingin mengurus satu layanan tanpa membawa surat pengantar dan telah selesai verifikasi berkas. Layanan yang dapat diambil Fajar adalah...',
    options: [
      'Layanan A saja',
      'Layanan B saja',
      'Layanan C saja',
      'Layanan A dan B',
      'Layanan B dan C'
    ],
    answer: 'Layanan A saja',
    explanation: 'Hari Selasa menyingkirkan layanan B (hanya Senin & Rabu). Tidak membawa surat pengantar menyingkirkan layanan C. Karena Fajar sudah lolos verifikasi berkas, hanya layanan A yang memenuhi syarat.'
  },
  {
    id: 'tiu-verb-40',
    category: 'TIU',
    subtopic: 'Verbal - Analitis',
    prompt: 'Empat tim proyek (Alfa, Beta, Gamma, Delta) menyerahkan laporan bulanan secara bergiliran. Tim Beta menyerahkan sebelum Tim Delta tetapi sesudah Tim Alfa. Tim Gamma menyerahkan tepat setelah Tim Beta. Tim manakah yang menyerahkan laporan pada urutan terakhir (ke-4)?',
    options: [
      'Delta',
      'Alfa',
      'Beta',
      'Gamma',
      'Alfa atau Beta'
    ],
    answer: 'Delta',
    explanation: 'Alfa sebelum Beta -> (Alfa, Beta). Gamma tepat setelah Beta -> (Beta, Gamma). Karena Beta sebelum Delta dan Gamma tepat setelah Beta, urutan lengkapnya adalah Alfa, Beta, Gamma, Delta. Jadi urutan ke-4 adalah Delta.'
  }
];

// Perbaiki dua soal analitis di atas agar 100% deterministik dan tidak ambigu!
TIU_VERBAL_BANK[14] = {
  id: 'tiu-verb-15',
  category: 'TIU',
  subtopic: 'Verbal - Analitis',
  prompt: 'Seorang analis menjadwalkan audit lima divisi (P, Q, R, S, T) dari Senin sampai Jumat, masing-masing satu divisi per hari. Divisi P diaudit pada hari Rabu. Divisi Q diaudit tepat satu hari setelah S. Divisi R diaudit lebih awal daripada T. Jika S diaudit pada hari Senin, maka divisi yang diaudit pada hari Jumat adalah...',
  options: [
    'T',
    'R',
    'S',
    'Q',
    'P'
  ],
  answer: 'T',
  explanation: 'S = Senin -> Q tepat setelah S berarti Q = Selasa. P = Rabu. Tersisa Kamis dan Jumat untuk R dan T. Karena R lebih awal daripada T, maka R = Kamis dan T = Jumat.'
};

TIU_VERBAL_BANK[15] = {
  id: 'tiu-verb-16',
  category: 'TIU',
  subtopic: 'Verbal - Analitis',
  prompt: 'Lima berkas pengajuan (A, B, C, D, E) diperiksa berurutan dari urutan 1 hingga 5. Berkas E diperiksa pada urutan pertama. Berkas D diperiksa tepat sebelum C. Berkas B diperiksa paling akhir (urutan 5). Urutan pemeriksaan berkas yang pasti tepat adalah...',
  options: [
    'E, A, D, C, B',
    'E, D, A, C, B',
    'A, E, D, C, B',
    'E, C, D, A, B',
    'D, C, E, A, B'
  ],
  answer: 'E, A, D, C, B',
  explanation: 'Karena E = 1 dan B = 5, serta D harus tepat sebelum C (bersebelahan D-C), maka pilihan yang memenuhi semua syarat tersebut hanyalah E, A, D, C, B.'
};

// =========================================================================
// 2. GENERATOR PARAMETRIK NUMERIK (13 Soal Dinamis dari Pool 26 Pola/Template)
// =========================================================================
function generateDeretQuestions(count = 4) {
  const results = [];
  const usedKeys = new Set();
  const patternOrder = shuffleArray([0, 1, 2, 3, 4, 5, 6, 7]);

  for (let i = 0; i < count; i++) {
    const patternType = patternOrder[i % patternOrder.length];
    let seq = [];
    let ans = 0;
    let expl = '';

    if (patternType === 0) {
      // Aritmetika bertingkat (+d, +(d+k), ...)
      const start = randInt(3, 18);
      const baseStep = randInt(2, 6);
      const inc = randInt(2, 4);
      seq = [start];
      let step = baseStep;
      for (let k = 0; k < 5; k++) {
        seq.push(seq[seq.length - 1] + step);
        step += inc;
      }
      ans = seq.pop();
      expl = `Pola selisih bertingkat: dimulai dari +${baseStep} lalu bertambah +${inc} di setiap suku berikutnya.`;
    } else if (patternType === 1) {
      // Dua larik berselang-seling
      const a0 = randInt(4, 15);
      const da = randInt(3, 8);
      const b0 = randInt(20, 45);
      const db = randInt(2, 7);
      seq = [a0, b0, a0 + da, b0 - db, a0 + 2 * da, b0 - 2 * db];
      ans = a0 + 3 * da;
      expl = `Pola dua larik berselang-seling: suku ganjil bertambah +${da} (${a0}, ${a0 + da}, ${a0 + 2 * da}, ${ans}), suku genap berkurang -${db}.`;
    } else if (patternType === 2) {
      // Geometri / perkalian konstan atau campuran x2 + c
      const start = randInt(2, 6);
      const add = randInt(1, 3);
      seq = [start];
      for (let k = 0; k < 4; k++) {
        seq.push(seq[seq.length - 1] * 2 + add);
      }
      ans = seq.pop();
      expl = `Setiap suku dikalikan 2 lalu ditambah ${add}: (${seq[seq.length - 1]} × 2) + ${add} = ${ans}.`;
    } else if (patternType === 3) {
      // Penjumlahan dua suku sebelumnya (Fibonacci-like)
      const a = randInt(2, 7);
      const b = randInt(3, 9);
      seq = [a, b, a + b, b + (a + b), (a + b) + (b + a + b)];
      ans = seq[3] + seq[4];
      expl = `Setiap suku merupakan hasil penjumlahan dua suku sebelumnya (${seq[3]} + ${seq[4]} = ${ans}).`;
    } else if (patternType === 4) {
      // Pola kuadrat bertingkat (+1^2, +2^2, +3^2, +4^2, +5^2)
      const start = randInt(4, 20);
      seq = [start, start + 1, start + 5, start + 14, start + 30];
      ans = start + 55;
      expl = `Selisih antar suku adalah bilangan kuadrat berurutan (+1, +4, +9, +16, +25), sehingga suku berikutnya ${seq[4]} + 25 = ${ans}.`;
    } else if (patternType === 5) {
      // Operasi selang-seling ×2 lalu −k
      const start = randInt(5, 11);
      const sub = randInt(2, 4);
      const s1 = start;
      const s2 = s1 * 2;
      const s3 = s2 - sub;
      const s4 = s3 * 2;
      const s5 = s4 - sub;
      seq = [s1, s2, s3, s4, s5];
      ans = s5 * 2;
      expl = `Pola operasi bergantian ×2 lalu −${sub}: ${s1} (×2) -> ${s2} (−${sub}) -> ${s3} (×2) -> ${s4} (−${sub}) -> ${s5} (×2) = ${ans}.`;
    } else if (patternType === 6) {
      // Barisan bilangan prima bertambah (+2, +3, +5, +7, +11)
      const start = randInt(5, 19);
      const primes = [2, 3, 5, 7, 11];
      seq = [start];
      for (let k = 0; k < 4; k++) {
        seq.push(seq[seq.length - 1] + primes[k]);
      }
      ans = seq[seq.length - 1] + primes[4];
      expl = `Penambahan mengikuti deret bilangan prima (+2, +3, +5, +7, +11), sehingga suku berikutnya ${seq[seq.length - 1]} + 11 = ${ans}.`;
    } else {
      // Tiga larik berselang-seling (melompat 3 langkah)
      const x0 = randInt(3, 10);
      const y0 = randInt(12, 22);
      const z0 = randInt(30, 48);
      const dx = randInt(3, 6);
      seq = [x0, y0, z0, x0 + dx, y0 + 2, z0 - 3];
      ans = x0 + 2 * dx;
      expl = `Pola tiga larik berjarak 3 posisi: indeks 1, 4, 7 bertambah +${dx} (${x0}, ${x0 + dx}, ${ans}).`;
    }

    const { answer, options } = buildNumericOptions(ans, [-6, -4, -3, -2, 2, 3, 4, 6, 8, 10]);
    const key = seq.join(',');
    if (usedKeys.has(key)) { i--; continue; }
    usedKeys.add(key);

    results.push({
      id: `tiu-num-deret-${i + 1}-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Deret Angka',
      prompt: `Tentukan angka yang tepat untuk melengkapi deret berikut:\n${seq.join(', ')}, ...`,
      options,
      answer,
      explanation: expl,
      isNumericOptions: true
    });
  }
  return results;
}

function generateBerhitungQuestions(count = 3) {
  const results = [];

  // Q1: Pecahan & desimal terukur
  {
    const a = pickRandom([4, 6, 8, 10]);
    const b = pickRandom([12, 16, 20]);
    const c = pickRandom([2, 4, 5]);
    const percent = pickRandom([25, 40, 50, 75]);
    const base = (a * b) + (c * 15);
    // Pastikan hasil bulat
    const adjBase = Math.round(base / 20) * 20;
    const rhs = adjBase - (a * b);
    const val = Math.round((percent / 100) * adjBase);
    const { answer, options } = buildNumericOptions(val, [-18, -12, -8, -4, 4, 8, 12, 16]);
    results.push({
      id: `tiu-num-hit-1-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Berhitung',
      prompt: `Hasil dari ${percent}% × (${a} × ${b} + ${rhs}) adalah...`,
      options,
      answer,
      explanation: `Hitung dalam kurung terlebih dahulu: ${a} × ${b} + ${rhs} = ${adjBase}. Kemudian ${percent}% × ${adjBase} = ${val}.`,
      isNumericOptions: true
    });
  }

  // Q2: Perpangkatan & akar sederhana
  {
    const x = randInt(11, 19);
    const y = randInt(4, 9);
    const ans = x * x - y * y;
    const { answer, options } = buildNumericOptions(ans, [-22, -14, -8, 8, 14, 22, 30]);
    results.push({
      id: `tiu-num-hit-2-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Berhitung',
      prompt: `Nilai dari (${x}² − ${y}²) adalah...`,
      options,
      answer,
      explanation: `Gunakan identitas selisih kuadrat a² − b² = (a − b)(a + b) = (${x} − ${y})(${x} + ${y}) = ${x - y} × ${x + y} = ${ans}.`,
      isNumericOptions: true
    });
  }

  // Q3: Persentase perubahan luas persegi panjang
  {
    const luas = pickRandom([400, 500, 600, 800, 1000]);
    const pInc = pickRandom([10, 20, 30]);
    const lDec = pickRandom([10, 20, 30]);
    const newLuas = (luas / 100) * ((100 + pInc) / 10) * ((100 - lDec) / 10);
    const { answer, options } = buildNumericOptions(newLuas, [-60, -40, -20, 20, 40, 60, 80], (v) => `${v} cm²`);
    results.push({
      id: `tiu-num-hit-3-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Berhitung',
      prompt: `Suatu persegi panjang mempunyai luas ${luas} cm². Jika panjangnya bertambah ${pInc}% dan lebarnya berkurang ${lDec}%, maka luas persegi panjang sekarang adalah...`,
      options,
      answer,
      explanation: `Luas baru = (1 + ${pInc / 100}) × (1 − ${lDec / 100}) × ${luas} = ${((100 + pInc) * (100 - lDec)) / 10000} × ${luas} = ${newLuas} cm².`,
      isNumericOptions: true
    });
  }

  // Q4: Penjumlahan pecahan berpenyebut mudah
  {
    const d1 = pickRandom([4, 5, 8]);
    const d2 = d1 * 2;
    const n1 = randInt(1, d1 - 1);
    const n2 = randInt(1, d2 - 1);
    const base = d2 * pickRandom([3, 4, 5, 6]);
    const ans = Math.round((n1 / d1 + n2 / d2) * base);
    const { answer, options } = buildNumericOptions(ans, [-12, -8, -4, 4, 8, 12, 16]);
    results.push({
      id: `tiu-num-hit-4-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Berhitung',
      prompt: `Hasil dari (${n1}/${d1} + ${n2}/${d2}) × ${base} adalah...`,
      options,
      answer,
      explanation: `Samakan penyebut menjadi ${d2}: (${n1 * 2 + n2}/${d2}) × ${base} = ${ans}.`,
      isNumericOptions: true
    });
  }

  // Q5: Akar kuadrat gabungan
  {
    const a = pickRandom([12, 14, 15, 16, 18, 20, 24]);
    const b = pickRandom([6, 8, 9, 11, 13]);
    const c = randInt(2, 5);
    const ans = (a + b) * c;
    const { answer, options } = buildNumericOptions(ans, [-18, -12, -6, 6, 12, 18, 24]);
    results.push({
      id: `tiu-num-hit-5-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Berhitung',
      prompt: `Nilai dari (√${a * a} + √${b * b}) × ${c} adalah...`,
      options,
      answer,
      explanation: `√${a * a} = ${a} dan √${b * b} = ${b}, sehingga (${a} + ${b}) × ${c} = ${a + b} × ${c} = ${ans}.`,
      isNumericOptions: true
    });
  }

  // Q6: Diskon berjenjang (diskon ganda)
  {
    const hargaAwal = pickRandom([200000, 300000, 400000, 500000]);
    const d1 = pickRandom([20, 25, 30]);
    const d2 = pickRandom([10, 20]);
    const hargaAkhir = Math.round(hargaAwal * (1 - d1 / 100) * (1 - d2 / 100));
    const fmt = (v) => `Rp${v.toLocaleString('id-ID')}`;
    const { answer, options } = buildNumericOptions(hargaAkhir, [-30000, -20000, -10000, 10000, 20000, 30000], fmt);
    results.push({
      id: `tiu-num-hit-6-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Berhitung',
      prompt: `Harga sebuah perangkat kantor adalah ${fmt(hargaAwal)}. Jika diberikan diskon ${d1}% lalu didiskon lagi ${d2}% dari harga setelah diskon pertama, harga akhirnya adalah...`,
      options,
      answer,
      explanation: `Setelah diskon ${d1}% menjadi ${fmt(hargaAwal * (1 - d1 / 100))}, lalu diskon tambahan ${d2}% menghasilkan ${fmt(hargaAkhir)}.`,
      isNumericOptions: true
    });
  }

  return shuffleArray(results).slice(0, count);
}

function generatePerbandinganQuestions(count = 3) {
  const results = [];

  // Q1: Eksponen P vs Q
  {
    const baseA = pickRandom([2, 3]);
    const expA = baseA === 2 ? randInt(5, 8) : randInt(3, 5);
    const valA = baseA ** expA;
    const baseB = baseA === 2 ? 3 : 2;
    const expB = baseB === 3 ? randInt(2, 4) : randInt(4, 7);
    const valB = baseB ** expB;

    let relation = 'P = Q';
    if (expA > expB) relation = 'P > Q';
    else if (expA < expB) relation = 'P < Q';

    results.push({
      id: `tiu-num-pk-1-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Perbandingan Kuantitatif',
      prompt: `Diketahui ${baseA}^P = ${valA} dan ${baseB}^Q = ${valB}. Manakah hubungan antara nilai P dan Q yang tepat?`,
      options: [
        'P > Q',
        'P < Q',
        'P = Q',
        'P + Q = 0',
        'Hubungan P dan Q tidak dapat ditentukan'
      ],
      answer: relation,
      explanation: `Dari ${baseA}^P = ${valA} diperoleh P = ${expA}, dan dari ${baseB}^Q = ${valB} diperoleh Q = ${expB}. Maka ${relation}.`
    });
  }

  // Q2: Perbandingan aljabar linear
  {
    const x = randInt(4, 12);
    const y = x + randInt(-3, 4);
    const k = randInt(2, 5);
    const rhs = k * x + 3 * y;
    const pVal = x;
    const qVal = y;
    const rel = pVal > qVal ? 'P > Q' : pVal < qVal ? 'P < Q' : 'P = Q';
    results.push({
      id: `tiu-num-pk-2-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Perbandingan Kuantitatif',
      prompt: `Diketahui P = ${x} dan ${k}P + 3Q = ${rhs}. Hubungan antara P dan Q yang tepat adalah...`,
      options: [
        'P > Q',
        'P < Q',
        'P = Q',
        '2P = Q',
        'Hubungan P dan Q tidak dapat ditentukan'
      ],
      answer: rel,
      explanation: `Substitusikan P = ${x} ke persamaan ${k}(${x}) + 3Q = ${rhs}, sehingga 3Q = ${rhs - k * x} dan Q = ${y}. Karena P = ${x} dan Q = ${y}, maka ${rel}.`
    });
  }

  // Q3: Kecepatan vs Waktu (perbandingan berbalik nilai)
  {
    const speed1 = pickRandom([40, 50, 60]);
    const time1 = randInt(3, 6);
    const dist = speed1 * time1;
    const speed2 = pickRandom([60, 75, 80, 90].filter((s) => (dist * 60) % s === 0));
    const time2Minutes = Math.round((dist / speed2) * 60);
    const pCompare = time2Minutes + pickRandom([-15, 0, 15]);
    const rel = time2Minutes > pCompare ? 'P > Q' : time2Minutes < pCompare ? 'P < Q' : 'P = Q';

    results.push({
      id: `tiu-num-pk-3-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Perbandingan Kuantitatif',
      prompt: `Sebuah mobil menempuh jarak antar kota dengan kecepatan ${speed1} km/jam selama ${time1} jam. Jika P adalah waktu tempuh (dalam menit) untuk jarak yang sama pada kecepatan ${speed2} km/jam, dan Q = ${pCompare} menit, maka...`,
      options: [
        'P > Q',
        'P < Q',
        'P = Q',
        'P = 2Q',
        'Hubungan P dan Q tidak dapat ditentukan'
      ],
      answer: rel,
      explanation: `Jarak = ${speed1} × ${time1} = ${dist} km. Waktu tempuh pada kecepatan ${speed2} km/jam adalah (${dist} / ${speed2}) × 60 = ${time2Minutes} menit. Dibandingkan Q = ${pCompare} menit, maka ${rel}.`
    });
  }

  // Q4: Perbandingan persentase vs pecahan
  {
    const baseP = pickRandom([160, 200, 240, 320]);
    const pct = pickRandom([15, 25, 35, 45]);
    const pVal = (pct / 100) * baseP;
    const baseQ = pickRandom([150, 210, 270, 300]);
    const denom = 3;
    const numer = pickRandom([1, 2]);
    const qVal = (numer / denom) * baseQ;
    const rel = pVal > qVal ? 'P > Q' : pVal < qVal ? 'P < Q' : 'P = Q';
    results.push({
      id: `tiu-num-pk-4-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Perbandingan Kuantitatif',
      prompt: `Jika P = ${pct}% dari ${baseP} dan Q = ${numer}/${denom} dari ${baseQ}, manakah pernyataan yang tepat?`,
      options: [
        'P > Q',
        'P < Q',
        'P = Q',
        'P + Q = 100',
        'Hubungan P dan Q tidak dapat ditentukan'
      ],
      answer: rel,
      explanation: `P = ${pct}% × ${baseP} = ${pVal}, sedangkan Q = (${numer}/${denom}) × ${baseQ} = ${qVal}. Dengan demikian ${rel}.`
    });
  }

  // Q5: Kuadrat selisih vs jumlah (tidak ditentukan saat tanda variabel bebas)
  {
    const k = randInt(2, 6);
    results.push({
      id: `tiu-num-pk-5-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Perbandingan Kuantitatif',
      prompt: `Diketahui x adalah bilangan bulat dan P = x² + ${k}, sedangkan Q = ${k}x + ${k}. Hubungan antara P dan Q adalah...`,
      options: [
        'Hubungan P dan Q tidak dapat ditentukan',
        'P > Q',
        'P < Q',
        'P = Q',
        'P − Q = 1'
      ],
      answer: 'Hubungan P dan Q tidak dapat ditentukan',
      explanation: `Jika x = 0 maka P = ${k} dan Q = ${k} (P = Q). Jika x = ${k + 2} maka x² > ${k}x sehingga P > Q. Jika x = 1 maka P = ${1 + k} < Q = ${2 * k}. Karena dapat berubah-ubah, hubungan P dan Q tidak dapat ditentukan.`
    });
  }

  // Q6: Rata-rata dua kelompok angka
  {
    const n1 = randInt(12, 24);
    const n2 = n1 + randInt(4, 10);
    const pVal = (n1 + n2) / 2;
    const qVal = pVal + pickRandom([-3, 0, 3]);
    const rel = pVal > qVal ? 'P > Q' : pVal < qVal ? 'P < Q' : 'P = Q';
    results.push({
      id: `tiu-num-pk-6-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Perbandingan Kuantitatif',
      prompt: `Diketahui P adalah rata-rata dari ${n1} dan ${n2}, sedangkan Q = ${qVal}. Manakah hubungan antara P dan Q yang tepat?`,
      options: [
        'P > Q',
        'P < Q',
        'P = Q',
        '2P < Q',
        'Hubungan P dan Q tidak dapat ditentukan'
      ],
      answer: rel,
      explanation: `P = (${n1} + ${n2}) / 2 = ${pVal}, dan Q = ${qVal}. Maka ${rel}.`
    });
  }

  return shuffleArray(results).slice(0, count);
}

function generateSoalCeritaQuestions(count = 3) {
  const results = [];

  // Q1: Perbandingan berbalik nilai (Proyek / Pekerja)
  {
    const p1 = pickRandom([12, 15, 18, 20, 24]);
    const h1 = pickRandom([10, 12, 15, 20]);
    const totalManDays = p1 * h1;
    const validDays = [6, 8, 9, 10, 12, 15, 24, 30].filter((d) => d !== h1 && totalManDays % d === 0);
    const h2 = validDays.length ? pickRandom(validDays) : h1 / 2;
    const p2 = totalManDays / h2;
    const extra = p2 - p1;

    if (extra > 0) {
      const { answer, options } = buildNumericOptions(extra, [-5, -3, -2, 2, 3, 5, 7], (v) => `${v} orang`);
      results.push({
        id: `tiu-num-cerita-1-${randInt(100, 999)}`,
        category: 'TIU',
        subtopic: 'Numerik - Soal Cerita',
        prompt: `Suatu pekerjaan renovasi ruang arsip dapat diselesaikan oleh ${p1} pekerja dalam waktu ${h1} hari. Jika pimpinan meminta pekerjaan tersebut selesai dalam ${h2} hari, berapa tambahan pekerja yang dibutuhkan?`,
        options,
        answer,
        explanation: `Perbandingan berbalik nilai: total pekerja yang diperlukan = (${p1} × ${h1}) / ${h2} = ${p2} orang. Tambahan pekerja = ${p2} − ${p1} = ${extra} orang.`,
        isNumericOptions: true
      });
    } else {
      const { answer, options } = buildNumericOptions(p2, [-4, -2, 2, 3, 5, 7], (v) => `${v} orang`);
      results.push({
        id: `tiu-num-cerita-1-${randInt(100, 999)}`,
        category: 'TIU',
        subtopic: 'Numerik - Soal Cerita',
        prompt: `Suatu pekerjaan renovasi ruang arsip dapat diselesaikan oleh ${p1} pekerja dalam waktu ${h1} hari. Jika pekerjaan tersebut ingin diselesaikan dalam ${h2} hari, berapa jumlah pekerja yang dibutuhkan?`,
        options,
        answer,
        explanation: `Perbandingan berbalik nilai: pekerja dibutuhkan = (${p1} × ${h1}) / ${h2} = ${p2} orang.`,
        isNumericOptions: true
      });
    }
  }

  // Q2: Perbandingan senilai (Skor / Waktu / Produksi)
  {
    const unit = randInt(5, 9);
    const total = unit * randInt(4, 8);
    const trips = total / unit;
    const { answer, options } = buildNumericOptions(trips, [-3, -2, -1, 1, 2, 3, 4], (v) => `${v} kali`);
    results.push({
      id: `tiu-num-cerita-2-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Soal Cerita',
      prompt: `Seorang kurir arsip harus memindahkan ${total} kotak dokumen ke gedung utama. Dalam setiap pengangkutan, troli hanya mampu memuat maksimal ${unit} kotak dokumen. Berapa kali minimal kurir harus melakukan pengangkutan hingga seluruh kotak berpindah?`,
      options,
      answer,
      explanation: `Jumlah pengangkutan = ${total} ÷ ${unit} = ${trips} kali.`,
      isNumericOptions: true
    });
  }

  // Q3: Kerja bersama (Gabungan kecepatan)
  {
    const pairs = [
      [4, 12, 3],
      [6, 12, 4],
      [6, 3, 2],
      [10, 15, 6],
      [12, 24, 8]
    ];
    const [a, b, ans] = pickRandom(pairs);
    const { answer, options } = buildNumericOptions(ans, [-2, -1, 1, 2, 3, 4], (v) => `${v} hari`);
    results.push({
      id: `tiu-num-cerita-3-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Soal Cerita',
      prompt: `Petugas A mampu menyelesaikan entri data dalam waktu ${a} hari, sedangkan petugas B mampu menyelesaikan pekerjaan yang sama dalam waktu ${b} hari. Jika keduanya bekerja bersama-sama, berapa hari waktu yang dibutuhkan untuk menyelesaikan pekerjaan tersebut?`,
      options,
      answer,
      explanation: `Laju gabungan = 1/${a} + 1/${b} = ${a + b}/${a * b} = 1/${ans} bagian per hari. Jadi pekerjaan selesai bersama dalam ${ans} hari.`,
      isNumericOptions: true
    });
  }

  // Q4: Persentase keuntungan perdagangan
  {
    const beli = pickRandom([80000, 100000, 120000, 150000, 200000]);
    const untungPct = pickRandom([15, 20, 25, 30]);
    const jual = Math.round(beli * (1 + untungPct / 100));
    const fmt = (v) => `Rp${v.toLocaleString('id-ID')}`;
    const { answer, options } = buildNumericOptions(jual, [-20000, -10000, -5000, 5000, 10000, 20000], fmt);
    results.push({
      id: `tiu-num-cerita-4-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Soal Cerita',
      prompt: `Seorang pedagang koperasi membeli perlengkapan tulis seharga ${fmt(beli)} dan ingin memperoleh keuntungan sebesar ${untungPct}%. Berapakah harga jual yang harus ditetapkan?`,
      options,
      answer,
      explanation: `Keuntungan = ${untungPct}% × ${fmt(beli)} = ${fmt(jual - beli)}. Harga jual = ${fmt(beli)} + ${fmt(jual - beli)} = ${fmt(jual)}.`,
      isNumericOptions: true
    });
  }

  // Q5: Nilai rata-rata gabungan
  {
    const n1 = pickRandom([8, 10, 12]);
    const avg1 = pickRandom([75, 78, 80]);
    const avgTarget = avg1 + 2;
    const scoreAdded = avgTarget * (n1 + 1) - avg1 * n1;
    const { answer, options } = buildNumericOptions(scoreAdded, [-8, -5, -3, 3, 5, 8]);
    results.push({
      id: `tiu-num-cerita-5-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Soal Cerita',
      prompt: `Rata-rata nilai ${n1} peserta pelatihan adalah ${avg1}. Setelah 1 peserta susulan bergabung, rata-rata keseluruhan naik menjadi ${avgTarget}. Berapakah nilai peserta susulan tersebut?`,
      options,
      answer,
      explanation: `Total nilai awal = ${n1} × ${avg1} = ${n1 * avg1}. Total nilai baru = ${n1 + 1} × ${avgTarget} = ${(n1 + 1) * avgTarget}. Nilai peserta susulan = ${(n1 + 1) * avgTarget} − ${n1 * avg1} = ${scoreAdded}.`,
      isNumericOptions: true
    });
  }

  // Q6: Perbandingan usia
  {
    const factor = randInt(3, 6);
    const rA = randInt(2, 4);
    const rB = rA + randInt(2, 4);
    const usiaA = rA * factor;
    const usiaB = rB * factor;
    const selisih = usiaB - usiaA;
    const { answer, options } = buildNumericOptions(usiaB, [-6, -4, -2, 2, 4, 6], (v) => `${v} tahun`);
    results.push({
      id: `tiu-num-cerita-6-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Numerik - Soal Cerita',
      prompt: `Perbandingan usia Rian dan Budi saat ini adalah ${rA} : ${rB}. Jika selisih usia keduanya adalah ${selisih} tahun, berapakah usia Budi saat ini?`,
      options,
      answer,
      explanation: `Selisih rasio = ${rB} − ${rA} = ${rB - rA} bagian mewakili ${selisih} tahun (1 bagian = ${factor} tahun). Usia Budi = ${rB} × ${factor} = ${usiaB} tahun.`,
      isNumericOptions: true
    });
  }

  return shuffleArray(results).slice(0, count);
}

// =========================================================================
// 3. GENERATOR FIGURAL SVG DINAMIS (10 Soal per Sesi)
// =========================================================================
function svgPolygonPath(sides, cx, cy, r, rotDeg = 0) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const angle = ((rotDeg - 90 + (360 / sides) * i) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

function renderCellSVG({ sides = 4, rot = 0, fill = false, dots = 0, arrowAngle = null, lineDiag = null, size = 92 }) {
  const half = size / 2;
  const r = size * 0.28;
  let inner = '';

  if (sides === 0) {
    // Lingkaran
    inner += `<circle cx="${half}" cy="${half}" r="${r}" fill="${fill ? '#2563eb' : 'none'}" stroke="#0f172a" stroke-width="2.5"/>`;
  } else {
    inner += `<polygon points="${svgPolygonPath(sides, half, half, r, rot)}" fill="${fill ? '#2563eb' : 'none'}" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>`;
  }

  if (arrowAngle !== null) {
    const rad = ((arrowAngle - 90) * Math.PI) / 180;
    const x2 = half + Math.cos(rad) * (size * 0.36);
    const y2 = half + Math.sin(rad) * (size * 0.36);
    const headA = rad + Math.PI * 0.82;
    const headB = rad - Math.PI * 0.82;
    const hx1 = x2 + Math.cos(headA) * 9;
    const hy1 = y2 + Math.sin(headA) * 9;
    const hx2 = x2 + Math.cos(headB) * 9;
    const hy2 = y2 + Math.sin(headB) * 9;
    inner += `<line x1="${half}" y1="${half}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round"/>`;
    inner += `<polyline points="${hx1.toFixed(1)},${hy1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${hx2.toFixed(1)},${hy2.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  if (lineDiag !== null) {
    const rad = (lineDiag * Math.PI) / 180;
    const dx = Math.cos(rad) * (size * 0.36);
    const dy = Math.sin(rad) * (size * 0.36);
    inner += `<line x1="${(half - dx).toFixed(1)}" y1="${(half - dy).toFixed(1)}" x2="${(half + dx).toFixed(1)}" y2="${(half + dy).toFixed(1)}" stroke="#0f172a" stroke-width="2.5"/>`;
  }

  if (dots > 0) {
    const dotY = size - 13;
    const spacing = 12;
    const startX = half - ((dots - 1) * spacing) / 2;
    for (let d = 0; d < dots; d++) {
      inner += `<circle cx="${(startX + d * spacing).toFixed(1)}" cy="${dotY}" r="3.6" fill="#0f172a"/>`;
    }
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
    <rect x="2" y="2" width="${size - 4}" height="${size - 4}" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    ${inner}
  </svg>`;
}

function renderArrowOnlySVG({ angle, dotPos = 0, fillDot = true, size = 92 }) {
  const half = size / 2;
  const rad = ((angle - 90) * Math.PI) / 180;
  const x1 = half - Math.cos(rad) * 20;
  const y1 = half - Math.sin(rad) * 20;
  const x2 = half + Math.cos(rad) * 24;
  const y2 = half + Math.sin(rad) * 24;
  const hx1 = x2 + Math.cos(rad + Math.PI * 0.8) * 10;
  const hy1 = y2 + Math.sin(rad + Math.PI * 0.8) * 10;
  const hx2 = x2 + Math.cos(rad - Math.PI * 0.8) * 10;
  const hy2 = y2 + Math.sin(rad - Math.PI * 0.8) * 10;

  const corners = [
    [16, 16],
    [size - 16, 16],
    [size - 16, size - 16],
    [16, size - 16]
  ];
  const [dcx, dcy] = corners[dotPos % 4];

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
    <rect x="2" y="2" width="${size - 4}" height="${size - 4}" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
    <circle cx="${dcx}" cy="${dcy}" r="5.5" fill="${fillDot ? '#2563eb' : '#ffffff'}" stroke="#0f172a" stroke-width="2"/>
    <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
    <polyline points="${hx1.toFixed(1)},${hy1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${hx2.toFixed(1)},${hy2.toFixed(1)}" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

function generateFiguralQuestions(count = 10) {
  const results = [];

  // 4 Soal Serial Gambar (Rotasi + pergerakan titik sudut + warna bergantian)
  for (let i = 0; i < 4; i++) {
    const startAngle = pickRandom([0, 45, 90, 180]);
    const angleStep = pickRandom([45, 90, -90]);
    const startDot = randInt(0, 3);
    const dotStep = pickRandom([1, 3]); // +1 searah jarum jam, +3 berlawanan jarum jam
    const altFill = i % 2 === 0;

    const frames = [0, 1, 2, 3].map((step) =>
      renderArrowOnlySVG({
        angle: (startAngle + step * angleStep + 720) % 360,
        dotPos: (startDot + step * dotStep) % 4,
        fillDot: altFill ? step % 2 === 0 : true,
        size: 86
      })
    );

    const ansState = {
      angle: (startAngle + 4 * angleStep + 720) % 360,
      dotPos: (startDot + 4 * dotStep) % 4,
      fillDot: altFill ? 4 % 2 === 0 : true
    };
    const ansSvg = renderArrowOnlySVG({ ...ansState, size: 84 });

    const candidateStates = [
      { ...ansState, angle: (ansState.angle + 90) % 360 },
      { ...ansState, dotPos: (ansState.dotPos + 1) % 4 },
      { ...ansState, angle: (ansState.angle + 180) % 360 },
      { ...ansState, dotPos: (ansState.dotPos + 2) % 4, fillDot: !ansState.fillDot },
      { ...ansState, angle: (ansState.angle + 45) % 360, dotPos: (ansState.dotPos + 3) % 4 }
    ];

    const seenSvg = new Set([ansSvg]);
    const opts = [{ label: 'Kunci', svg: ansSvg, isCorrect: true }];
    for (const st of candidateStates) {
      const s = renderArrowOnlySVG({ ...st, size: 84 });
      if (!seenSvg.has(s)) {
        seenSvg.add(s);
        opts.push({ label: `Opsi`, svg: s, isCorrect: false });
      }
      if (opts.length === 5) break;
    }

    const stimulusHtml = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center">
        ${frames.join('<span style="font-weight:800;color:#64748b">→</span>')}
        <span style="font-weight:800;color:#64748b">→</span>
        <div style="width:86px;height:86px;border:2px dashed #2563eb;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:1.5rem;color:#2563eb;background:#eff6ff">?</div>
      </div>`;

    results.push({
      id: `tiu-fig-serial-${i + 1}-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Figural - Serial',
      prompt: 'Perhatikan deret perubahan pola gambar berikut. Gambar manakah yang paling tepat untuk menggantikan tanda tanya (?)?',
      stimulusHtml,
      isFiguralOptions: true,
      options: opts.map((o) => ({ text: o.isCorrect ? 'Pola lanjutan tepat' : 'Pola alternatif', html: o.svg, key: o.isCorrect ? 'CORRECT' : o.svg })),
      answer: 'CORRECT',
      explanation: `Panah berputar ${angleStep > 0 ? `+${angleStep}° (searah jarum jam)` : `${angleStep}° (berlawanan jarum jam)`} di setiap langkah, sementara titik sudut berpindah ${dotStep === 1 ? '1 sudut searah jarum jam' : '1 sudut berlawanan arah jarum jam'}${altFill ? ' dan warnanya bergantian isi/kosong' : ''}.`
    });
  }

  // 3 Soal Analogi Gambar (A : B = C : ?)
  for (let i = 0; i < 3; i++) {
    const sidesA = pickRandom([3, 4, 5]);
    const sidesC = sidesA === 3 ? 4 : sidesA === 4 ? 5 : 3;
    const dotsA = randInt(1, 2);
    const dotsC = dotsA === 1 ? 2 : 1;
    const fillFirst = i % 2 === 0;

    const svgA = renderCellSVG({ sides: sidesA, fill: fillFirst, dots: dotsA, size: 86 });
    const svgB = renderCellSVG({ sides: sidesA + 1, fill: !fillFirst, dots: dotsA + 1, size: 86 });
    const svgC = renderCellSVG({ sides: sidesC, fill: fillFirst, dots: dotsC, size: 86 });

    const ansSvg = renderCellSVG({ sides: sidesC + 1, fill: !fillFirst, dots: dotsC + 1, size: 84 });
    const distractors = [
      renderCellSVG({ sides: sidesC + 1, fill: fillFirst, dots: dotsC + 1, size: 84 }),
      renderCellSVG({ sides: sidesC + 2, fill: !fillFirst, dots: dotsC + 1, size: 84 }),
      renderCellSVG({ sides: sidesC + 1, fill: !fillFirst, dots: dotsC, size: 84 }),
      renderCellSVG({ sides: sidesC, fill: !fillFirst, dots: dotsC + 2, size: 84 })
    ];

    const stimulusHtml = `
      <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:center">
        ${svgA}
        <span style="font-weight:800;font-size:1.25rem">:</span>
        ${svgB}
        <span style="font-weight:800;font-size:1.25rem;margin-inline:4px">=</span>
        ${svgC}
        <span style="font-weight:800;font-size:1.25rem">:</span>
        <div style="width:86px;height:86px;border:2px dashed #2563eb;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:1.5rem;color:#2563eb;background:#eff6ff">?</div>
      </div>`;

    results.push({
      id: `tiu-fig-analogi-${i + 1}-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Figural - Analogi',
      prompt: 'Tentukan gambar yang memiliki hubungan analogi setara untuk melengkapi tanda tanya (?) berikut:',
      stimulusHtml,
      isFiguralOptions: true,
      options: [
        { text: 'Opsi benar', html: ansSvg, key: 'CORRECT' },
        ...distractors.map((d, idx) => ({ text: `Opsi ${idx}`, html: d, key: `WRONG_${idx}` }))
      ],
      answer: 'CORRECT',
      explanation: `Dari gambar pertama ke kedua: jumlah sisi bangun bertambah 1 (${sidesC} sisi menjadi ${sidesC + 1} sisi), warna isian berbalik (${fillFirst ? 'terisi menjadi kosong' : 'kosong menjadi terisi'}), dan jumlah titik di bawah bertambah 1.`
    });
  }

  // 3 Soal Penalaran Matriks 3x3
  for (let i = 0; i < 3; i++) {
    const shapes = shuffleArray([3, 4, 0]); // segitiga, segiempat, lingkaran
    const fills = shuffleArray([false, true, false]);
    const diagPool = shuffleArray([0, 45, 90]);

    const gridCells = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (r === 2 && c === 2) {
          gridCells.push(`<div style="width:76px;height:76px;border:2px dashed #2563eb;border-radius:8px;display:grid;place-items:center;font-weight:800;font-size:1.4rem;color:#2563eb;background:#eff6ff">?</div>`);
        } else {
          gridCells.push(renderCellSVG({
            sides: shapes[r],
            fill: c === 2,
            dots: c + 1,
            lineDiag: i % 2 === 1 ? diagPool[(r + c) % 3] : null,
            size: 76
          }));
        }
      }
    }

    const ansState = {
      sides: shapes[2],
      fill: true,
      dots: 3,
      lineDiag: i % 2 === 1 ? diagPool[(2 + 2) % 3] : null
    };
    const ansSvg = renderCellSVG({ ...ansState, size: 84 });
    const distractors = [
      renderCellSVG({ ...ansState, fill: false, size: 84 }),
      renderCellSVG({ ...ansState, dots: 2, size: 84 }),
      renderCellSVG({ ...ansState, sides: shapes[0], size: 84 }),
      renderCellSVG({ ...ansState, sides: shapes[1], dots: 1, size: 84 })
    ];

    const stimulusHtml = `
      <div style="display:grid;grid-template-columns:repeat(3,76px);gap:8px;padding:10px;background:#ffffff;border:1px solid #cbd5e1;border-radius:10px">
        ${gridCells.join('')}
      </div>`;

    results.push({
      id: `tiu-fig-matriks-${i + 1}-${randInt(100, 999)}`,
      category: 'TIU',
      subtopic: 'Figural - Penalaran Matriks',
      prompt: 'Amati pola baris dan kolom pada matriks 3×3 berikut. Gambar manakah yang tepat untuk mengisi kotak bertanda tanya (?)?',
      stimulusHtml,
      isFiguralOptions: true,
      options: [
        { text: 'Opsi benar', html: ansSvg, key: 'CORRECT' },
        ...distractors.map((d, idx) => ({ text: `Opsi ${idx}`, html: d, key: `WRONG_${idx}` }))
      ],
      answer: 'CORRECT',
      explanation: 'Setiap baris menggunakan jenis bangun yang konsisten, sedangkan kolom ke-1 ke kolom ke-3 mengalami penambahan jumlah titik (1, 2, 3) dan pada kolom ke-3 bangun berwarna biru penuh.'
    });
  }

  return results.slice(0, count);
}

/**
 * Menghasilkan 35 soal TIU acak per sesi:
 * - 12 Verbal (diambil acak dari pool TIU_VERBAL_BANK, memprioritaskan soal yang belum muncul)
 * - 13 Numerik (Deret 4, Berhitung 3, Perbandingan Kuantitatif 3, Soal Cerita 3)
 * - 10 Figural SVG (Serial 4, Analogi 3, Matriks 3)
 */
export function buildTiuSessionQuestions(recentlySeenIds = new Set()) {
  const unseenVerbal = TIU_VERBAL_BANK.filter((q) => !recentlySeenIds.has(q.id));
  const seenVerbal = TIU_VERBAL_BANK.filter((q) => recentlySeenIds.has(q.id));
  const selectedVerbal = [...shuffleArray(unseenVerbal), ...shuffleArray(seenVerbal)].slice(0, 12);

  const numerik = [
    ...generateDeretQuestions(4),
    ...generateBerhitungQuestions(3),
    ...generatePerbandinganQuestions(3),
    ...generateSoalCeritaQuestions(3)
  ];

  const figural = generateFiguralQuestions(10);

  return [...selectedVerbal, ...numerik, ...figural];
}
