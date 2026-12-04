/**
 * Bank Soal TKP (Tes Karakteristik Pribadi) - 132 Soal Terkurasi
 * 6 Aspek Resmi (Gambar 8):
 * 1. Pelayanan Publik (22 soal)
 * 2. Sosial Budaya (22 soal)
 * 3. Profesionalisme (22 soal)
 * 4. Jejaring Kerja (22 soal)
 * 5. Adaptasi Teknologi Informasi & Komunikasi (22 soal)
 * 6. Anti Radikalisme (22 soal)
 * Setiap opsi memiliki bobot 1-5 dan diacak posisinya di setiap sesi.
 */

export const TKP_BANK = [
  // ===================== 1. PELAYANAN PUBLIK (11 Soal) =====================
  {
    id: 'tkp-pp-01',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Saat Anda bertugas di loket pelayanan terpadu, seorang warga lanjut usia tampak kebingungan mengisi formulir digital yang baru diterapkan minggu ini, sementara antrean di belakangnya cukup panjang. Tindakan yang paling tepat Anda lakukan adalah...',
    options: [
      { text: 'Menyapa ramah dan memandu pengisian langkah demi langkah secara ringkas tanpa menghambat laju antrean', score: 5 },
      { text: 'Meminta petugas meja informasi mendampingi pengisian formulirnya agar antrean loket tetap berjalan lancar', score: 4 },
      { text: 'Memberikan panduan lisan singkat dan mengarahkannya membaca petunjuk bergambar di ruang tunggu', score: 3 },
      { text: 'Menawarkan formulir cetak sementara sambil mencatat poin utamanya untuk diinput setelah antrean lengang', score: 2 },
      { text: 'Mempersilakan warga tersebut duduk sejenak di ruang tunggu agar dapat dibantu setelah jam sibuk mereda', score: 1 }
    ],
    explanation: 'Membantu langsung secara sigap di loket (skor 5) menyelesaikan kebutuhan lansia tanpa menunda hak layanannya, lebih tuntas dibanding mendelegasikan (skor 4) atau menunda (skor 1–2).'
  },
  {
    id: 'tkp-pp-02',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang pemohon layanan datang dengan nada suara tinggi dan marah karena berkasnya dikembalikan akibat kurang lengkap, padahal syarat tersebut sudah tercantum di papan pengumuman. Sikap Anda sebagai petugas pelayanan adalah...',
    options: [
      { text: 'Tetap tenang, mendengarkan keluhannya dengan empati, lalu menjelaskan kekurangan berkas serta solusi melengkapinya', score: 5 },
      { text: 'Menenangkan pemohon secara sopan dan memandunya memeriksa ulang daftar syarat resmi di meja informasi', score: 4 },
      { text: 'Mendengarkan keluhannya sampai selesai lalu mengajak petugas senior ikut memberi penjelasan prosedur', score: 3 },
      { text: 'Mempersilakannya duduk di ruang konsultasi agar emosinya mereda sebelum pemeriksaan berkas dilanjutkan', score: 2 },
      { text: 'Menjelaskan dengan tenang bahwa pengembalian berkas sudah sesuai ketentuan tertulis pada papan pengumuman', score: 1 }
    ],
    explanation: 'Empati disertai solusi konkret melengkapi berkas (skor 5) lebih efektif meredakan ketegangan dibanding sekadar merujuk aturan atau mengalihkan ke pihak lain.'
  },
  {
    id: 'tkp-pp-03',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Lima menit sebelum jam istirahat siang berakhir, datang seorang warga dari desa terpencil yang membutuhkan legalisasi dokumen mendesak pada hari itu juga. Apa yang akan Anda lakukan?',
    options: [
      { text: 'Segera memproses legalisasi dokumennya sesuai prosedur dengan mempertimbangkan jarak tempuh dan urgensinya', score: 5 },
      { text: 'Menerima dan memeriksa kelengkapan berkasnya sekarang, lalu menuntaskannya tepat saat loket dibuka kembali', score: 4 },
      { text: 'Berkoordinasi dengan rekan yang bertugas piket siang agar berkas warga tersebut bisa segera diproses', score: 3 },
      { text: 'Menjelaskan jadwal buka loket sesi siang secara ramah dan mempersilakannya menunggu di ruang tunggu ber-AC', score: 2 },
      { text: 'Mencatat nomor kontaknya dan menjanjikan berkas akan diprioritaskan paling awal pada sesi pelayanan berikutnya', score: 1 }
    ],
    explanation: 'Pelayanan prima mendahulukan penyelesaian langsung bagi warga dengan urgensi dan jarak tempuh jauh (skor 5) selama masih memungkinkan secara prosedur.'
  },
  {
    id: 'tkp-pp-04',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang kenalan lama menghubungi Anda dan meminta berkas izin usahanya didahulukan dari antrean pemohon lain dengan imbalan ucapan terima kasih khusus. Sikap Anda adalah...',
    options: [
      { text: 'Menolak halus dan menjelaskan bahwa seluruh pemohon berhak memperoleh urutan layanan yang setara', score: 5 },
      { text: 'Memintanya mengambil nomor antrean reguler sambil membantu mengecek kelengkapan syarat agar tidak bolak-balik', score: 4 },
      { text: 'Mengarahkannya mendaftar melalui kanal antrean daring resmi supaya mendapat estimasi waktu yang pasti', score: 3 },
      { text: 'Menyerahkan penanganan berkas kenalan tersebut kepada rekan loket lain untuk menjaga objektivitas', score: 2 },
      { text: 'Menyampaikan bahwa permintaannya baru dapat diproses setelah seluruh antrean reguler selesai dilayani', score: 1 }
    ],
    explanation: 'Menegaskan prinsip keadilan antrean secara santun dan langsung (skor 5) menjaga integritas layanan lebih tegas daripada sekadar mengalihkan petugas.'
  },
  {
    id: 'tkp-pp-05',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda ditempatkan di unit pelayanan masyarakat yang masih sering menerima keluhan serupa terkait alur pengajuan layanan yang membingungkan warga. Inisiatif terbaik Anda adalah...',
    options: [
      { text: 'Merancang usulan infografis alur layanan di loket dan laman FAQ daring agar warga mudah memahami tahapan', score: 5 },
      { text: 'Merekap seluruh pertanyaan yang paling sering muncul untuk dibahas dalam rapat evaluasi perbaikan SOP', score: 4 },
      { text: 'Membuat catatan ringkas langkah pengajuan untuk dibagikan kepada warga di meja informasi', score: 3 },
      { text: 'Berkoordinasi dengan tim humas agar menyosialisasikan ulang prosedur layanan melalui media sosial resmi', score: 2 },
      { text: 'Memastikan setiap petugas loket menyampaikan penjelasan alur dengan kalimat yang seragam kepada pemohon', score: 1 }
    ],
    explanation: 'Menyediakan panduan visual dan FAQ (skor 5) menyelesaikan akar masalah kebingungan informasi secara permanen dan mandiri bagi warga.'
  },
  {
    id: 'tkp-pp-06',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Saat bertugas di daerah terpencil dengan sebagian warga belum lancar membaca, Anda diminta mensosialisasikan sistem antrean layanan kesehatan yang baru. Langkah paling efektif adalah...',
    options: [
      { text: 'Menjelaskan langsung dengan bahasa sederhana disertai peragaan serta melibatkan tokoh warga setempat', score: 5 },
      { text: 'Mengadakan simulasi singkat cara mengambil antrean di ruang tunggu setiap pagi sebelum layanan dibuka', score: 4 },
      { text: 'Menempelkan poster alur bergambar besar tanpa banyak teks di dekat pintu masuk klinik', score: 3 },
      { text: 'Menyampaikan tata cara antrean kepada keluarga pendamping pasien agar ikut membimbing warga lain', score: 2 },
      { text: 'Menugaskan satu petugas khusus di pintu masuk untuk membagikan nomor antrean secara lisan tiap hari', score: 1 }
    ],
    explanation: 'Kombinasi komunikasi lisan sederhana, peragaan langsung, dan pelibatan tokoh lokal (skor 5) paling efektif menjangkau warga dengan literasi terbatas.'
  },
  {
    id: 'tkp-pp-07',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Dalam situasi antrean yang padat, seorang ibu hamil datang mengurus dokumen kependudukan yang memerlukan verifikasi tatap muka. Sikap Anda sebagai petugas adalah...',
    options: [
      { text: 'Mengarahkannya ke jalur prioritas kelompok rentan sambil memberi penjelasan singkat kepada pengantre lain', score: 5 },
      { text: 'Menyediakan kursi tunggu yang nyaman dan membantunya memverifikasi kelengkapan dokumen terlebih dahulu', score: 4 },
      { text: 'Meminta rekan petugas memeriksa berkasnya lebih awal sebelum nomor panggilannya tiba', score: 3 },
      { text: 'Memastikan ruang tunggu memiliki ventilasi baik dan menawarkannya air minum selama menunggu giliran', score: 2 },
      { text: 'Meminta izin secara terbuka kepada pengantre di depan apakah bersedia mendahulukan ibu hamil tersebut', score: 1 }
    ],
    explanation: 'Menjalankan jalur prioritas resmi secara transparan (skor 5) adalah hak kelompok rentan sesuai UU Pelayanan Publik tanpa bergantung pada persetujuan antrean.'
  },
  {
    id: 'tkp-pp-08',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Sistem antrean daring di instansi Anda mengalami gangguan teknis mendadak selama 20 menit sehingga sejumlah warga mulai gelisah. Apa tindakan Anda?',
    options: [
      { text: 'Menginformasikan kendala secara terbuka, beralih ke pencatatan antrean manual, dan menghubungi tim IT', score: 5 },
      { text: 'Meminta maaf kepada warga dan segera berkoordinasi dengan tim IT sambil mendata berkas yang sudah masuk', score: 4 },
      { text: 'Menenangkan warga di ruang tunggu dan menyampaikan estimasi waktu pemulihan sistem dari tim IT', score: 3 },
      { text: 'Membuka meja verifikasi syarat awal secara manual agar proses tidak menumpuk saat sistem pulih', score: 2 },
      { text: 'Mengimbau pemohon yang belum mendesak untuk menggunakan layanan terjadwal pada sesi berikutnya', score: 1 }
    ],
    explanation: 'Transparansi, pengalihan cepat ke antrean manual, dan koordinasi teknis (skor 5) menjaga layanan tetap berjalan tanpa menghentikan antrean.'
  },
  {
    id: 'tkp-pp-09',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda melihat seorang rekan petugas loket bersikap ketus kepada warga yang kurang paham prosedur administrasi. Tindakan Anda setelah warga tersebut selesai dilayani adalah...',
    options: [
      { text: 'Mengajak rekan berdiskusi pribadi secara santun mengenai standar keramahan pelayanan publik', score: 5 },
      { text: 'Menyapa warga tersebut sebelum pulang untuk memastikan seluruh informasi prosedurnya sudah dipahami', score: 4 },
      { text: 'Menawarkan diri bergantian tugas loket sementara bila rekan terlihat lelah menghadapi antrean padat', score: 3 },
      { text: 'Mencatat kejadian tersebut sebagai bahan diskusi peningkatan mutu layanan pada rapat evaluasi tim', score: 2 },
      { text: 'Menyampaikan masukan secara umum melalui koordinator pelayanan agar etika komunikasi lebih dijaga', score: 1 }
    ],
    explanation: 'Teguran personal yang santun dan konstruktif (skor 5) langsung memperbaiki perilaku rekan tanpa mempermalukannya di depan umum.'
  },
  {
    id: 'tkp-pp-10',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Instansi Anda meluncurkan survei kepuasan masyarakat secara digital, namun banyak pemohon melewatkannya karena terburu-buru pulang. Bagaimana sikap Anda?',
    options: [
      { text: 'Menempatkan kode QR di meja loket dan mengajak pemohon memberi penilaian jujur sebelum meninggalkan meja', score: 5 },
      { text: 'Mengingatkan setiap pemohon dengan ramah setelah dokumen diserahkan agar sempat mengisi survei singkat', score: 4 },
      { text: 'Menyiapkan tablet khusus di dekat pintu keluar agar pemohon cukup menekan satu tombol penilaian', score: 3 },
      { text: 'Mengirimkan tautan survei melalui pesan resmi instansi kepada pemohon yang mencantumkan nomor kontak', score: 2 },
      { text: 'Mengevaluasi panjang pertanyaan survei bersama tim agar lebih ringkas dan cepat diisi warga', score: 1 }
    ],
    explanation: 'Mempermudah akses langsung di loket dengan ajakan jujur (skor 5) mendorong partisipasi tinggi secara alami.'
  },
  {
    id: 'tkp-pp-11',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang penyandang disabilitas tunarungu datang mengurus surat keterangan di kantor Anda tanpa pendamping. Cara berkomunikasi yang paling tepat adalah...',
    options: [
      { text: 'Menghadap ke arahnya dengan ramah, berkomunikasi lewat tulisan jelas atau visual, dan memastikan tiap tahap dipahami', score: 5 },
      { text: 'Menuliskan daftar persyaratan dan langkah pengurusan secara ringkas di kertas lalu menyerahkannya dengan sopan', score: 4 },
      { text: 'Meminta bantuan rekan yang memahami dasar bahasa isyarat untuk mendampingi proses verifikasi', score: 3 },
      { text: 'Menggunakan aplikasi pengubah suara ke teks di gawai agar pemohon dapat membaca penjelasan Anda secara langsung', score: 2 },
      { text: 'Mengarahkannya ke meja informasi khusus disabilitas untuk mendapatkan pendampingan formulir terpadu', score: 1 }
    ],
    explanation: 'Komunikasi langsung yang inklusif, tatap muka ramah, dan konfirmasi pemahaman (skor 5) membuat penyandang disabilitas terlayani secara mandiri.'
  },

  // ===================== 2. SOSIAL BUDAYA (11 Soal) =====================
  {
    id: 'tkp-sb-01',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Anda baru saja dimutasi ke unit kerja di daerah yang memiliki adat istiadat dan bahasa pergaulan yang sangat berbeda dari daerah asal Anda. Sikap Anda dalam beradaptasi adalah...',
    options: [
      { text: 'Mempelajari adat setempat secara terbuka dan menghormatinya dalam interaksi sehari-hari bersama seluruh rekan', score: 5 },
      { text: 'Mengamati kebiasaan rekan kerja dan warga sekitar agar dapat menyesuaikan tata krama secara bertahap', score: 4 },
      { text: 'Mengikuti kegiatan kantor secara santun sambil menjaga komunikasi formal menggunakan bahasa Indonesia', score: 3 },
      { text: 'Berfokus membangun kerja sama terlebih dahulu dengan rekan satu divisi yang mudah diajak berdiskusi', score: 2 },
      { text: 'Meminta masukan rekan senior mengenai batas etika adat agar terhindar dari kekeliruan saat berinteraksi', score: 1 }
    ],
    explanation: 'Keterbukaan mempelajari dan mempraktikkan adat setempat (skor 5) mempercepat adaptasi dibanding sekadar bersikap formal atau pasif mengamati.'
  },
  {
    id: 'tkp-sb-02',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Di lingkungan tempat tinggal Anda, warga sedang bergotong royong mempersiapkan perayaan hari besar keagamaan yang bukan merupakan agama Anda. Sebagai bagian dari warga setempat, sikap Anda adalah...',
    options: [
      { text: 'Turut berpartisipasi dalam kerja bakti kebersihan dan persiapan teknis lingkungan demi kerukunan warga', score: 5 },
      { text: 'Membantu menyediakan konsumsi atau perlengkapan logistik bagi warga yang sedang bergotong royong', score: 4 },
      { text: 'Menyapa warga yang bekerja bakti dan menyampaikan ucapan selamat merayakan hari besar secara hangat', score: 3 },
      { text: 'Menitipkan dukungan dana operasional kebersihan melalui pengurus RT sebagai bentuk kepedulian lingkungan', score: 2 },
      { text: 'Memastikan area depan rumah tetap rapi dan tenang agar tidak mengganggu kelancaran acara warga', score: 1 }
    ],
    explanation: 'Hadir langsung dalam gotong royong teknis lingkungan (skor 5) membangun kedekatan sosial lebih kuat daripada dukungan jarak jauh.'
  },
  {
    id: 'tkp-sb-03',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam satu kelompok kerja proyek lintas daerah, terjadi kesalahpahaman akibat gaya bicara salah seorang anggota yang terdengar keras menurut budaya anggota lainnya. Sebagai anggota tim, sikap Anda adalah...',
    options: [
      { text: 'Menengahi secara bijak, menjelaskan perbedaan gaya komunikasi budaya, dan mengarahkan tim kembali ke solusi', score: 5 },
      { text: 'Mengajak kedua rekan berdiskusi santai setelah rapat agar saling memahami karakter komunikasi masing-masing', score: 4 },
      { text: 'Mengusulkan penyusunan kesepakatan tata cara diskusi rapat yang nyaman bagi seluruh anggota tim', score: 3 },
      { text: 'Menenangkan suasana rapat dengan merangkum poin substansi pembicaraan agar fokus tidak bergeser', score: 2 },
      { text: 'Meminta ketua kelompok memimpin jalannya diskusi secara bergilir agar komunikasi lebih terstruktur', score: 1 }
    ],
    explanation: 'Menengahi dengan empati lintas budaya dan mengembalikan fokus ke tujuan bersama (skor 5) menyelesaikan akar salah paham secara konstruktif.'
  },
  {
    id: 'tkp-sb-04',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Sebagian rekan kerja di kantor mengeluhkan kurang nyamannya jadwal rapat yang berbenturan dengan waktu ibadah kelompok agama tertentu. Jika Anda adalah koordinator rapat, tindakan Anda adalah...',
    options: [
      { text: 'Menyesuaikan jadwal rapat atau memberi jeda waktu ibadah agar seluruh pegawai dapat beribadah dengan tenang', score: 5 },
      { text: 'Berdiskusi dengan seluruh peserta untuk menyepakati jam rapat yang paling nyaman bagi semua pihak', score: 4 },
      { text: 'Mempersilakan pegawai yang berkepentingan izin keluar sejenak saat waktu ibadah tiba tanpa sanksi', score: 3 },
      { text: 'Mengirimkan ringkasan hasil pembahasan secara tertulis bagi rekan yang sedang menunaikan ibadah', score: 2 },
      { text: 'Menjadwalkan ulang agenda lanjutan pada sesi lain khusus untuk menampung masukan rekan yang beribadah', score: 1 }
    ],
    explanation: 'Mengatur jadwal atau memberi jeda ibadah secara proaktif (skor 5) menjamin hak beribadah sekaligus partisipasi penuh seluruh peserta.'
  },
  {
    id: 'tkp-sb-05',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Sebagai kepala lingkungan/RT di kawasan yang kini banyak dihuni warga pendatang dari berbagai suku dan latar profesi yang sibuk, langkah terbaik agar warga tetap guyub adalah...',
    options: [
      { text: 'Menyapa langsung secara personal dan mengajak warga berpartisipasi dalam kegiatan sosial yang fleksibel waktunya', score: 5 },
      { text: 'Mengadakan pertemuan silaturahmi warga secara berkala pada akhir pekan dengan agenda yang ringan', score: 4 },
      { text: 'Membentuk grup komunikasi digital lingkungan untuk berbagi informasi dan saling mengenal antarwarga', score: 3 },
      { text: 'Mengajak tokoh warga lama menjadi penghubung ramah bagi para pendatang baru di blok masing-masing', score: 2 },
      { text: 'Menyediakan kotak aspirasi lingkungan agar warga yang sibuk tetap bisa memberi usulan kegiatan', score: 1 }
    ],
    explanation: 'Sapaan personal yang hangat dan kegiatan fleksibel (skor 5) paling efektif merangkul warga majemuk yang memiliki kesibukan berbeda.'
  },
  {
    id: 'tkp-sb-06',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Anda melihat seorang teman kantor sering melontarkan candaan yang menyinggung logat daerah rekan kerja baru. Sikap Anda yang paling tepat adalah...',
    options: [
      { text: 'Mengingatkan teman tersebut secara pribadi dan santun bahwa candaan berbasis suku atau logat kurang pantas', score: 5 },
      { text: 'Mengalihkan topik obrolan ke hal profesional agar rekan kerja baru tidak merasa canggung', score: 4 },
      { text: 'Mengajak rekan baru berinteraksi hangat dan meyakinkannya bahwa keberagaman dihargai di kantor', score: 3 },
      { text: 'Menunjukkan sikap tidak menanggapi candaan tersebut supaya suasana bergeser ke pembicaraan lain', score: 2 },
      { text: 'Mengusulkan penguatan materi etika komunikasi inklusif dalam sesi pembinaan internal tim', score: 1 }
    ],
    explanation: 'Menegur teman secara pribadi dan santun (skor 5) langsung menghentikan kebiasaan candaan sensitif tanpa mempermalukan di depan umum.'
  },
  {
    id: 'tkp-sb-07',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Ketika menaiki kereta komuter yang penuh sesak dalam keadaan lelah sepulang kerja, di depan Anda berdiri seorang ibu hamil, seorang lansia, dan seorang anak usia sekolah dasar. Tindakan Anda adalah...',
    options: [
      { text: 'Segera berdiri memberikan tempat duduk kepada ibu hamil atau lansia yang paling membutuhkan prioritas aman', score: 5 },
      { text: 'Menawarkan tempat duduk Anda dengan sopan kepada penumpang lansia yang berdiri di dekat Anda', score: 4 },
      { text: 'Mengajak penumpang lain di kursi prioritas agar ikut memberi ruang bagi ibu hamil dan lansia', score: 3 },
      { text: 'Membantu menjaga keseimbangan atau memegang barang bawaan mereka jika kursi prioritas sudah terisi', score: 2 },
      { text: 'Meminta petugas keamanan gerbong membantu mengarahkan mereka ke zona kursi prioritas terdekat', score: 1 }
    ],
    explanation: 'Kesigapan pribadi memberikan kursi kepada kelompok paling rentan (skor 5) menunjukkan kepekaan sosial dan empati nyata di ruang publik.'
  },
  {
    id: 'tkp-sb-08',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Di kantor Anda tersedia program pertukaran pegawai antardaerah selama tiga bulan. Anda ditugaskan ke wilayah yang mayoritas penduduknya berbusana sopan sesuai adat lokal. Sikap Anda adalah...',
    options: [
      { text: 'Menyesuaikan cara berpakaian sopan sesuai norma adat setempat selama bertugas sebagai bentuk penghormatan', score: 5 },
      { text: 'Mengenakan seragam dinas resmi secara rapi serta memadukannya dengan etika berpenampilan lokal', score: 4 },
      { text: 'Bertanya kepada rekan setempat mengenai norma berpakaian dan tata krama agar tidak keliru', score: 3 },
      { text: 'Mengikuti aturan berpakaian resmi instansi pusat sambil tetap menghargai busana adat warga sekitar', score: 2 },
      { text: 'Mempelajari makna di balik busana adat setempat sebagai bagian dari pengenalan budaya daerah tugas', score: 1 }
    ],
    explanation: 'Menyesuaikan penampilan secara aktif sesuai norma kesopanan lokal (skor 5) mencerminkan kecerdasan sosial budaya ASN.'
  },
  {
    id: 'tkp-sb-09',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Tetangga sebelah rumah menumpuk sampah di depan pagarnya hingga menimbulkan bau tidak sedap karena menunggak iuran kebersihan lingkungan. Sikap Anda yang paling bijak adalah...',
    options: [
      { text: 'Membicarakan kondisi tersebut baik-baik bersama pengurus RT untuk mencari solusi tanpa mempermalukan tetangga', score: 5 },
      { text: 'Mendatangi tetangga secara pribadi dengan sopan untuk mendiskusikan dampak kenyamanan lingkungan', score: 4 },
      { text: 'Menanyakan mekanisme keringanan atau cicilan iuran kepada pengurus kebersihan untuk disampaikan', score: 3 },
      { text: 'Mengusulkan jadwal gotong royong pembersihan saluran dan lingkungan sekitar pada akhir pekan', score: 2 },
      { text: 'Melaporkan kondisi penumpukan sampah secara santun melalui jalur resmi pengurus lingkungan setempat', score: 1 }
    ],
    explanation: 'Musyawarah bersama pengurus RT secara menjaga martabat tetangga (skor 5) menyelesaikan masalah kebersihan sekaligus merawat kerukunan.'
  },
  {
    id: 'tkp-sb-10',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam rapat penyusunan acara Hari Kemerdekaan di kantor, sebagian pegawai menginginkan pertunjukan budaya tradisional, sedangkan pegawai muda menginginkan kompetisi gim digital. Sebagai panitia, Anda akan...',
    options: [
      { text: 'Mengakomodasi kedua gagasan secara seimbang dalam rangkaian acara agar lintas generasi merasa terwakili', score: 5 },
      { text: 'Mengadakan musyawarah terbuka untuk menyusun pembagian sesi acara yang tetap menghargai semua usulan', score: 4 },
      { text: 'Mengusulkan konsep lomba budaya tradisional yang dikemas secara modern agar menarik minat pegawai muda', score: 3 },
      { text: 'Melakukan pemungutan suara yang adil untuk menentukan acara utama sesuai kesepakatan bersama', score: 2 },
      { text: 'Menyusun jadwal dua hari terpisah bila anggaran dan waktu kantor memungkinkan untuk kedua kegiatan', score: 1 }
    ],
    explanation: 'Merangkul aspirasi lintas budaya dan generasi dalam satu rangkaian acara (skor 5) memperkuat kebersamaan seluruh pegawai.'
  },
  {
    id: 'tkp-sb-11',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Saat makan di warung bersama rekan kerja, seorang anak jalanan datang meminta makanan karena kelaparan. Sikap yang paling mencerminkan kepedulian sosial Anda adalah...',
    options: [
      { text: 'Membelikannya seporsi makanan yang layak dan menyapanya dengan santun', score: 5 },
      { text: 'Berbagi makanan baru yang bersih atau memberikan uang secukupnya untuk membeli makan', score: 4 },
      { text: 'Menanyakan kondisinya dengan ramah lalu memberikan minuman hangat dan camilan yang tersedia', score: 3 },
      { text: 'Memberikan sedikit uang saku sambil menasihatinya dengan lembut agar berhati-hati di jalan', score: 2 },
      { text: 'Menyarankan pemilik warung menyiapkan paket makan sederhana yang biayanya Anda tanggung', score: 1 }
    ],
    explanation: 'Membelikan makanan layak secara langsung dan santun (skor 5) memanusiakan sesama dengan penuh empati.'
  },

  // ===================== 3. PROFESIONALISME (11 Soal) =====================
  {
    id: 'tkp-pro-01',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda sudah merencanakan liburan akhir tahun bersama keluarga jauh hari sebelumnya. Tiba-tiba pada malam sebelum keberangkatan, kantor menghadapi audit mendadak dan atasan meminta bantuan data laporan yang hanya Anda kuasai detailnya. Sikap Anda adalah...',
    options: [
      { text: 'Menuntaskan penyusunan dan pengiriman data laporan penting tersebut sebelum berangkat serta memastikan tim bisa mengaksesnya', score: 5 },
      { text: 'Menjelaskan kepada keluarga untuk menunda keberangkatan beberapa jam hingga laporan audit selesai disusun', score: 4 },
      { text: 'Tetap berangkat sesuai rencana namun meluangkan waktu di perjalanan untuk mengirim data lewat surat elektronik', score: 3 },
      { text: 'Menyusun panduan ringkas akses data bagi rekan piket dan tetap siap dihubungi bila tim audit butuh klarifikasi', score: 2 },
      { text: 'Berkoordinasi dengan atasan agar pengumpulan data mentah diserahkan kepada rekan satu divisi sambil Anda pantau', score: 1 }
    ],
    explanation: 'Menuntaskan penuh data krusial sebelum berangkat dan memastikan akses tim (skor 5) menjaga komitmen kerja maupun rencana keluarga.'
  },
  {
    id: 'tkp-pro-02',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat Anda baru bekerja dan sedang fokus menyelesaikan laporan harian yang harus diserahkan sore ini, beberapa rekan kerja mengajak Anda keluar ngopi selama satu jam karena melihat pekerjaan terlihat santai. Sikap Anda adalah...',
    options: [
      { text: 'Menolak halus dan menjelaskan bahwa Anda ingin menuntaskan laporan tepat waktu terlebih dahulu', score: 5 },
      { text: 'Berjanji menyusul saat jam istirahat atau setelah seluruh laporan selesai diperiksa dan dikirim', score: 4 },
      { text: 'Mengajak mereka sekadar minum kopi di pantri kantor selama 10 menit sambil tetap memantau pekerjaan', score: 3 },
      { text: 'Membeli kopi pesan antar ke meja kerja bersama mereka agar bisa tetap mengobrol ringan sambil mengetik', score: 2 },
      { text: 'Ikut keluar selama 20 menit saja demi menjaga keakraban tim lalu mempercepat pengerjaan laporan setelahnya', score: 1 }
    ],
    explanation: 'Menolak halus demi menuntaskan laporan sesuai target waktu (skor 5) menunjukkan disiplin kerja tertinggi tanpa merusak hubungan rekan.'
  },
  {
    id: 'tkp-pro-03',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda ditugaskan menggantikan pekerjaan seorang rekan yang mendadak dirawat di rumah sakit, padahal tugas Anda sendiri memiliki tenggat waktu yang cukup ketat. Tindakan Anda adalah...',
    options: [
      { text: 'Mengatur ulang prioritas waktu kerja dan menyelesaikan kedua tanggung jawab secara tuntas sesuai tenggat', score: 5 },
      { text: 'Mengerjakan tugas utama hingga tuntas terlebih dahulu lalu segera menuntaskan tugas rekan tersebut', score: 4 },
      { text: 'Berdiskusi dengan atasan mengenai penyesuaian jadwal atau dukungan tim agar mutu kedua pekerjaan terjaga', score: 3 },
      { text: 'Menyelesaikan bagian paling mendesak dari tugas rekan lalu melaporkan sisa pekerjaannya ke koordinator', score: 2 },
      { text: 'Mengajukan permohonan pembagian beban tugas rekan kepada beberapa staf agar selesai lebih cepat', score: 1 }
    ],
    explanation: 'Mengelola prioritas pribadi dan memikul penuh tanggung jawab darurat secara tuntas (skor 5) mencerminkan profesionalitas tinggi.'
  },
  {
    id: 'tkp-pro-04',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda menyadari adanya kekeliruan perhitungan pada laporan keuangan yang terlanjur Anda kirimkan kepada atasan satu jam lalu. Sikap Anda yang paling profesional adalah...',
    options: [
      { text: 'Segera mengakui kekeliruan kepada atasan, meminta maaf, dan mengirimkan laporan revisi secepatnya', score: 5 },
      { text: 'Langsung memperbaiki data yang keliru dan mengirim ulang berkas revisi disertai catatan perubahan', score: 4 },
      { text: 'Memverifikasi ulang seluruh angka bersama rekan bagian keuangan sebelum melaporkan revisinya ke atasan', score: 3 },
      { text: 'Menyiapkan versi perbaikan terlebih dahulu dan menyampaikannya saat sesi evaluasi sore dengan atasan', score: 2 },
      { text: 'Menghubungi sekretaris atasan untuk menarik berkas lama sambil menyiapkan perbaikan data secara teliti', score: 1 }
    ],
    explanation: 'Mengakui kekeliruan secara terbuka dan langsung mengirim revisi (skor 5) adalah wujud akuntabilitas cepat dan transparan.'
  },
  {
    id: 'tkp-pro-05',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Dalam situasi rapat tim, usulan program yang sudah Anda siapkan dengan matang ditolak oleh pimpinan karena dianggap belum sesuai anggaran tahun berjalan. Reaksi Anda adalah...',
    options: [
      { text: 'Menerima keputusan dengan lapang dada, mencatat masukan pimpinan, dan menyempurnakan usulan agar efisien', score: 5 },
      { text: 'Menanyakan aspek anggaran yang perlu disesuaikan agar usulan layak diajukan pada periode berikutnya', score: 4 },
      { text: 'Menghormati keputusan pimpinan dan aktif mendukung penyempurnaan program rekan lain yang disetujui', score: 3 },
      { text: 'Menyimpan dokumen usulan tersebut sebagai bahan referensi rapat evaluasi anggaran pertengahan tahun', score: 2 },
      { text: 'Meminta izin memaparkan versi ringkas berbiaya lebih hemat di luar forum rapat bila pimpinan berkenan', score: 1 }
    ],
    explanation: 'Menerima keputusan dengan lapang dada sekaligus proaktif memperbaiki rancangan (skor 5) menunjukkan kedewasaan profesional.'
  },
  {
    id: 'tkp-pro-06',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Hampir sebagian besar rekan di ruangan Anda memiliki kebiasaan pulang 15 menit lebih awal dari jam kerja resmi apabila atasan sedang dinas luar. Sikap Anda adalah...',
    options: [
      { text: 'Tetap bekerja dan pulang sesuai jam kerja resmi sambil menjaga kualitas penyelesaian tugas harian', score: 5 },
      { text: 'Mengajak rekan terdekat tetap tertib jam pulang resmi sembari memberi contoh disiplin kerja', score: 4 },
      { text: 'Memanfaatkan 15 menit terakhir untuk merapikan arsip dan menyusun rencana kerja esok hari hingga jam pulang', score: 3 },
      { text: 'Tetap berada di meja kerja hingga jam resmi selesai tanpa mengomentari kebiasaan rekan lain', score: 2 },
      { text: 'Mengusulkan pengingat otomatis jadwal presensi pulang di grup internal agar kedisiplinan terjaga', score: 1 }
    ],
    explanation: 'Konsisten mematuhi jam kerja resmi dan menjaga produktivitas meski tanpa pengawasan (skor 5) adalah ciri integritas ASN.'
  },
  {
    id: 'tkp-pro-07',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda mengalami kegagalan dalam uji kompetensi sertifikasi profesi yang penting bagi peningkatan kinerja unit kerja Anda. Sikap Anda selanjutnya adalah...',
    options: [
      { text: 'Mengevaluasi materi yang masih lemah, menyusun jadwal belajar terstruktur, dan bersiap mengikuti ujian ulang', score: 5 },
      { text: 'Menerima hasil dengan tenang dan meminta bimbingan rekan yang sudah lebih dulu lulus sertifikasi', score: 4 },
      { text: 'Menjadikan pengalaman tersebut evaluasi diri untuk memperdalam praktik kerja sehari-hari di unit', score: 3 },
      { text: 'Mengumpulkan bank soal latihan tambahan sambil menunggu pembukaan jadwal sertifikasi periode berikutnya', score: 2 },
      { text: 'Mengikuti pelatihan penyegaran daring sebelum mendaftar kembali pada kesempatan ujian mendatang', score: 1 }
    ],
    explanation: 'Evaluasi kelemahan secara spesifik, rencana belajar terstruktur, dan tekad ikut ulang (skor 5) paling cepat membangun kompetensi.'
  },
  {
    id: 'tkp-pro-08',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Atasan mempercayakan Anda menyimpan dokumen evaluasi kinerja rahasia seluruh pegawai, termasuk nama kandidat promosi yang salah satunya adalah Anda sendiri, dengan pesan agar berkas tidak dibuka sebelum rapat resmi. Tindakan Anda adalah...',
    options: [
      { text: 'Menjaga amanah dengan menyimpan dokumen di tempat terkunci dan tidak membukanya hingga rapat resmi', score: 5 },
      { text: 'Menyimpan berkas secara aman dan langsung menyerahkannya kembali kepada atasan begitu ia tiba', score: 4 },
      { text: 'Menitipkan amplop tersegel tersebut di brankas khusus bagian kepegawaian dengan tanda terima resmi', score: 3 },
      { text: 'Memastikan segel amplop tetap utuh di laci pribadi tanpa membicarakan isinya dengan siapa pun', score: 2 },
      { text: 'Mengonfirmasi kepada atasan lokasi penyimpanan paling aman sambil menjaga dokumen tetap tertutup rapat', score: 1 }
    ],
    explanation: 'Menjaga amanah kerahasiaan secara penuh hingga rapat resmi (skor 5) adalah standar etika jabatan yang tidak boleh ditawar.'
  },
  {
    id: 'tkp-pro-09',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Ketika mendapat tugas baru yang tingkat kesulitannya di atas pengalaman Anda sebelumnya, sikap yang Anda ambil adalah...',
    options: [
      { text: 'Menjadikannya tantangan berkembang, mempelajari referensi, dan berdiskusi bila ada kendala teknis', score: 5 },
      { text: 'Menerima tugas dengan penuh tanggung jawab dan berusaha menyelesaikannya sesuai arahan atasan', score: 4 },
      { text: 'Meminta pendampingan rekan senior sejak awal agar langkah pengerjaan tetap sesuai standar', score: 3 },
      { text: 'Memecah tugas menjadi bagian kecil dan mengerjakan yang sudah dipahami terlebih dahulu', score: 2 },
      { text: 'Mengusulkan pembagian peran dalam tim kecil supaya ada rekan yang membantu meninjau hasil kerja', score: 1 }
    ],
    explanation: 'Menyambut tantangan dengan kemauan belajar aktif dan konsultasi terarah (skor 5) mendorong pertumbuhan kompetensi profesional.'
  },
  {
    id: 'tkp-pro-10',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Perusahaan/instansi mengalami efisiensi anggaran sehingga proyek kegiatan tahunan yang Anda pimpin hanya memperoleh 60% dana dari rencana awal. Langkah manajerial Anda adalah...',
    options: [
      { text: 'Menyusun ulang prioritas program dengan memfokuskan dana pada sasaran utama agar tujuan tetap efektif', score: 5 },
      { text: 'Mengajak tim berdiskusi mencari metode pelaksanaan yang lebih hemat biaya namun tetap berkualitas', score: 4 },
      { text: 'Melaporkan penyesuaian target keluaran kegiatan kepada pimpinan sesuai pagu anggaran yang tersedia', score: 3 },
      { text: 'Menjajaki kolaborasi sumber daya dengan unit kerja lain yang memiliki agenda kegiatan serupa', score: 2 },
      { text: 'Mengurangi skala kegiatan pendukung sambil mempertahankan agenda inti sesuai anggaran yang ada', score: 1 }
    ],
    explanation: 'Menata ulang prioritas sasaran utama agar dampak program tetap terjaga (skor 5) menunjukkan kecakapan manajerial di tengah keterbatasan.'
  },
  {
    id: 'tkp-pro-11',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat sedang mengerjakan tugas dengan tenggat 1 jam lagi di ruang kerja, rekan dari divisi sebelah meminta bantuan Anda mencarikan arsip lama di gudang. Sikap Anda yang paling tepat adalah...',
    options: [
      { text: 'Menjelaskan tenggat mendesak dengan sopan dan berjanji membantu setelahnya atau mengarahkan ke indeks arsip', score: 5 },
      { text: 'Menunjukkan lokasi rak arsip secara singkat di denah gudang agar tidak mengganggu penyelesaian tugas utama', score: 4 },
      { text: 'Menyarankannya berkoordinasi dengan petugas kearsipan resmi yang sedang bertugas hari itu', score: 3 },
      { text: 'Mengirimkan salinan daftar arsip digital yang mungkin sudah tersimpan di folder bersama kantor', score: 2 },
      { text: 'Meminta rekan tersebut meninggalkan catatan nomor arsip di meja Anda untuk dicari setelah tenggat lewat', score: 1 }
    ],
    explanation: 'Komunikasi santun mengenai prioritas tenggat sambil tetap memberi solusi awal (skor 5) menjaga ketuntasan kerja dan hubungan baik.'
  },

  // ===================== 4. JEJARING KERJA (11 Soal) =====================
  {
    id: 'tkp-jk-01',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda ditunjuk sebagai ketua tim lintas unit kerja untuk menyelesaikan proyek strategis dalam waktu dua minggu. Pada awal pembentukan tim, langkah paling efektif yang Anda lakukan adalah...',
    options: [
      { text: 'Menggelar rapat penyamaan visi, memetakan keahlian anggota, dan membagi peran serta target secara terbuka', score: 5 },
      { text: 'Mengumpulkan seluruh anggota untuk saling berkenalan dan mendengarkan usulan awal mengenai rencana kerja', score: 4 },
      { text: 'Menyusun jadwal kerja rinci terlebih dahulu lalu mendiskusikan penyesuaian pembagian tugas dengan tiap unit', score: 3 },
      { text: 'Membagi tugas secara merata berdasarkan urutan daftar anggota agar tiap unit segera mulai bekerja', score: 2 },
      { text: 'Meminta perwakilan senior tiap unit mengusulkan daftar anggota yang siap menangani bagian teknis', score: 1 }
    ],
    explanation: 'Menyamakan visi, memetakan keahlian, dan membagi peran secara terbuka sejak awal (skor 5) membangun sinergi tim lintas unit.'
  },
  {
    id: 'tkp-jk-02',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Salah satu mitra kerja dalam tim proyek tampak kehilangan semangat dan kinerjanya melambat di tengah proses pengerjaan. Sebagai sesama anggota tim, tindakan Anda adalah...',
    options: [
      { text: 'Mengajak berdialog hangat untuk mengetahui kendalanya, memberi dukungan, dan menawarkan bantuan bersama', score: 5 },
      { text: 'Mengingatkannya secara baik-baik tentang tenggat bersama dan menanyakan bagian mana yang perlu dibantu', score: 4 },
      { text: 'Mengajak seluruh tim mengadakan sesi evaluasi ringan untuk saling mengecek progres dan kendala masing-masing', score: 3 },
      { text: 'Melaporkan situasi hambatan tersebut kepada ketua tim agar dilakukan penyesuaian beban kerja yang adil', score: 2 },
      { text: 'Membantunya menyusun daftar langkah kerja kecil supaya tugasnya terasa lebih ringan untuk dilanjutkan', score: 1 }
    ],
    explanation: 'Pendekatan personal yang hangat, empatik, dan solutif (skor 5) memulihkan motivasi rekan tanpa membuatnya merasa diawasi.'
  },
  {
    id: 'tkp-jk-03',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Dalam sebuah forum koordinasi antarinstansi, Anda memiliki gagasan solusi yang berbeda tajam dengan perwakilan instansi mitra. Bagaimana cara Anda menyampaikan pendapat?',
    options: [
      { text: 'Menyampaikan gagasan lugas berbasis data dengan santun dan membuka ruang diskusi mencari titik temu', score: 5 },
      { text: 'Mendengarkan argumen mitra hingga tuntas terlebih dahulu lalu memaparkan perspektif dari instansi Anda', score: 4 },
      { text: 'Mengajukan perbandingan kelebihan kedua opsi secara tertulis kepada moderator agar dibahas objektif', score: 3 },
      { text: 'Mengusulkan pembentukan tim kecil teknis pascarapat untuk mendalami kedua alternatif gagasan', score: 2 },
      { text: 'Menyampaikan catatan perbedaan pandangan secara halus agar tetap menjaga suasana rapat yang kondusif', score: 1 }
    ],
    explanation: 'Komunikasi asertif berbasis data yang santun dan terbuka pada titik temu (skor 5) menjaga kualitas keputusan sekaligus kemitraan.'
  },
  {
    id: 'tkp-jk-04',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda dimutasi ke kantor baru di mana sebagian besar pegawainya sudah lama bekerja bersama dan tampak kurang terbuka terhadap pegawai baru. Sikap Anda untuk membangun jejaring kerja adalah...',
    options: [
      { text: 'Proaktif memperkenalkan diri, bersikap ramah, mempelajari budaya kerja tim, dan ringan tangan membantu', score: 5 },
      { text: 'Menunjukkan kinerja yang rapi dan konsisten sambil menyapa rekan-rekan baru di sela jam istirahat', score: 4 },
      { text: 'Bertanya kepada atasan atau mentor unit mengenai alur koordinasi serta kebiasaan kerja rekan-rekan', score: 3 },
      { text: 'Mengikuti kegiatan informal kantor seperti makan siang bersama agar lebih cepat akrab dengan tim baru', score: 2 },
      { text: 'Fokus menyelesaikan tugas pembuka dengan baik sebagai pembuktian awal sebelum membangun kedekatan', score: 1 }
    ],
    explanation: 'Inisiatif ramah, cepat memahami budaya kerja, dan ringan tangan membantu (skor 5) paling cepat membangun kepercayaan.'
  },
  {
    id: 'tkp-jk-05',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Saat melakukan kerja sama lintas divisi, terjadi miskomunikasi yang membuat hasil pekerjaan terlambat satu hari dari jadwal yang disepakati. Tindakan tim yang paling konstruktif adalah...',
    options: [
      { text: 'Menggelar evaluasi bersama untuk menelusuri celah komunikasi, memperbaikinya, dan menyepakati percepatan', score: 5 },
      { text: 'Berkoordinasi langsung dengan narahubung divisi terkait untuk segera menuntaskan sisa pekerjaan bersama', score: 4 },
      { text: 'Menyusun jadwal revisi yang disepakati kedua divisi sambil melaporkan penyesuaian kepada pimpinan', score: 3 },
      { text: 'Membuat saluran komunikasi tertulis tunggal agar instruksi lanjutan antar-divisi tercatat rapi', score: 2 },
      { text: 'Mencatat penyebab keterlambatan secara objektif sebagai bahan perbaikan kerja sama proyek berikutnya', score: 1 }
    ],
    explanation: 'Evaluasi bersama tanpa saling menyalahkan disertai langkah percepatan (skor 5) memperbaiki alur koordinasi secara tuntas.'
  },
  {
    id: 'tkp-jk-06',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Telepon di meja rekan kerja Anda terus berdering sementara ia sedang keluar ruangan mengikuti rapat singkat. Apa yang sebaiknya Anda lakukan?',
    options: [
      { text: 'Mengangkat telepon sopan, menginfokan rekan sedang rapat, lalu mencatat identitas dan pesan lengkap', score: 5 },
      { text: 'Mengangkat telepon dengan ramah dan meminta penelepon menghubungi kembali 30 menit lagi', score: 4 },
      { text: 'Mengangkat telepon sebentar untuk menanyakan urgensinya lalu mengirim pesan singkat kepada rekan Anda', score: 3 },
      { text: 'Mengirimkan pesan instan kepada rekan Anda bahwa ada telepon masuk berulang di meja kerjanya', score: 2 },
      { text: 'Menanyakan kepada sekretaris unit apakah panggilan tersebut perlu diteruskan ke saluran lain', score: 1 }
    ],
    explanation: 'Mengangkat telepon dengan sopan dan mencatat pesan lengkap (skor 5) menjaga kelancaran komunikasi organisasi dan pelayanan.'
  },
  {
    id: 'tkp-jk-07',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Rekan kerja satu tim Anda mengalami cedera ringan di tangannya sehingga kesulitan mengetik laporan harian yang saling terhubung dengan laporan Anda dan harus dikumpulkan hari ini juga. Sikap Anda adalah...',
    options: [
      { text: 'Membantu pengetikan dan sinkronisasi laporan bersama agar seluruh target tim tuntas tepat waktu', score: 5 },
      { text: 'Menyelesaikan bagian laporan Anda lebih dulu lalu segera membantu mengetikkan laporan rekan tersebut', score: 4 },
      { text: 'Mengajak rekan membaca poin-poin laporannya sementara Anda menginputnya memakai fitur dikte atau ketik cepat', score: 3 },
      { text: 'Menghubungi koordinator tim agar membagi pengetikan laporan rekan yang cedera ke beberapa anggota', score: 2 },
      { text: 'Menyiapkan format template laporan terlebih dahulu agar rekan tinggal mengisi bagian ringkasnya', score: 1 }
    ],
    explanation: 'Kolaborasi langsung membantu mengetik dan menyelaraskan laporan (skor 5) menyelamatkan target tim sekaligus menunjukkan empati.'
  },
  {
    id: 'tkp-jk-08',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Seorang staf baru di tim Anda tampak canggung dan sering keliru menjalankan prosedur kerja sehingga memperlambat alur tim. Sebagai rekan kerja yang lebih berpengalaman, sikap Anda adalah...',
    options: [
      { text: 'Membimbingnya sabar, membagikan panduan praktis alur kerja, dan membuka ruang bertanya kapan saja', score: 5 },
      { text: 'Memberikan contoh hasil kerja yang benar beserta catatan langkah agar ia mudah mempelajarinya', score: 4 },
      { text: 'Mengajaknya duduk berdekatan saat mengerjakan tugas pertama supaya bisa langsung memandu bila keliru', score: 3 },
      { text: 'Mengingatkannya dengan ramah setiap ada langkah yang kurang tepat agar segera diperbaiki', score: 2 },
      { text: 'Mengusulkan kepada koordinator agar staf baru tersebut dipasangkan dengan mentor tetap selama orientasi', score: 1 }
    ],
    explanation: 'Pendampingan sabar dengan panduan praktis dan keterbukaan bertanya (skor 5) mempercepat kemandirian staf baru.'
  },
  {
    id: 'tkp-jk-09',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Unit kerja Anda meraih penghargaan kinerja terbaik tahun ini. Saat diminta menjelaskan kunci keberhasilan tim dalam forum instansi, pernyataan yang paling mencerminkan semangat jejaring kerja adalah...',
    options: [
      { text: 'Keberhasilan diraih berkat soliditas seluruh anggota yang saling mendukung dan terbuka berkomunikasi', score: 5 },
      { text: 'Tim bekerja disiplin sesuai target harian dan arahan pimpinan secara konsisten sepanjang tahun', score: 4 },
      { text: 'Capaian ini merupakan buah sinergi antarunit yang sigap membantu saat ada kendala di lapangan', score: 3 },
      { text: 'Setiap anggota menjalankan perannya dengan penuh dedikasi dan keahlian di bidang masing-masing', score: 2 },
      { text: 'Evaluasi rutin dan keterbukaan terhadap masukan membuat tim terus berbenah hingga meraih hasil terbaik', score: 1 }
    ],
    explanation: 'Menekankan soliditas, saling dukung, dan komunikasi terbuka seluruh anggota (skor 5) memperkuat ikatan jejaring kerja.'
  },
  {
    id: 'tkp-jk-10',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda mengetahui ada dua rekan satu tim yang sedang terlibat konflik pribadi sehingga enggan berkoordinasi dalam pekerjaan. Sebagai anggota tim, sikap Anda adalah...',
    options: [
      { text: 'Berinisiatif menjadi penengah netral agar keduanya memisahkan urusan pribadi dari profesionalitas kerja', score: 5 },
      { text: 'Menjadi penghubung koordinasi kerja sementara sembari mendorong keduanya berdamai secara santun', score: 4 },
      { text: 'Mengajak masing-masing pihak berbicara santai agar bersedia menurunkan ego demi kelancaran target tim', score: 3 },
      { text: 'Mengusulkan pembagian peran tertulis yang jelas supaya koordinasi kerja tetap berjalan objektif', score: 2 },
      { text: 'Berkonsultasi secara bijak dengan koordinator tim agar konflik tidak berlarut mengganggu suasana kerja', score: 1 }
    ],
    explanation: 'Menjadi penengah netral yang mendorong profesionalitas (skor 5) memulihkan koordinasi tim tanpa memihak.'
  },
  {
    id: 'tkp-jk-11',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Ketika koordinator tim Anda tampak kewalahan mengatur jadwal pembagian tugas hingga mendekati tenggat, tindakan anggota tim yang paling tepat adalah...',
    options: [
      { text: 'Menyemangati dan menawarkan bantuan menyusun daftar prioritas tugas agar seluruh tim selesai tepat waktu', score: 5 },
      { text: 'Proaktif menanyakan bagian pekerjaan mendesak yang bisa segera Anda ambil alih tanpa menunggu perintah', score: 4 },
      { text: 'Mengajak rekan lain merapikan progres masing-masing supaya koordinator mudah memantau sisa pekerjaan', score: 3 },
      { text: 'Menawarkan diri menjadi notulis rapat singkat guna memastikan pembagian tenggat tercatat rapi', score: 2 },
      { text: 'Tetap menyelesaikan tugas bagian Anda lebih awal sehingga koordinator dapat fokus pada bagian lain', score: 1 }
    ],
    explanation: 'Inisiatif menyemangati sekaligus membantu menata daftar prioritas tim (skor 5) meringankan beban koordinator secara elegan.'
  },

  // ===================== 5. ADAPTASI TIK (11 Soal) =====================
  {
    id: 'tkp-tik-01',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Instansi tempat Anda bekerja mulai beralih dari sistem persuratan manual ke aplikasi tata naskah dinas elektronik (e-office), namun sebagian pegawai senior kesulitan menggunakannya. Sikap Anda adalah...',
    options: [
      { text: 'Mempelajari aplikasi hingga mahir lalu berinisiatif mendampingi pegawai senior secara sabar', score: 5 },
      { text: 'Mengikuti pelatihan resmi dengan tekun dan segera menerapkan aplikasi pada seluruh tugas harian Anda', score: 4 },
      { text: 'Mengusulkan kepada tim IT agar dibuatkan panduan langkah bergambar yang mudah dibaca seluruh pegawai', score: 3 },
      { text: 'Menggunakan sistem baru secara konsisten pada alur kerja Anda sebagai contoh bagi rekan satu ruangan', score: 2 },
      { text: 'Menyarankan pembentukan meja bantuan teknis sementara selama masa transisi dari surat manual ke e-office', score: 1 }
    ],
    explanation: 'Menguasai sistem baru sekaligus proaktif mendampingi pegawai senior (skor 5) mempercepat transformasi digital seluruh unit.'
  },
  {
    id: 'tkp-tik-02',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Salah seorang rekan mengajak Anda menyimpan dan membagikan dokumen data kependudukan warga melalui layanan penyimpanan awan pribadi gratisan agar lebih mudah diakses dari rumah. Sikap Anda adalah...',
    options: [
      { text: 'Menolak santun karena risiko kebocoran data dan mengusulkan pemanfaatan server resmi terenkripsi milik instansi', score: 5 },
      { text: 'Menyarankan rekan berkonsultasi lebih dulu dengan tim keamanan IT sebelum mengunggah dokumen ke awan pribadi', score: 4 },
      { text: 'Mengusulkan penggunaan akses jarak jauh resmi (VPN) kantor apabila tim memang perlu bekerja dari rumah', score: 3 },
      { text: 'Menjelaskan bahwa hanya dokumen non-pribadi yang boleh dibagikan di luar jaringan internal instansi', score: 2 },
      { text: 'Meminta atasan menetapkan panduan resmi lokasi penyimpanan berkas kerja jarak jauh agar tim seragam', score: 1 }
    ],
    explanation: 'Menolak tegas namun santun demi keamanan data pribadi warga serta mengarahkan ke server resmi (skor 5) adalah standar literasi siber ASN.'
  },
  {
    id: 'tkp-tik-03',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Di tengah proses pengiriman laporan mendadak melalui komputer kantor, perangkat komputer tiba-tiba mati total akibat gangguan listrik sementara sebagian laporan belum terkirim. Tindakan cepat Anda adalah...',
    options: [
      { text: 'Memanfaatkan perangkat kerja cadangan yang aman untuk menyelesaikan pengiriman sambil melapor ke tim teknis', score: 5 },
      { text: 'Meminjam komputer rekan kerja yang sedang tidak terpakai guna menuntaskan pengiriman laporan segera', score: 4 },
      { text: 'Mengakses salinan cadangan laporan dari penyimpanan awan resmi kantor melalui gawai dinas terotorisasi', score: 3 },
      { text: 'Menghubungi teknisi listrik/IT segera sambil menginformasikan potensi jeda pengiriman kepada atasan', score: 2 },
      { text: 'Menyiapkan dokumen cetak sementara untuk dikirim langsung apabila gangguan perangkat berlangsung lama', score: 1 }
    ],
    explanation: 'Menggunakan perangkat cadangan aman sambil melapor ke tim teknis (skor 5) menjaga ketepatan tenggat dan keamanan data.'
  },
  {
    id: 'tkp-tik-04',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat mengetik laporan penting, Anda menerima pesan surel berisi tautan "Pembaruan Akun Kepegawaian Mendesak" dari alamat pengirim yang mencurigakan. Tindakan Anda yang paling tepat adalah...',
    options: [
      { text: 'Tidak mengeklik tautan, memverifikasi ke tim IT resmi, dan melaporkan indikasi phishing agar pegawai waspada', score: 5 },
      { text: 'Mengabaikan tautan dan langsung mengecek status akun dengan mengetik alamat portal resmi di peramban', score: 4 },
      { text: 'Menghapus surel mencurigakan tersebut lalu mengingatkan rekan satu ruangan untuk berhati-hati', score: 3 },
      { text: 'Mengambil tangkapan layar alamat pengirimnya untuk ditanyakan kepada admin kepegawaian kantor', score: 2 },
      { text: 'Membiarkan surel di folder spam sambil menunggu pengumuman resmi dari bagian IT bila ada pembaruan', score: 1 }
    ],
    explanation: 'Tidak mengeklik tautan, memverifikasi, dan melapor ke tim IT (skor 5) melindungi diri sekaligus seluruh jaringan instansi.'
  },
  {
    id: 'tkp-tik-05',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Sebagai upaya pengurangan penggunaan kertas (paperless) sesuai arahan pimpinan, langkah inovasi teknologi yang paling efektif Anda terapkan di unit kerja adalah...',
    options: [
      { text: 'Memaksimalkan formulir digital, tanda tangan elektronik resmi, dan arsip kolaboratif jaringan kantor', score: 5 },
      { text: 'Mengirimkan seluruh undangan, bahan rapat, dan notulen secara penuh melalui surel resmi instansi', score: 4 },
      { text: 'Membangun folder arsip bersama berbasis server kantor agar pegawai tidak perlu mencetak salinan masing-masing', score: 3 },
      { text: 'Mengimbau rekan kerja hanya mencetak dokumen yang secara regulasi memang wajib berbentuk fisik', score: 2 },
      { text: 'Menggunakan fitur pratinjau digital dan pencetakan dua sisi bila dokumen fisik masih benar-benar diperlukan', score: 1 }
    ],
    explanation: 'Digitalisasi menyeluruh memakai formulir, tanda tangan elektronik, dan arsip jaringan (skor 5) paling efektif mewujudkan kantor paperless.'
  },
  {
    id: 'tkp-tik-06',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Atasan meminta Anda mempelajari perangkat lunak analisis data terbaru yang belum pernah digunakan di kantor dalam waktu singkat untuk kebutuhan penyajian laporan triwulan. Sikap Anda adalah...',
    options: [
      { text: 'Antusias mempelajari modul resminya mandiri dan langsung mempraktikkannya pada sampel data kerja', score: 5 },
      { text: 'Mengikuti pelatihan daring singkat atau berdiskusi dengan kenalan yang sudah menguasai perangkat lunak itu', score: 4 },
      { text: 'Mempelajari fitur-fitur inti yang paling dibutuhkan lebih dulu agar penyajian laporan tetap tepat waktu', score: 3 },
      { text: 'Mengajak rekan satu tim belajar bersama membagi eksplorasi fitur guna mempercepat penguasaan aplikasi', score: 2 },
      { text: 'Menyiapkan data laporan dalam format standar terlebih dahulu sambil menyesuaikan ke perangkat lunak baru', score: 1 }
    ],
    explanation: 'Belajar mandiri lewat dokumentasi resmi dan langsung praktik pada sampel data (skor 5) paling cepat membangun penguasaan teknis.'
  },
  {
    id: 'tkp-tik-07',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Anda melihat banyak pegawai di kantor masih menggunakan kata sandi yang sama dan mudah ditebak untuk berbagai akun aplikasi layanan publik. Sikap Anda adalah...',
    options: [
      { text: 'Mengingatkan pentingnya sandi unik serta 2FA dan mengusulkan sosialisasi keamanan akun ke tim IT', score: 5 },
      { text: 'Mengubah kata sandi akun kerja Anda menjadi kombinasi kuat dan mengajak rekan terdekat melakukan hal sama', score: 4 },
      { text: 'Membagikan panduan singkat cara menyusun kata sandi aman yang mudah diingat di grup internal unit', score: 3 },
      { text: 'Melaporkan temuan kebiasaan berisiko tersebut secara objektif dalam rapat evaluasi bidang IT', score: 2 },
      { text: 'Menyarankan penggunaan pengelola kata sandi resmi atau tepercaya saat berdiskusi santai dengan rekan', score: 1 }
    ],
    explanation: 'Edukasi langsung disertai usulan sosialisasi resmi bersama tim IT (skor 5) membangun budaya keamanan siber kolektif.'
  },
  {
    id: 'tkp-tik-08',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat mengikuti rapat koordinasi daring (video conference) dengan peserta dari berbagai daerah, koneksi internet di ruangan Anda tiba-tiba tidak stabil sehingga suara terputus-putus. Tindakan Anda adalah...',
    options: [
      { text: 'Mematikan kamera untuk hemat bandwidth, beralih ke jaringan cadangan, dan gunakan kolom chat resmi', score: 5 },
      { text: 'Segera berpindah ke ruangan dengan sinyal lebih stabil sambil menginformasikan kendala di kolom pesan rapat', score: 4 },
      { text: 'Meminta izin moderator menyampaikan tanggapan secara tertulis melalui chat hingga kualitas sinyal membaik', score: 3 },
      { text: 'Menghubungkan perangkat ke tethering ponsel pribadi supaya audio rapat tetap terdengar jelas', score: 2 },
      { text: 'Mengikuti jalannya rapat dengan audio saja lalu mengirimkan masukan lengkap lewat notula setelah rapat', score: 1 }
    ],
    explanation: 'Kombinasi mematikan kamera, beralih ke jaringan cadangan, dan memakai chat resmi (skor 5) menjaga partisipasi rapat tetap lancar.'
  },
  {
    id: 'tkp-tik-09',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Perusahaan/instansi mengalami pembaruan sistem absensi dan pelaporan kinerja berbasis aplikasi ponsel pintar, namun ada pegawai yang mengeluhkan ponselnya memiliki memori terbatas. Sebagai bagian dari tim pengelola, usulan Anda adalah...',
    options: [
      { text: 'Mengusulkan versi web ringan atau terminal komputer absensi di kantor sebagai alternatif terintegrasi', score: 5 },
      { text: 'Membantu pegawai memandu akses melalui peramban web bila tersedia atau merapikan ruang penyimpanan ponsel', score: 4 },
      { text: 'Mencatat keluhan kendala perangkat untuk disampaikan ke tim pengembang agar ukuran aplikasi dioptimalkan', score: 3 },
      { text: 'Menyediakan perangkat tablet khusus di meja lobi sebagai fasilitas presensi bersama bagi yang terkendala', score: 2 },
      { text: 'Menyiapkan mekanisme verifikasi presensi manual tervalidasi atasan sementara waktu selama masa penyesuaian', score: 1 }
    ],
    explanation: 'Menyediakan alternatif versi web ringan atau terminal kantor yang tetap terintegrasi (skor 5) menjaga inklusivitas dan integritas sistem.'
  },
  {
    id: 'tkp-tik-10',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Perkembangan kecerdasan buatan (AI) mulai banyak digunakan untuk membantu penyusunan draf tulisan. Bagaimana sikap bijak seorang ASN dalam memanfaatkannya untuk tugas kantor?',
    options: [
      { text: 'Memanfaatkannya sebagai alat bantu tanpa memasukkan data rahasia, lalu memverifikasi fakta secara penuh', score: 5 },
      { text: 'Menggunakannya sebatas mencari inspirasi kerangka tulisan lalu menyusun seluruh naskah akhir secara manual', score: 4 },
      { text: 'Memakainya untuk mengecek ejaan dan kerapian kalimat dari dokumen non-rahasia yang sudah Anda tulis', score: 3 },
      { text: 'Mengusulkan penyusunan pedoman etika dan batas keamanan penggunaan AI di lingkungan kerja instansi', score: 2 },
      { text: 'Tetap mengutamakan referensi regulasi resmi dalam menyusun naskah sambil mempelajari pemanfaatan AI aman', score: 1 }
    ],
    explanation: 'Memanfaatkan AI secara produktif tanpa membocorkan data rahasia serta tetap memverifikasi fakta (skor 5) adalah sikap adaptif dan akuntabel.'
  },
  {
    id: 'tkp-tik-11',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'File presentasi penting untuk rapat pimpinan besok pagi tiba-tiba rusak (corrupt) karena serangan virus dari flashdisk lama. Langkah pencegahan dan penyelesaian terbaik Anda adalah...',
    options: [
      { text: 'Memulihkan versi backup dari penyimpanan resmi kantor, berkoordinasi dengan IT, dan rutin mencadangkan', score: 5 },
      { text: 'Segera menghubungi tim IT untuk pemulihan data dan pembersihan perangkat sambil menyiapkan ulang poin inti', score: 4 },
      { text: 'Mengecek salinan file yang mungkin pernah dikirim melalui surel dinas sebelumnya sambil melapor ke tim IT', score: 3 },
      { text: 'Menggunakan komputer bersih berantivirus resmi untuk menyusun ulang bahan presentasi dari data sumber', score: 2 },
      { text: 'Melaporkan kendala teknis kepada pimpinan sembari berupaya memulihkan berkas bersama tim IT kantor', score: 1 }
    ],
    explanation: 'Memulihkan dari backup resmi, menggandeng IT untuk pembersihan malware, dan membiasakan backup rutin (skor 5) paling aman dan tuntas.'
  },

  // ===================== 6. ANTI RADIKALISME (11 Soal) =====================
  {
    id: 'tkp-ar-01',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda menemukan seorang rekan kerja sering membagikan artikel di grup obrolan kantor yang mengajak menolak dasar negara Pancasila dan menyudutkan kelompok warga tertentu. Sikap Anda yang paling tepat adalah...',
    options: [
      { text: 'Menegur santun bahwa ASN setia pada Pancasila dan UUD 1945, serta melapor ke atasan bila berlanjut', score: 5 },
      { text: 'Memberikan klarifikasi berbasis regulasi ASN di grup agar rekan lain tidak terpengaruh ajakan tersebut', score: 4 },
      { text: 'Mengajak rekan tersebut berdiskusi secara pribadi untuk meluruskan pemahamannya dengan tenang', score: 3 },
      { text: 'Mengingatkan seluruh anggota grup agar menjaga konten obrolan tetap netral dan fokus pada urusan dinas', score: 2 },
      { text: 'Mengambil tangkapan layar pesan tersebut sebagai arsip laporan ke bagian kepatuhan internal kantor', score: 1 }
    ],
    explanation: 'Teguran santun namun tegas disertai jalur pelaporan berjenjang bila berlanjut (skor 5) menjaga ketertiban ideologi ASN.'
  },
  {
    id: 'tkp-ar-02',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Di lingkungan tempat tinggal Anda muncul kelompok tertutup yang kerap menyebarkan kebencian dan membenarkan tindakan kekerasan terhadap pihak yang berbeda pandangan. Sebagai warga yang peduli, tindakan Anda adalah...',
    options: [
      { text: 'Melaporkan aktivitas mencurigakan ke pengurus RT/RW dan aparat berwenang serta mengajak warga waspada', score: 5 },
      { text: 'Berdiskusi dengan tokoh masyarakat setempat untuk merumuskan langkah pencegahan dan dialog lingkungan', score: 4 },
      { text: 'Mengingatkan anggota keluarga dan tetangga terdekat agar tidak terpengaruh ajakan kelompok tertutup itu', score: 3 },
      { text: 'Mengusulkan pengaktifan kembali kegiatan siskamling dan pertemuan rutin warga guna memantau keamanan', score: 2 },
      { text: 'Mengumpulkan informasi awal secara hati-hati dari pengurus lingkungan sebelum meneruskannya ke pihak berwajib', score: 1 }
    ],
    explanation: 'Deteksi dini dengan melapor ke pengurus lingkungan dan aparat berwenang (skor 5) paling tepat tanpa main hakim sendiri.'
  },
  {
    id: 'tkp-ar-03',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang teman lama mengajak Anda bergabung dalam komunitas daring yang mengklaim memiliki tujuan sosial, namun materi diskusinya selalu mendorong intoleransi dan penolakan terhadap konstitusi negara. Sikap Anda adalah...',
    options: [
      { text: 'Menolak tegas, keluar dari komunitas, dan menasihati teman agar menjauhi paham anti-konstitusi', score: 5 },
      { text: 'Menolak bergabung secara sopan sambil menegaskan komitmen Anda pada nilai Pancasila dan persatuan', score: 4 },
      { text: 'Menyarankan teman mencari kegiatan sosial melalui lembaga resmi yang jelas rekam jejak dan legalitasnya', score: 3 },
      { text: 'Menolak halus dengan alasan fokus pada amanah pekerjaan pelayanan publik yang membutuhkan netralitas', score: 2 },
      { text: 'Mengalihkan ajakan dengan mengajaknya berdiskusi tentang kegiatan sosial kemasyarakatan di lingkungan resmi', score: 1 }
    ],
    explanation: 'Menolak tegas, memutus keterlibatan, dan menasihati teman secara langsung (skor 5) adalah benteng terkuat integritas diri.'
  },
  {
    id: 'tkp-ar-04',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam suatu diskusi masyarakat terkait pembangunan fasilitas umum, sekelompok orang memaksakan kehendaknya dengan ancaman kekerasan apabila tuntutan mereka tidak disetujui. Sebagai peserta diskusi, sikap Anda adalah...',
    options: [
      { text: 'Menolak intimidasi, mengajak musyawarah damai sesuai hukum, dan libatkan aparat bila ancaman berlanjut', score: 5 },
      { text: 'Menenangkan suasana dan mengingatkan bahwa perbedaan pendapat harus diselesaikan lewat dialog tanpa paksaan', score: 4 },
      { text: 'Meminta pimpinan rapat menskors diskusi sejenak hingga kondisi forum kembali kondusif dan tertib', score: 3 },
      { text: 'Mengusulkan mekanisme mediasi terbatas antara perwakilan kelompok tersebut dengan pengurus warga resmi', score: 2 },
      { text: 'Mencatat poin tuntutan secara objektif agar tetap dibahas melalui jalur administratif sesuai prosedur', score: 1 }
    ],
    explanation: 'Menolak tegas intimidasi, menjaga musyawarah damai, dan melibatkan aparat keamanan bila perlu (skor 5) menegakkan supremasi hukum.'
  },
  {
    id: 'tkp-ar-05',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda menemukan anak remaja di lingkungan sekitar terpapar konten propaganda kekerasan ekstrem melalui gim dan media sosial sehingga mulai bersikap anti-sosial. Langkah konstruktif yang dapat Anda lakukan adalah...',
    options: [
      { text: 'Mengkomunikasikan temuan ke orang tuanya dan mendorong pelibatan guru atau konselor untuk pendampingan', score: 5 },
      { text: 'Mengajak remaja tersebut berdialog santai dan mengarahkannya pada kegiatan positif seperti karang taruna', score: 4 },
      { text: 'Memberitahu ketua RT agar diadakan penyuluhan bahaya konten ekstrem bagi orang tua dan remaja sekitar', score: 3 },
      { text: 'Membagikan panduan literasi digital keluarga di grup warga agar orang tua lebih mengawasi gawai anak', score: 2 },
      { text: 'Menyarankan remaja tersebut mengikuti kegiatan olahraga rutin di lapangan warga bersama teman sebayanya', score: 1 }
    ],
    explanation: 'Kolaborasi bijak dengan orang tua serta pendidik/konselor (skor 5) paling efektif memulihkan remaja dari paparan ekstremisme.'
  },
  {
    id: 'tkp-ar-06',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Jika Anda adalah pemimpin tim di instansi pemerintah dan mendapati adanya penyebaran pamflet berisi ajakan menentang pemerintahan yang sah di papan pengumuman kantor, tindakan Anda adalah...',
    options: [
      { text: 'Mengamankan pamflet sebagai bukti, melapor ke pimpinan dan kepatuhan internal, lalu perkuat pembinaan', score: 5 },
      { text: 'Mencopot pamflet segera lalu mengingatkan seluruh staf agar menjaga netralitas dan ketertiban kantor', score: 4 },
      { text: 'Meminta petugas keamanan memeriksa rekaman kamera pengawas untuk menelusuri pelaku pemasangannya', score: 3 },
      { text: 'Mengadakan rapat internal singkat untuk menegaskan kembali aturan disiplin pegawai terkait materi terlarang', score: 2 },
      { text: 'Menurunkan pamflet tersebut dan meneruskannya ke bagian kepegawaian untuk dicatat sebagai temuan', score: 1 }
    ],
    explanation: 'Mengamankan barang bukti, melapor berjenjang, dan memperkuat pembinaan wawasan kebangsaan (skor 5) adalah penanganan tuntas.'
  },
  {
    id: 'tkp-ar-07',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang warga baru di kompleks Anda menolak memasang bendera Merah Putih saat perayaan Hari Kemerdekaan dan menganggap penghormatan terhadap simbol negara tidak penting. Sikap warga dan pengurus yang paling bijak adalah...',
    options: [
      { text: 'Mendatangi dengan dialog santun untuk menumbuhkan kesadaran cinta tanah air dan makna persatuan', score: 5 },
      { text: 'Mengajak warga tersebut terlibat dalam kegiatan kebersamaan lingkungan agar tumbuh rasa memiliki bangsa', score: 4 },
      { text: 'Melaporkan kepada pengurus RT/RW untuk dilakukan pendekatan persuasif bersama tokoh masyarakat setempat', score: 3 },
      { text: 'Mengirimkan surat edaran imbauan pemasangan bendera secara ramah kepada seluruh penghuni baru', score: 2 },
      { text: 'Menjelaskan secara ringan aturan pemasangan bendera saat peringatan kemerdekaan ketika bertemu di pos warga', score: 1 }
    ],
    explanation: 'Dialog personal yang santun dan edukatif mengenai makna persatuan (skor 5) menumbuhkan kesadaran kebangsaan tanpa konflik.'
  },
  {
    id: 'tkp-ar-08',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Beredar pesan berantai yang memprovokasi masyarakat agar memboikot dan merusak fasilitas layanan publik akibat isu hoaks kebijakan pemerintah. Sebagai ASN, sikap Anda di ruang publik maupun media sosial adalah...',
    options: [
      { text: 'Tidak menyebar hoaks, sampaikan info resmi yang menenangkan, dan laporkan akun provokasi ke kanal aduan', score: 5 },
      { text: 'Mengimbau kerabat dan rekan terdekat memeriksa kebenaran berita melalui sumber resmi sebelum bereaksi', score: 4 },
      { text: 'Membagikan tautan klarifikasi resmi dari instansi berwenang di akun media sosial pribadi secara santun', score: 3 },
      { text: 'Menyampaikan pesan ajakan menjaga ketertiban dan fasilitas umum bersama di grup lingkungan tempat tinggal', score: 2 },
      { text: 'Memastikan kebenaran isu melalui portal resmi pemerintah lalu melaporkannya ke tim humas bila meresahkan', score: 1 }
    ],
    explanation: 'Menolak hoaks, aktif menyebarkan klarifikasi resmi, dan melaporkan akun provokatif (skor 5) menjaga ketertiban publik.'
  },
  {
    id: 'tkp-ar-09',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam pandangan Anda, faktor utama yang paling ampuh membentengi diri sendiri dan lingkungan kerja dari paham radikalisme dan intoleransi adalah...',
    options: [
      { text: 'Pemahaman moderat yang menghargai keragaman, literasi kritis, dan pengamalan nyata nilai Pancasila', score: 5 },
      { text: 'Ketaatan penuh pada kode etik ASN, sumpah jabatan, dan aturan disiplin kepegawaian yang berlaku', score: 4 },
      { text: 'Lingkungan kerja yang terbuka terhadap dialog sehat sehingga tidak muncul sikap eksklusif antarpegawai', score: 3 },
      { text: 'Kegiatan pembinaan mental dan wawasan kebangsaan secara berkala dengan narasumber yang kredibel', score: 2 },
      { text: 'Kebiasaan memeriksa sumber informasi sebelum mempercayai atau membagikan kabar di grup kantor', score: 1 }
    ],
    explanation: 'Moderasi, literasi informasi kritis, dan pengamalan Pancasila (skor 5) membentuk ketahanan ideologis yang paling kokoh.'
  },
  {
    id: 'tkp-ar-10',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda melihat komentar bernada ujaran kebencian terhadap agama tertentu di kolom unggahan resmi instansi tempat Anda bekerja. Tindakan Anda sebagai pengelola atau pegawai instansi adalah...',
    options: [
      { text: 'Berkoordinasi dengan humas menghapus ujaran kebencian sesuai pedoman dan menjaga diskusi tetap sehat', score: 5 },
      { text: 'Melaporkan komentar tersebut melalui fitur moderasi platform dan langsung memberi tahu admin resmi instansi', score: 4 },
      { text: 'Mengingatkan warganet melalui balasan resmi yang santun agar berkomentar secara beradab dan sesuai topik', score: 3 },
      { text: 'Mengusulkan penambahan kata kunci penyaring otomatis pada kolom komentar akun media sosial resmi kantor', score: 2 },
      { text: 'Mengambil tangkapan layar komentar sebagai bukti pelanggaran etika ruang digital untuk arsip humas', score: 1 }
    ],
    explanation: 'Koordinasi cepat menghapus ujaran kebencian sesuai pedoman moderasi (skor 5) mencegah eskalasi kebencian di kanal resmi.'
  },
  {
    id: 'tkp-ar-11',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Ketika mengikuti seminar kebangsaan, seorang pembicara tamu menyisipkan narasi yang merendahkan keberagaman suku dan menyebut kekerasan sebagai jalan perubahan yang sah. Sikap Anda sebagai peserta dari unsur ASN adalah...',
    options: [
      { text: 'Menyampaikan sanggahan santun berbasis konstitusi di sesi tanya jawab dan melapor ke panitia acara', score: 5 },
      { text: 'Segera melapor kepada panitia penyelenggara agar menghentikan atau meluruskan materi pembicara itu', score: 4 },
      { text: 'Mencatat pernyataan bermasalah tersebut secara rinci untuk disampaikan dalam laporan kegiatan ke atasan', score: 3 },
      { text: 'Berdiskusi dengan peserta lain setelah sesi agar tidak terpengaruh narasi kekerasan yang disampaikan', score: 2 },
      { text: 'Mengajukan pertanyaan kritis yang mengarahkan kembali pembahasan pada nilai persatuan dan cara damai', score: 1 }
    ],
    explanation: 'Sanggahan santun berbasis konstitusi di forum dan pelaporan resmi ke panitia (skor 5) mencegah normalisasi narasi kekerasan.'
  },

  // ===================== 1B. PELAYANAN PUBLIK TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-pp-12',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Menjelang waktu istirahat siang, seorang pemohon yang baru menempuh perjalanan jauh dari kecamatan terpencil datang ke loket Anda dengan dokumen pengurusan izin yang sedikit lagi selesai diverifikasi. Sikap Anda adalah...',
    options: [
      { text: 'Menuntaskan verifikasi dokumennya terlebih dahulu dengan ramah agar pemohon tidak menunggu terlalu lama', score: 5 },
      { text: 'Menerima berkasnya dan berkoordinasi dengan rekan yang belum istirahat untuk melanjutkan verifikasi', score: 4 },
      { text: 'Menjelaskan jam istirahat kantor secara santun lalu memprioritaskan berkasnya tepat saat loket dibuka', score: 3 },
      { text: 'Memeriksa kelengkapan syarat awalnya sekarang agar proses cetak bisa langsung dilakukan setelah istirahat', score: 2 },
      { text: 'Menawarkan layanan pelacakan status berkas daring sehingga pemohon dapat menunggu dengan lebih tenang', score: 1 }
    ],
    explanation: 'Menyelesaikan verifikasi yang tinggal sedikit lagi secara langsung (skor 5) paling mengutamakan efisiensi dan empati bagi warga dari daerah jauh.'
  },
  {
    id: 'tkp-pp-13',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang penyandang disabilitas netra datang ke kantor pelayanan untuk memperbarui data administrasi tanpa didampingi keluarga. Tindakan terbaik Anda sebagai petugas layanan adalah...',
    options: [
      { text: 'Menyambut ramah dan membantu pengisian formulir dengan membacakan tiap poin secara terbuka sebelum disetujui', score: 5 },
      { text: 'Mengarahkan pemohon ke meja layanan prioritas agar didampingi petugas khusus secara lebih leluasa', score: 4 },
      { text: 'Menyediakan formulir braille atau pembaca layar yang tersedia di ruang pelayanan inklusif', score: 3 },
      { text: 'Membantunya menghubungi keluarga melalui telepon bila pemohon menginginkan konfirmasi tambahan', score: 2 },
      { text: 'Menyiapkan tempat duduk di dekat loket utama agar setiap panggilan petugas terdengar jelas olehnya', score: 1 }
    ],
    explanation: 'Pendampingan langsung yang membacakan tiap poin secara transparan (skor 5) menjamin hak persetujuan dan kemandirian pemohon.'
  },
  {
    id: 'tkp-pp-14',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda menemukan keluhan berulang di kotak saran dan media sosial instansi mengenai lamanya waktu tunggu pengambilan dokumen cetak. Langkah perbaikan yang paling tepat adalah...',
    options: [
      { text: 'Menganalisis durasi tunggu aktual bersama tim lalu mengusulkan penjadwalan ambil atau antrean bertahap', score: 5 },
      { text: 'Memperbarui estimasi waktu tunggu secara transparan pada papan informasi dan kanal digital instansi', score: 4 },
      { text: 'Mengumpulkan seluruh keluhan warga dalam laporan terstruktur untuk rapat evaluasi pimpinan', score: 3 },
      { text: 'Menambahkan opsi notifikasi pesan singkat saat dokumen sudah siap diambil agar warga tidak menumpuk', score: 2 },
      { text: 'Menanggapi komentar warganet dengan sopan sembari menjelaskan alur verifikasi berlapis yang berlaku', score: 1 }
    ],
    explanation: 'Mengidentifikasi titik hambatan dan mengusulkan perbaikan alur layanan (skor 5) menyelesaikan akar masalah waktu tunggu secara berkelanjutan.'
  },
  {
    id: 'tkp-pp-15',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Saat sistem antrean elektronik mengalami gangguan teknis mendadak di jam sibuk pagi hari, sikap Anda yang bertanggung jawab terhadap pelayanan masyarakat adalah...',
    options: [
      { text: 'Segera beralih ke pencatatan antrean manual agar layanan tetap tertib sembari berkoordinasi dengan tim IT', score: 5 },
      { text: 'Mengumumkan kendala melalui pengeras suara dan menyiapkan daftar hadir manual sementara di meja informasi', score: 4 },
      { text: 'Meminta petugas keamanan membantu menertibkan barisan warga sambil menunggu perbaikan dari tim IT', score: 3 },
      { text: 'Melakukan verifikasi kelengkapan berkas lebih dulu agar proses input cepat saat sistem pulih', score: 2 },
      { text: 'Memberikan estimasi waktu pemulihan secara berkala di ruang tunggu agar warga tetap tenang', score: 1 }
    ],
    explanation: 'Beralih cepat ke pencatatan manual sambil memperbaiki sistem (skor 5) menjaga ketertiban dan kontinuitas layanan tanpa penundaan.'
  },
  {
    id: 'tkp-pp-16',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang kenalan lama yang sedang terburu-buru meminta berkasnya didahulukan dari antrean pemohon lain yang sudah menunggu sejak pagi. Sikap Anda adalah...',
    options: [
      { text: 'Menolak santun dan menjelaskan bahwa seluruh pemohon wajib dilayani adil sesuai urutan antrean', score: 5 },
      { text: 'Membantunya memeriksa kelengkapan syarat terlebih dahulu agar proses di loket berjalan cepat saat gilirannya', score: 4 },
      { text: 'Mengarahkannya mengambil nomor antrean reguler dan memanfaatkan ruang tunggu yang tersedia', score: 3 },
      { text: 'Meminta rekan loket lain menangani berkasnya sesuai nomor urut demi menjaga netralitas', score: 2 },
      { text: 'Menjelaskan bahwa pengajuan berkas juga dapat dilakukan lewat kanal daring untuk sesi berikutnya', score: 1 }
    ],
    explanation: 'Menegaskan prinsip keadilan antrean secara langsung dan sopan (skor 5) menjaga integritas pelayanan tanpa kompromi.'
  },
  {
    id: 'tkp-pp-17',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Pemohon layanan datang membawa berkas yang ternyata menjadi kewenangan dinas lain di gedung berbeda, namun ia tampak bingung karena sudah dua kali bolak-balik. Tindakan Anda adalah...',
    options: [
      { text: 'Menjelaskan dinas berwenang, menuliskan alamat atau kontak resmi, dan memastikan syaratnya sudah lengkap', score: 5 },
      { text: 'Menunjukkan lokasi gedung tujuan dengan jelas dan memberikan nomor layanan informasi instansi terkait', score: 4 },
      { text: 'Menghubungi meja informasi instansi tujuan terlebih dahulu untuk memastikan loket layanan mereka sedang buka', score: 3 },
      { text: 'Menuliskan nama unit layanan tujuan di secarik kertas agar pemohon mudah bertanya di jalan', score: 2 },
      { text: 'Mengarahkannya ke petugas informasi lobi untuk mendapatkan penjelasan rute menuju gedung terkait', score: 1 }
    ],
    explanation: 'Memberikan informasi tujuan, kontak resmi, sekaligus membantu mengecek kelengkapan syarat (skor 5) mencegah warga bolak-balik lagi.'
  },
  {
    id: 'tkp-pp-18',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Dalam survei kepuasan masyarakat, responden banyak mengeluhkan bahasa surat pemberitahuan resmi kantor yang terlalu kaku dan sulit dipahami warga awam. Sebagai penyusun draf layanan informasi, langkah Anda adalah...',
    options: [
      { text: 'Mengusulkan penyederhanaan kalimat surat agar tetap baku sekaligus memuat ringkasan poin tindak lanjut', score: 5 },
      { text: 'Menambahkan infografis penjelasan alur surat di papan informasi dan laman resmi instansi', score: 4 },
      { text: 'Menyusun panduan ringkas bagi petugas loket untuk menjelaskan maksud surat secara lisan kepada pemohon', score: 3 },
      { text: 'Menyertakan kode QR pada bagian bawah surat yang mengarah ke halaman FAQ berbahasa sederhana', score: 2 },
      { text: 'Mengumpulkan masukan warga terkait istilah yang membingungkan untuk dibahas bersama bagian hukum', score: 1 }
    ],
    explanation: 'Menyederhanakan langsung bahasa surat resmi tanpa mengurangi kekuatan hukumnya (skor 5) memberi manfaat tercepat dan merata bagi warga.'
  },
  {
    id: 'tkp-pp-19',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda melihat rekan loket sebelah kewalahan menghadapi antrean panjang sedangkan antrean di loket Anda sudah kosong. Tindakan paling tepat yang Anda lakukan adalah...',
    options: [
      { text: 'Menawarkan bantuan langsung dan membuka loket Anda untuk memecah antrean agar warga lebih cepat terlayani', score: 5 },
      { text: 'Membantu memeriksa kelengkapan berkas pengantre di loket sebelah sebelum mereka maju ke meja verifikasi', score: 4 },
      { text: 'Melaporkan kondisi antrean kepada koordinator layanan agar segera mengatur pembagian beban loket', score: 3 },
      { text: 'Membantu menjawab pertanyaan pemohon di ruang tunggu supaya rekan Anda bisa fokus memproses berkas', score: 2 },
      { text: 'Memastikan sistem panggilan antrean berjalan tertib sembari bersiap menerima limpahan berkas bila diminta', score: 1 }
    ],
    explanation: 'Inisiatif langsung membuka loket untuk memecah antrean (skor 5) paling efektif mengurangi waktu tunggu masyarakat.'
  },
  {
    id: 'tkp-pp-20',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Saat terjadi kesalahan cetak data nama pada dokumen resmi yang sudah Anda serahkan dan pemohon baru menyadarinya lima menit kemudian, sikap Anda adalah...',
    options: [
      { text: 'Segera meminta maaf, menarik dokumen keliru, dan memprioritaskan cetak ulang perbaikan secepatnya', score: 5 },
      { text: 'Meminta maaf dan berkoordinasi dengan petugas cetak agar perbaikan diselesaikan pada sesi hari yang sama', score: 4 },
      { text: 'Mencocokkan ulang data dengan formulir awal pemohon lalu langsung menjadwalkan pencetakan revisi', score: 3 },
      { text: 'Menjelaskan prosedur revisi dokumen dengan ramah dan membantu mengisikan formulir perbaikannya', score: 2 },
      { text: 'Memberikan tanda terima khusus agar pemohon dapat mengambil dokumen perbaikan tanpa mengantre ulang', score: 1 }
    ],
    explanation: 'Mengakui kesalahan dan memprioritaskan cetak ulang secepatnya tanpa membebani warga (skor 5) mencerminkan akuntabilitas layanan prima.'
  },
  {
    id: 'tkp-pp-21',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Ketika melayani masyarakat di daerah dengan banyak pekerja harian yang sulit datang pada jam kerja siang, inovasi pelayanan yang dapat Anda usulkan kepada pimpinan adalah...',
    options: [
      { text: 'Membuka layanan daring terpadu atau layanan keliling akhir pekan terjadwal sesuai kebutuhan warga', score: 5 },
      { text: 'Mengusulkan perpanjangan jam buka loket pada pagi hari atau sore tertentu bagi pekerja harian', score: 4 },
      { text: 'Menyediakan layanan pengambilan berkas di luar jam kantor melalui loker terverifikasi', score: 3 },
      { text: 'Mempermudah mekanisme pengurusan lewat surat kuasa standar bagi anggota keluarga serumah', score: 2 },
      { text: 'Menyosialisasikan kanal pengajuan daring yang sudah ada secara lebih masif di lingkungan kerja warga', score: 1 }
    ],
    explanation: 'Menghadirkan layanan daring terpadu atau jemput bola akhir pekan (skor 5) paling adaptif menjawab hambatan waktu pekerja harian.'
  },
  {
    id: 'tkp-pp-22',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang pemohon menanyakan informasi tarif resmi layanan yang sebenarnya gratis karena sempat mendengar kabar adanya biaya tambahan dari calo di luar gedung. Jawaban Anda adalah...',
    options: [
      { text: 'Menegaskan layanan gratis sesuai maklumat, menunjukkan papan tarif resmi, dan mengimbau pengurusan langsung', score: 5 },
      { text: 'Menjelaskan bahwa tidak ada pungutan biaya apa pun dan menyarankan pemohon selalu mengecek informasi di loket', score: 4 },
      { text: 'Memastikan layanan gratis lalu meminta pemohon melaporkan oknum calo kepada petugas keamanan pos depan', score: 3 },
      { text: 'Menyerahkan selebaran maklumat pelayanan resmi yang mencantumkan rincian biaya nol rupiah', score: 2 },
      { text: 'Menjawab bahwa seluruh pengurusan di loket resmi tidak dipungut biaya dan langsung memproses berkasnya', score: 1 }
    ],
    explanation: 'Keterbukaan tarif resmi disertai edukasi langsung untuk mengurus tanpa perantara (skor 5) melindungi warga dari praktik percaloan.'
  },

  // ===================== 2B. SOSIAL BUDAYA TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-sb-12',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Anda dipindahtugaskan ke unit kerja di daerah baru yang mayoritas pegawainya menggunakan logat dan tata krama komunikasi yang sangat berbeda dengan daerah asal Anda. Sikap adaptasi Anda adalah...',
    options: [
      { text: 'Mempelajari etika komunikasi lokal setempat sambil menjaga bahasa Indonesia baku pada forum kerja resmi', score: 5 },
      { text: 'Bersikap ramah dan mengamati kebiasaan rekan kerja agar cepat menyesuaikan gaya komunikasi yang tepat', score: 4 },
      { text: 'Mengikuti alur komunikasi santun yang berlaku di kantor sambil membangun kedekatan secara bertahap', score: 3 },
      { text: 'Menggunakan bahasa formal yang netral agar pesan pekerjaan tersampaikan tanpa risiko salah paham', score: 2 },
      { text: 'Berdiskusi dengan rekan senior setempat mengenai kata-kata atau gestur yang perlu dihindari di daerah itu', score: 1 }
    ],
    explanation: 'Aktif mempelajari etika lokal sekaligus menjaga profesionalitas berbahasa (skor 5) mempercepat penerimaan sosial lintas daerah.'
  },
  {
    id: 'tkp-sb-13',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam acara makan bersama kantor untuk menyambut pegawai baru, tersedia beragam pilihan menu karena sebagian peserta memiliki pantangan makanan berbasis keyakinan maupun kesehatan. Sebagai panitia konsumsi, langkah Anda adalah...',
    options: [
      { text: 'Menyediakan variasi menu yang aman bagi seluruh keyakinan dan kesehatan disertai label keterangan bahan', score: 5 },
      { text: 'Mendata terlebih dahulu pantangan makanan para pegawai sebelum menentukan pilihan menu katering', score: 4 },
      { text: 'Memilih menu netral yang umumnya dapat dinikmati mayoritas peserta serta menyediakan opsi vegetarian', score: 3 },
      { text: 'Menambahkan buah segar dan hidangan penutup umum agar peserta dengan pantangan tetap merasa nyaman', score: 2 },
      { text: 'Menanyakan langsung kepada pegawai baru jenis makanan favoritnya supaya panitia dapat menyesuaikan', score: 1 }
    ],
    explanation: 'Menyediakan variasi menu aman disertai label bahan yang jelas (skor 5) memastikan seluruh peserta terlayani tanpa rasa khawatir.'
  },
  {
    id: 'tkp-sb-14',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Saat rapat penyusunan acara bakti sosial kantor, muncul perbedaan pendapat mengenai jadwal pelaksanaan karena bertepatan dengan hari besar keagamaan sebagian pegawai. Sikap Anda sebagai peserta rapat adalah...',
    options: [
      { text: 'Mengusulkan penyesuaian tanggal ke hari lain agar seluruh pegawai dapat berpartisipasi tanpa mengganggu ibadah', score: 5 },
      { text: 'Mendukung pelaksanaan di tanggal alternatif atau membagi tim pelaksana agar yang beribadah tidak terbebani', score: 4 },
      { text: 'Mengikuti keputusan musyawarah dengan syarat rekan yang merayakan hari besar diberi kelonggaran penuh', score: 3 },
      { text: 'Mengusulkan agar peran persiapan dialihkan ke sebelum hari H bagi rekan yang merayakan hari besar', score: 2 },
      { text: 'Menyarankan survei singkat ketersediaan waktu seluruh pegawai sebelum panitia menetapkan tanggal final', score: 1 }
    ],
    explanation: 'Mencari tanggal yang menghormati kekhusyukan ibadah semua pegawai (skor 5) mencerminkan toleransi dan inklusivitas tertinggi.'
  },
  {
    id: 'tkp-sb-15',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Di lingkungan tempat tinggal Anda yang majemuk, diadakan kerja bakti perbaikan saluran air di akhir pekan. Sebagai ASN yang baru menetap di lingkungan tersebut, tindakan Anda adalah...',
    options: [
      { text: 'Hadir berbaur bekerja bakti bersama warga sekitar sekaligus mengenalkan diri secara setara', score: 5 },
      { text: 'Turut hadir membantu di awal kegiatan dan menyiapkan minuman segar bagi warga yang bergotong royong', score: 4 },
      { text: 'Menyempatkan datang bersilaturahmi dengan pengurus RT dan warga jika ada tugas mendesak di jam kerja bakti', score: 3 },
      { text: 'Mengirimkan bantuan konsumsi atau perlengkapan kerja bakti disertai pesan izin kepada ketua RT', score: 2 },
      { text: 'Membantu membersihkan area saluran tepat di depan rumah sambil menyapa warga yang melintas', score: 1 }
    ],
    explanation: 'Turut bekerja bakti langsung bersama warga tanpa sekat status (skor 5) membangun kerukunan dan keteladanan sosial.'
  },
  {
    id: 'tkp-sb-16',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Rekan kerja baru yang berasal dari daerah terpencil tampak sering canggung dan jarang berbicara saat makan siang bersama karena belum terbiasa dengan gaya candaan di kantor kota. Sikap Anda adalah...',
    options: [
      { text: 'Menyapa hangat, mengajaknya berbincang dengan topik netral, dan mengenalkannya kepada rekan tim lain', score: 5 },
      { text: 'Mengajaknya duduk semeja saat makan siang agar ia merasa diterima dalam pergaulan kantor', score: 4 },
      { text: 'Mengajak rekan lain menjaga topik obrolan yang lebih umum dan mudah diikuti oleh pegawai baru', score: 3 },
      { text: 'Tersenyum ramah dan menanyakan kabar adaptasinya di kota baru setiap kali berpapasan', score: 2 },
      { text: 'Membantunya memahami kebiasaan kerja di kantor melalui obrolan santai berdua di waktu senggang', score: 1 }
    ],
    explanation: 'Merangkul dengan topik inklusif dan mengenalkannya ke tim (skor 5) langsung mengatasi kecanggungan sosial pegawai baru.'
  },
  {
    id: 'tkp-sb-17',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam menjalankan program penyuluhan kesehatan di desa adat, masyarakat awalnya enggan menerima petugas karena khawatir program tersebut bertentangan dengan tradisi setempat. Pendekatan terbaik Anda adalah...',
    options: [
      { text: 'Berdialog santun dengan tokoh adat dan warga untuk menjelaskan manfaat program selaras dengan kearifan lokal', score: 5 },
      { text: 'Menggandeng kader kesehatan atau warga lokal yang dipercaya masyarakat untuk mendampingi penyuluhan', score: 4 },
      { text: 'Mengadakan pertemuan perkenalan di balai desa agar warga dapat menyampaikan kekhawatirannya secara terbuka', score: 3 },
      { text: 'Menyiapkan materi penyuluhan visual berbahasa daerah supaya lebih akrab dan tidak terkesan memaksa', score: 2 },
      { text: 'Menyampaikan jaminan tertulis bahwa pelaksanaan program tetap menghormati tata cara adat setempat', score: 1 }
    ],
    explanation: 'Dialog santun dengan tokoh adat dan penyelarasan manfaat dengan nilai lokal (skor 5) membangun kepercayaan warga secara tulus.'
  },
  {
    id: 'tkp-sb-18',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Seorang rekan kerja sering berbicara menggunakan bahasa daerahnya di tengah diskusi kelompok kerja yang berisi pegawai dari berbagai suku, sehingga sebagian anggota tidak mengerti maksudnya. Sikap Anda adalah...',
    options: [
      { text: 'Mengingatkan dengan ramah agar menggunakan bahasa Indonesia saat diskusi tim supaya seluruh anggota paham', score: 5 },
      { text: 'Meminta rekan tersebut merangkum poinnya dalam bahasa Indonesia agar anggota lain bisa menanggapi', score: 4 },
      { text: 'Menyampaikan usulan penggunaan bahasa Indonesia sebagai kesepakatan bersama di awal setiap rapat tim', score: 3 },
      { text: 'Menanyakan arti istilah daerah yang baru diucapkannya dengan nada santai agar ia sadar sendiri', score: 2 },
      { text: 'Mengajak berdiskusi pribadi setelah rapat agar lebih memperhatikan kenyamanan komunikasi lintas suku', score: 1 }
    ],
    explanation: 'Mengingatkan secara ramah di forum untuk memakai bahasa Indonesia (skor 5) menjaga keterbukaan dan kesetaraan komunikasi tim.'
  },
  {
    id: 'tkp-sb-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Tim Anda terdiri atas pegawai dari berbagai generasi dengan kebiasaan kerja berbeda; generasi senior terbiasa diskusi tatap muka rinci, sementara pegawai muda lebih suka koordinasi ringkas lewat aplikasi pesan. Peran Anda untuk menjaga keharmonisan tim adalah...',
    options: [
      { text: 'Menjembatani dengan pertemuan tatap muka berkala untuk hal strategis dan ringkasan tertulis untuk koordinasi harian', score: 5 },
      { text: 'Menjelaskan keunggulan masing-masing gaya komunikasi agar senior dan junior saling menghargai kebiasaan kerja', score: 4 },
      { text: 'Membantu meneruskan catatan rapat tatap muka ke grup pesan tim sehingga tidak ada informasi yang terlewat', score: 3 },
      { text: 'Menyesuaikan cara komunikasi Anda secara fleksibel mengikuti preferensi lawan bicara di tim', score: 2 },
      { text: 'Mengusulkan kesepakatan jam respons pesan resmi dan jadwal diskusi rutin di ruang kerja', score: 1 }
    ],
    explanation: 'Menggabungkan kekuatan kedua gaya komunikasi dalam sistem kerja yang disepakati (skor 5) menjaga harmoni sekaligus produktivitas.'
  },
  {
    id: 'tkp-sb-20',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Saat mengunjungi kantor mitra di wilayah yang memiliki adat penyambutan tamu khas, Anda disuguhi hidangan tradisional yang belum pernah Anda coba sebelumnya. Sikap sopan santun Anda adalah...',
    options: [
      { text: 'Menerima dengan senyum, berterima kasih, dan mencicipinya secukupnya sebagai bentuk penghormatan tuan rumah', score: 5 },
      { text: 'Menghargai suguhan tuan rumah sambil menanyakan bahan pembuatannya secara sopan bila memiliki pantangan', score: 4 },
      { text: 'Mengambil porsi kecil dan memuji penyajiannya dengan ramah sebagai wujud apresiasi budaya', score: 3 },
      { text: 'Menyampaikan terima kasih dengan tulus dan menikmati hidangan pendamping lainnya bila kurang cocok', score: 2 },
      { text: 'Menanyakan kisah tradisi di balik hidangan tersebut untuk menunjukkan ketertarikan pada budaya tuan rumah', score: 1 }
    ],
    explanation: 'Menerima dengan hangat dan mencicipi secukupnya (skor 5) adalah bentuk penghormatan tertinggi atas jamuan adat tuan rumah.'
  },
  {
    id: 'tkp-sb-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam proyek pengabdian masyarakat, warga desa meminta agar waktu sosialisasi tidak dilakukan saat jam panen pagi maupun waktu ibadah sore. Keputusan terbaik Anda adalah...',
    options: [
      { text: 'Menyepakati jadwal sosialisasi pada waktu luang warga di luar jam panen dan ibadah agar partisipasi optimal', score: 5 },
      { text: 'Membagi sosialisasi menjadi dua sesi singkat pada waktu luang berbeda supaya warga bebas memilih', score: 4 },
      { text: 'Menyampaikan materi inti secara ringkas lewat pertemuan malam atau akhir pekan bersama perangkat desa', score: 3 },
      { text: 'Mengombinasikan sosialisasi langsung di waktu senggang dengan penyebaran informasi lewat pengeras suara balai', score: 2 },
      { text: 'Mengikuti usulan jadwal dari tokoh masyarakat desa meskipun di luar jam kerja standar kantor', score: 1 }
    ],
    explanation: 'Menyelaraskan jadwal dengan ritme kerja dan ibadah warga (skor 5) menghormati masyarakat sekaligus memaksimalkan kehadiran.'
  },
  {
    id: 'tkp-sb-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Sebuah konflik kecil terjadi antarwarga di sekitar kantor terkait batas parkir kendaraan saat ada acara adat kampung. Sebagai pegawai yang ikut mengelola keamanan lingkungan kantor, tindakan Anda adalah...',
    options: [
      { text: 'Bermusyawarah tenang dengan pengurus kampung untuk menyepakati zona parkir sementara dan jalur akses darurat', score: 5 },
      { text: 'Menginstruksikan petugas keamanan kantor berkoordinasi dengan panitia adat mengatur arus parkir di gerbang', score: 4 },
      { text: 'Memasang penanda batas area parkir yang jelas serta membuka sebagian halaman bila tidak mengganggu dinas', score: 3 },
      { text: 'Menenangkan kedua pihak terlebih dahulu sebelum mengajak perwakilan warga berdiskusi di pos keamanan', score: 2 },
      { text: 'Menyampaikan imbauan santun kepada tamu acara mengenai area parkir alternatif terdekat di sekitar jalan', score: 1 }
    ],
    explanation: 'Musyawarah langsung dengan pengurus kampung untuk solusi zona parkir dan jalur darurat (skor 5) meredam konflik sekaligus menjaga hubungan baik.'
  },

  // ===================== 3B. PROFESIONALISME TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-pro-12',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat Anda hampir menyelesaikan laporan bulanan sesuai jadwal, atasan meminta perubahan format tabel mengikuti pedoman baru kementerian yang harus dikirim sore itu juga. Sikap profesional Anda adalah...',
    options: [
      { text: 'Segera mempelajari pedoman baru, memprioritaskan penyesuaian data inti secara cermat, dan mengirim tepat waktu', score: 5 },
      { text: 'Menyesuaikan bagian utama laporan sambil mengonfirmasi kepada atasan tabel mana yang paling mendesak', score: 4 },
      { text: 'Meminta bantuan rekan tim membagi penyesuaian format per bab agar seluruh tabel selesai sebelum sore', score: 3 },
      { text: 'Mengirimkan data inti terlebih dahulu sesuai format baru dan menyusulkan lampiran pelengkap keesokan pagi', score: 2 },
      { text: 'Menanyakan kepada atasan kemungkinan perpanjangan tenggat hingga besok agar hasil penyesuaian lebih rapi', score: 1 }
    ],
    explanation: 'Sigap beradaptasi dengan pedoman baru secara mandiri dan tetap menepati tenggat (skor 5) menunjukkan ketangkasan profesional.'
  },
  {
    id: 'tkp-pro-13',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda menemukan kekeliruan perhitungan angka pada draf kontrak yang disusun oleh atasan langsung dan akan ditandatangani esok pagi. Langkah yang paling tepat Anda ambil adalah...',
    options: [
      { text: 'Menghubungi atasan secara santun disertai data pembanding dan hitungan koreksi agar diperbaiki sebelum teken', score: 5 },
      { text: 'Mengirimkan catatan revisi singkat melalui pesan resmi kantor agar atasan segera memeriksanya kembali', score: 4 },
      { text: 'Memverifikasi ulang angka tersebut bersama bagian keuangan terlebih dahulu sebelum menghadap atasan', score: 3 },
      { text: 'Menandai bagian yang keliru di salinan draf dan meletakkannya di meja atasan dengan catatan sopan', score: 2 },
      { text: 'Menanyakan secara halus pada rapat pagi sebelum penandatanganan apakah angka tersebut perlu dicek ulang', score: 1 }
    ],
    explanation: 'Menyampaikan koreksi berbasis data secara langsung dan santun sebelum penandatanganan (skor 5) melindungi organisasi dari risiko.'
  },
  {
    id: 'tkp-pro-14',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Dalam satu minggu ini Anda menerima tiga tugas penting dengan tenggat waktu hampir bersamaan dari unit kerja Anda. Cara pengelolaan kerja paling profesional adalah...',
    options: [
      { text: 'Menyusun skala prioritas dan jadwal bertahap serta berkomunikasi dengan atasan bila perlu penyesuaian beban', score: 5 },
      { text: 'Mengerjakan tugas dengan tenggat paling dekat terlebih dahulu hingga tuntas satu per satu', score: 4 },
      { text: 'Memetakan bagian pekerjaan yang serupa dari ketiga tugas agar dapat diproses paralel lebih cepat', score: 3 },
      { text: 'Menambah fokus lembur terukur di kantor supaya seluruh target minggu tersebut rampung sesuai jadwal', score: 2 },
      { text: 'Meminta arahan atasan sejak awal mengenai urutan prioritas dari ketiga tugas yang diberikan', score: 1 }
    ],
    explanation: 'Perencanaan prioritas terstruktur disertai komunikasi proaktif (skor 5) menjaga kualitas seluruh pekerjaan di bawah tekanan waktu.'
  },
  {
    id: 'tkp-pro-15',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Setelah menerima kritik konstruktif atas presentasi laporan Anda yang dinilai kurang menampilkan data visual, respons terbaik Anda untuk tugas berikutnya adalah...',
    options: [
      { text: 'Menerima masukan terbuka, mempelajari teknik visualisasi data, dan menyempurnakan presentasi berikutnya', score: 5 },
      { text: 'Berterima kasih atas masukan dan langsung menambahkan grafik serta tabel ringkas pada slide laporan', score: 4 },
      { text: 'Meminta rekan yang mahir desain presentasi meninjau tata letak grafik sebelum sesi paparan berikutnya', score: 3 },
      { text: 'Menyediakan lampiran infografis cetak terpisah bagi peserta rapat agar data angka lebih mudah dibaca', score: 2 },
      { text: 'Mencatat poin kritik tersebut sebagai bahan evaluasi pribadi untuk perbaikan penyajian laporan tahunan', score: 1 }
    ],
    explanation: 'Keterbukaan disertai upaya aktif meningkatkan kemampuan visualisasi data (skor 5) mendorong perbaikan kinerja berkelanjutan.'
  },
  {
    id: 'tkp-pro-16',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Ketika melakukan perjalanan dinas dan menginap di hotel dengan pembiayaan negara, Anda melihat fasilitas restoran menyediakan layanan tambahan berbayar di luar komponen biaya perjalanan dinas resmi. Sikap Anda adalah...',
    options: [
      { text: 'Memastikan seluruh pengeluaran pribadi di luar ketentuan dibayar terpisah menggunakan dana pribadi', score: 5 },
      { text: 'Memeriksa rincian kuitansi bersama petugas hotel dan bendahara agar tidak terjadi pencampuran tagihan', score: 4 },
      { text: 'Memilih hanya menggunakan fasilitas yang tercantum dalam surat tugas agar pertanggungjawaban rapi', score: 3 },
      { text: 'Meminta resepsionis menerbitkan dua faktur berbeda sejak awal check-in untuk dinas dan pribadi', score: 2 },
      { text: 'Berkonsultasi dengan bagian keuangan kantor mengenai batasan komponen penginapan yang dapat diklaim', score: 1 }
    ],
    explanation: 'Disiplin langsung memisahkan pengeluaran pribadi dengan dana pribadi (skor 5) menjaga akuntabilitas anggaran negara.'
  },
  {
    id: 'tkp-pro-17',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Sebagai anggota tim seleksi penerimaan pegawai kontrak, Anda mengetahui bahwa daftar nilai sementara peserta belum boleh dipublikasikan sebelum rapat penetapan resmi, namun seorang teman meminta bocoran hasilnya. Tindakan Anda adalah...',
    options: [
      { text: 'Menolak santun namun tegas serta menjaga kerahasiaan data seleksi hingga pengumuman resmi diterbitkan', score: 5 },
      { text: 'Menyarankan teman tersebut memantau kanal pengumuman resmi instansi sesuai jadwal yang ditetapkan', score: 4 },
      { text: 'Menjelaskan bahwa seluruh panitia terikat pakta integritas untuk tidak membahas hasil sebelum penetapan', score: 3 },
      { text: 'Mengalihkan pembicaraan ke hal lain dengan sopan tanpa menyinggung materi seleksi sama sekali', score: 2 },
      { text: 'Meminta teman tersebut menghubungi pusat informasi resmi panitia jika membutuhkan informasi jadwal rilis', score: 1 }
    ],
    explanation: 'Menolak langsung secara santun dan menjaga integritas data hingga pengumuman resmi (skor 5) melindungi kredibilitas seleksi.'
  },
  {
    id: 'tkp-pro-18',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda ditugaskan mengoperasikan prosedur analisis data baru yang belum pernah Anda tangani sebelumnya. Langkah pertama yang mencerminkan sikap profesional adalah...',
    options: [
      { text: 'Mempelajari panduan teknis mandiri, berlatih pada data uji, lalu berkonsultasi spesifik bila ada kendala', score: 5 },
      { text: 'Meminta bimbingan langsung dari rekan yang sudah menguasai prosedur tersebut sebelum mengolah data asli', score: 4 },
      { text: 'Mengikuti modul tutorial resmi yang disediakan instansi secara bertahap sambil mencatat poin penting', score: 3 },
      { text: 'Meminta izin pimpinan untuk meninjau hasil olahan awal secara berkala pada minggu pertama penugasan', score: 2 },
      { text: 'Mengajak rekan satu tim belajar bersama agar saling mengecek akurasi penggunaan prosedur baru', score: 1 }
    ],
    explanation: 'Belajar mandiri lewat panduan dan data uji disertai konsultasi terarah (skor 5) mempercepat penguasaan kompetensi.'
  },
  {
    id: 'tkp-pro-19',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat sedang cuti tahunan di luar kota, rekan pengganti sementara menghubungi Anda karena tidak menemukan lokasi arsip perjanjian penting yang hanya sempat Anda simpan sebelum berangkat. Sikap Anda adalah...',
    options: [
      { text: 'Segera menjelaskan lokasi berkas atau panduan aksesnya via pesan/telepon agar tugas unit tidak terhambat', score: 5 },
      { text: 'Mengirimkan foto catatan serah terima arsip atau denah lemari penyimpanan yang ada di ponsel Anda', score: 4 },
      { text: 'Menghubungi petugas kearsipan unit untuk ikut membantu rekan pengganti menemukan berkas dimaksud', score: 3 },
      { text: 'Menjelaskan gambaran awal lokasinya lalu menjanjikan pengecekan ulang di malam hari bila belum ketemu', score: 2 },
      { text: 'Menyarankan rekan tersebut berkoordinasi dengan kepala subbagian sambil menunggu Anda memeriksa catatan', score: 1 }
    ],
    explanation: 'Respons cepat membantu kelancaran unit meski sedang cuti (skor 5) menunjukkan tanggung jawab tuntas atas amanah pekerjaan.'
  },
  {
    id: 'tkp-pro-20',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Meskipun pekerjaan rutin harian Anda telah selesai dua jam lebih awal dari jam pulang kantor, masih terdapat daftar arsip digital bulan lalu yang belum diindeks rapi. Pilihan tindakan Anda adalah...',
    options: [
      { text: 'Memanfaatkan waktu tersisa untuk merapikan indeks arsip digital agar pencarian dokumen tim lebih cepat', score: 5 },
      { text: 'Menawarkan bantuan kepada rekan satu ruangan yang masih memiliki pekerjaan mendesak untuk diselesaikan', score: 4 },
      { text: 'Menyicil pengindeksan arsip bulan lalu sebagian lalu menyiapkan draf agenda kerja untuk hari esok', score: 3 },
      { text: 'Membaca dan merangkum peraturan terbaru terkait bidang tugas Anda sebagai bahan pengayaan tim', score: 2 },
      { text: 'Memeriksa ulang kualitas seluruh laporan yang telah Anda kirimkan hari itu sebelum merapikan meja', score: 1 }
    ],
    explanation: 'Mengisi waktu kerja tersisa dengan merapikan arsip yang langsung berguna bagi tim (skor 5) mencerminkan etos kerja produktif.'
  },
  {
    id: 'tkp-pro-21',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Rekan kerja di dekat meja Anda sering mengajak mengobrol topik di luar pekerjaan saat Anda sedang fokus mengaudit angka laporan keuangan yang sensitif. Cara terbaik menyikapinya adalah...',
    options: [
      { text: 'Menyampaikan ramah bahwa Anda sedang mengaudit angka yang butuh fokus penuh dan mengajak mengobrol saat jeda', score: 5 },
      { text: 'Mengangguk sopan dan memberi isyarat singkat bahwa Anda akan menghampirinya setelah audit selesai', score: 4 },
      { text: 'Mengajak rekan tersebut berdiskusi santai saat jam makan siang agar konsentrasi kerja tetap terjaga', score: 3 },
      { text: 'Memakai pelindung telinga sambil memberi senyum singkat supaya rekan memahami Anda sedang fokus', score: 2 },
      { text: 'Menanggapi seperlunya dengan singkat agar obrolan berhenti alami tanpa menyinggung perasaannya', score: 1 }
    ],
    explanation: 'Komunikasi asertif yang ramah dan menawarkan waktu pengganti saat jeda (skor 5) menjaga akurasi audit sekaligus keakraban.'
  },
  {
    id: 'tkp-pro-22',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Menjelang evaluasi kinerja triwulanan, Anda menyadari satu indikator target pribadi Anda masih berada pada capaian 70%. Sikap yang mencerminkan tanggung jawab profesional adalah...',
    options: [
      { text: 'Menganalisis penyebab keterlambatan, menyusun rencana percepatan terukur, dan melaporkannya jujur', score: 5 },
      { text: 'Menambah fokus penyelesaian tugas tersisa sebelum evaluasi agar selisih capaian dapat diperkecil', score: 4 },
      { text: 'Berdiskusi dengan atasan mengenai kendala teknis yang dihadapi serta meminta arahan prioritas percepatan', score: 3 },
      { text: 'Melaporkan capaian apa adanya disertai catatan faktor eksternal yang memengaruhi progres pekerjaan', score: 2 },
      { text: 'Mengevaluasi alur kerja pribadi agar kesalahan estimasi waktu serupa tidak terulang pada triwulan depan', score: 1 }
    ],
    explanation: 'Analisis akar masalah, rencana percepatan konkret, dan pelaporan jujur (skor 5) adalah wujud akuntabilitas kinerja tertinggi.'
  },

  // ===================== 4B. JEJARING KERJA TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-jk-12',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda ditunjuk mewakili instansi dalam forum koordinasi lintas kementerian untuk menyusun draf standar data bersama. Sebagian perwakilan mengusulkan metode yang berbeda dengan sistem instansi Anda. Sikap kolaboratif Anda adalah...',
    options: [
      { text: 'Mendengar argumen tiap perwakilan, memaparkan batasan sistem Anda, dan mencari titik temu interoperabel', score: 5 },
      { text: 'Mencatat seluruh usulan teknis dari berbagai instansi untuk dikonsultasikan dengan pimpinan sebelum disepakati', score: 4 },
      { text: 'Mengusulkan uji coba terbatas antara dua format data guna melihat kompatibilitas paling praktis di lapangan', score: 3 },
      { text: 'Memaparkan keunggulan sistem instansi Anda secara rinci agar peserta lain memahami alasan teknisnya', score: 2 },
      { text: 'Mengikuti kesepakatan mayoritas forum sambil menyiapkan catatan penyesuaian bertahap di instansi sendiri', score: 1 }
    ],
    explanation: 'Terbuka berdialog mencari standar yang saling terhubung (skor 5) paling efektif menjaga kepentingan bersama lintas kementerian.'
  },
  {
    id: 'tkp-jk-13',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Di dalam kelompok proyek baru, terdapat dua anggota yang memiliki riwayat kurang harmonis sehingga diskusi pembagian tugas kerap menemui jalan buntu. Peran konstruktif Anda sebagai anggota tim adalah...',
    options: [
      { text: 'Menjadi penengah netral dengan mengarahkan fokus ke sasaran proyek dan merumuskan pembagian peran yang adil', score: 5 },
      { text: 'Berbicara empat mata dengan masing-masing pihak agar bersedia menurunkan ego demi kelancaran proyek', score: 4 },
      { text: 'Mengusulkan matriks tugas tertulis agar masing-masing bekerja jelas pada porsinya tanpa gesekan', score: 3 },
      { text: 'Membantu mencairkan suasana rapat dengan merangkum kesamaan pendapat yang sudah ada', score: 2 },
      { text: 'Meminta ketua tim memimpin langsung sesi pembagian tugas supaya keputusan berjalan objektif', score: 1 }
    ],
    explanation: 'Mediasi netral yang langsung merumuskan pembagian peran tertulis yang adil (skor 5) menyelesaikan kebuntuan diskusi.'
  },
  {
    id: 'tkp-jk-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Sebuah ide perbaikan alur kerja yang Anda ajukan dalam rapat tim ternyata ditolak sebagian besar anggota karena dinilai belum siap diterapkan tahun ini. Respons terbaik Anda adalah...',
    options: [
      { text: 'Menghargai keputusan tim, mencatat masukan untuk penyempurnaan, dan tetap antusias mendukung rencana bersama', score: 5 },
      { text: 'Meminta masukan singkat di akhir rapat untuk memahami kendala penerapan ide tersebut di lapangan', score: 4 },
      { text: 'Menerima hasil musyawarah dengan lapang dada dan menyiapkan ulang proposal untuk periode tahun depan', score: 3 },
      { text: 'Menanyakan apakah sebagian kecil dari ide Anda dapat diujicobakan tanpa mengganggu program utama', score: 2 },
      { text: 'Mengikuti rencana kerja yang disepakati tim sesuai pembagian tugas yang telah ditetapkan', score: 1 }
    ],
    explanation: 'Menghargai keputusan kolektif, menyerap umpan balik, dan tetap antusias berkontribusi (skor 5) menunjukkan kedewasaan berkolaborasi.'
  },
  {
    id: 'tkp-jk-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda baru saja mengikuti bimbingan teknis metode evaluasi terbaru yang sangat bermanfaat bagi kinerja unit, sementara rekan satu tim Anda belum berkesempatan ikut. Langkah Anda sepulang pelatihan adalah...',
    options: [
      { text: 'Menyusun ringkasan praktis dan mengadakan sesi berbagi pengetahuan singkat bersama tim agar kapasitas merata', score: 5 },
      { text: 'Membagikan seluruh materi modul pelatihan di grup tim disertai catatan poin penting yang paling relevan', score: 4 },
      { text: 'Menawarkan diri mendampingi rekan tim mempraktikkan metode baru tersebut pada proyek berjalan', score: 3 },
      { text: 'Membuat laporan hasil pelatihan untuk atasan dan meminta izin menjadwalkan sosialisasi internal', score: 2 },
      { text: 'Menerapkan metode tersebut pada tugas Anda lebih dulu sebagai contoh nyata bagi rekan satu unit', score: 1 }
    ],
    explanation: 'Proaktif mengemas ringkasan praktis dan menggelar sesi berbagi bersama tim (skor 5) mempercepat peningkatan kinerja kolektif.'
  },
  {
    id: 'tkp-jk-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Pihak kampus atau komunitas lokal mengajak unit kerja Anda berkolaborasi menyelenggarakan sosialisasi literasi publik, namun jadwal tim Anda cukup padat. Tindakan Anda adalah...',
    options: [
      { text: 'Berkoordinasi dengan atasan dan mitra untuk memetakan peran realistis, seperti berbagi sesi atau bahan edukasi', score: 5 },
      { text: 'Mengusulkan penjadwalan ulang kegiatan kolaborasi pada bulan berikutnya yang lebih longgar', score: 4 },
      { text: 'Menawarkan dukungan narasumber secara daring agar tidak menyita waktu perjalanan tim di tengah jadwal padat', score: 3 },
      { text: 'Menghubungkan mitra tersebut dengan unit kehumasan atau subbagian lain yang lebih memungkinkan hadir', score: 2 },
      { text: 'Menyampaikan apresiasi atas ajakannya sambil meninjau kembali agenda tahunan bila bisa disisipkan', score: 1 }
    ],
    explanation: 'Mencari skema pembagian peran yang realistis bersama atasan dan mitra (skor 5) menjaga peluang kolaborasi tetap hidup.'
  },
  {
    id: 'tkp-jk-17',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Dalam pengerjaan laporan gabungan antarunit, bagian dari unit lain terlambat dikirim dua hari sebelum batas waktu sehingga berisiko menunda pengumpulan akhir. Langkah terbaik Anda adalah...',
    options: [
      { text: 'Menghubungi narahubung unit tersebut untuk menanyakan kendala, menawarkan penyelarasan format, dan sepakati jadwal', score: 5 },
      { text: 'Mengirimkan pengingat resmi yang santun sembari merapikan kerangka laporan yang sudah tersedia', score: 4 },
      { text: 'Menyiapkan template tabel siap isi untuk unit terkait agar mereka tinggal memasukkan angka final', score: 3 },
      { text: 'Mengusulkan rapat koordinasi kilat 15 menit antarnarahubung guna mempercepat sinkronisasi data', score: 2 },
      { text: 'Melaporkan situasi keterlambatan kepada koordinator gabungan agar diberi arahan langkah percepatan', score: 1 }
    ],
    explanation: 'Komunikasi langsung yang empatik dan menawarkan bantuan penyelarasan format (skor 5) mempercepat penyelesaian tanpa konflik.'
  },
  {
    id: 'tkp-jk-18',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Sebagai ketua panitia kegiatan gabungan yang melibatkan anggota dari berbagai subbagian, cara Anda memastikan seluruh anggota merasa terlibat dan bertanggung jawab adalah...',
    options: [
      { text: 'Melibatkan anggota sejak perencanaan, membagi tugas proporsional sesuai keahlian, dan evaluasi rutin bersama', score: 5 },
      { text: 'Menyusun pembagian seksi yang rapi lalu memantau perkembangan tiap minggu lewat rapat koordinasi singkat', score: 4 },
      { text: 'Membuka ruang usulan ide acara dari setiap perwakilan subbagian sebelum menetapkan susunan panitia', score: 3 },
      { text: 'Memberikan panduan tugas tertulis yang jelas bagi tiap seksi dan menunjuk penanggung jawab masing-masing', score: 2 },
      { text: 'Mengapresiasi setiap progres anggota di grup koordinasi agar semangat kerja sama panitia tetap terjaga', score: 1 }
    ],
    explanation: 'Pelibatan sejak tahap perencanaan, pembagian tugas adil, dan evaluasi bersama (skor 5) menumbuhkan rasa memiliki seluruh panitia.'
  },
  {
    id: 'tkp-jk-19',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Seorang rekan dari divisi berbeda yang sebelumnya pernah Anda bantu dalam penyusunan data kini menghadapi kesalahan teknis mendesak menjelang audit. Sikap Anda adalah...',
    options: [
      { text: 'Meluangkan waktu sejenak membantu mendiagnosis kesalahan data bersama tanpa mengabaikan tugas utama', score: 5 },
      { text: 'Mengirimkan panduan tertulis langkah perbaikan data yang pernah Anda terapkan sebelumnya dengan jelas', score: 4 },
      { text: 'Menghubungkan rekan tersebut dengan tim pengelola aplikasi sekaligus menjelaskan konteks kendalanya', score: 3 },
      { text: 'Menyempatkan berdiskusi singkat saat jam istirahat agar tidak mengganggu tenggat pekerjaan divisi Anda', score: 2 },
      { text: 'Menyarankannya memeriksa kembali data sumber dari bulan lalu sebelum berkonsultasi dengan tim teknis', score: 1 }
    ],
    explanation: 'Bantuan langsung yang tetap menjaga prioritas tugas utama (skor 5) mempererat solidaritas dan kepercayaan lintas divisi.'
  },
  {
    id: 'tkp-jk-20',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Saat melakukan koordinasi proyek jarak jauh bersama mitra di beberapa kabupaten, sering terjadi salah tafsir mengenai status kemajuan pekerjaan masing-masing pihak. Solusi kolaboratif Anda adalah...',
    options: [
      { text: 'Membuat papan pelacakan status bersama yang diperbarui rutin dan mengadakan check-in singkat terjadwal', score: 5 },
      { text: 'Menyepakati format laporan ringkas mingguan yang dikirim setiap Jumat sore ke grup koordinasi', score: 4 },
      { text: 'Mengadakan rapat daring singkat setiap awal pekan untuk menyamakan target dan hambatan tiap kabupaten', score: 3 },
      { text: 'Menghubungi narahubung kabupaten satu per satu secara berkala guna memastikan pemahaman status kerja', score: 2 },
      { text: 'Menyusun daftar istilah status pekerjaan yang seragam supaya tidak ada perbedaan penafsiran antarwilayah', score: 1 }
    ],
    explanation: 'Transparansi lewat papan pelacakan bersama dan check-in terjadwal (skor 5) paling efektif menjaga keselarasan tim jarak jauh.'
  },
  {
    id: 'tkp-jk-21',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Keberhasilan program kerja tim Anda dipuji oleh pimpinan dalam rapat besar, padahal gagasan kuncinya berasal dari kontribusi salah satu anggota junior yang pendiam. Sikap Anda saat menyampaikan sambutan adalah...',
    options: [
      { text: 'Mengakui kontribusi seluruh tim secara terbuka dan menyebutkan khusus peran gagasan rekan junior tersebut', score: 5 },
      { text: 'Menyampaikan terima kasih atas nama kerja sama seluruh tim tanpa menonjolkan peran pribadi', score: 4 },
      { text: 'Menyebutkan bahwa keberhasilan lahir dari ide-ide segar anggota baru yang dipadukan pengalaman tim', score: 3 },
      { text: 'Mengapresiasi kinerja tim di forum lalu menyampaikan pujian khusus kepada rekan junior secara pribadi', score: 2 },
      { text: 'Mengajak rekan junior tersebut ikut memaparkan rincian teknis program pada sesi tanya jawab rapat', score: 1 }
    ],
    explanation: 'Memberikan pengakuan terbuka atas gagasan rekan junior (skor 5) membangun kepercayaan dan motivasi kolaborasi.'
  },
  {
    id: 'tkp-jk-22',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Untuk mempercepat pertukaran informasi saat terjadi perubahan kebijakan layanan daerah, cara terbaik Anda menjaga hubungan baik dengan rekan instansi vertikal maupun pemda terkait adalah...',
    options: [
      { text: 'Memelihara komunikasi berkala, memperbarui kontak narahubung resmi, dan sigap merespons permintaan data', score: 5 },
      { text: 'Aktif berkoordinasi dan berbagi pembaruan informasi setiap kali ada rapat bersama atau agenda lintas instansi', score: 4 },
      { text: 'Menyusun direktori kontak resmi antarinstansi yang mudah diakses tim agar koordinasi tidak bergantung satu orang', score: 3 },
      { text: 'Mengirimkan ringkasan perubahan kebijakan layanan secara berkala melalui surat elektronik resmi instansi', score: 2 },
      { text: 'Menjaga komunikasi santun dan responsif setiap kali menerima surat permohonan data dari instansi mitra', score: 1 }
    ],
    explanation: 'Merawat komunikasi berkala, memperbarui kontak resmi, dan sigap merespons (skor 5) menjaga jejaring antarinstansi tetap solid.'
  },

  // ===================== 5B. ADAPTASI TIK TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-tik-12',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Anda menerima surat elektronik yang tampak berasal dari bagian kepegawaian berisi permintaan segera memperbarui kata sandi portal ASN melalui tautan beralamat domain tidak resmi. Tindakan Anda adalah...',
    options: [
      { text: 'Tidak mengklik tautan, memverifikasi ke kanal resmi kepegawaian/IT, dan melaporkan indikasi phishing', score: 5 },
      { text: 'Menghapus pesan tersebut dan memeriksa akun dengan mengetik langsung alamat portal resmi di peramban', score: 4 },
      { text: 'Mengambil tangkapan layar surel tanpa membuka tautan lalu menanyakannya kepada tim keamanan IT', score: 3 },
      { text: 'Mengingatkan rekan satu ruangan untuk mewaspadai pesan bertema pembaruan sandi serupa', score: 2 },
      { text: 'Memindahkan surel ke folder spam dan menunggu informasi resmi bila memang ada jadwal pembaruan', score: 1 }
    ],
    explanation: 'Tidak mengeklik tautan, memverifikasi ke kanal resmi, dan melapor indikasi phishing (skor 5) melindungi sistem kepegawaian.'
  },
  {
    id: 'tkp-tik-13',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Unit kerja Anda masih mengolah ribuan baris rekapitulasi survei secara manual satu per satu sehingga sering memakan waktu berhari-hari dan rawan salah ketik. Langkah adaptif Anda adalah...',
    options: [
      { text: 'Membuat templat rumus otomatis atau dasbor validasi data dan mendokumentasikan cara pakainya bagi tim', score: 5 },
      { text: 'Mengusulkan pengadaan atau pemanfaatan perangkat lunak pengolahan data yang lebih otomatis kepada pimpinan', score: 4 },
      { text: 'Mengajak rekan satu tim belajar bersama memakai fitur pivot dan validasi data pada spreadsheet yang ada', score: 3 },
      { text: 'Menyusun rumus otomatis pada bagian data yang Anda tangani sambil menunjukkan efisiensinya ke atasan', score: 2 },
      { text: 'Membagi berkas rekap menjadi beberapa bagian terpisah dan membuat daftar periksa manual untuk akurasi', score: 1 }
    ],
    explanation: 'Membuat templat otomatis yang terdokumentasi dan siap dipakai seluruh tim (skor 5) meningkatkan efisiensi secara menyeluruh.'
  },
  {
    id: 'tkp-tik-14',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Kebijakan terbaru mewajibkan pengaktifan autentikasi dua faktor (2FA) dan perubahan kata sandi berkala pada seluruh aplikasi kerja, yang menurut beberapa rekan terasa merepotkan. Sikap Anda adalah...',
    options: [
      { text: 'Mengaktifkan 2FA, menjelaskan manfaat keamanan data ke rekan, dan membantu rekan yang kesulitan', score: 5 },
      { text: 'Langsung mengaktifkan 2FA dan memperbarui kata sandi kuat pada seluruh akun dinas milik Anda', score: 4 },
      { text: 'Mengusulkan pembuatan tutorial singkat satu halaman dari tim IT agar proses aktivasi 2FA lebih mudah', score: 3 },
      { text: 'Mengaktifkan fitur keamanan tersebut pada aplikasi utama dulu sebelum melengkapi di aplikasi pendukung', score: 2 },
      { text: 'Menyarankan rekan memanfaatkan aplikasi autentikator resmi yang direkomendasikan bagian IT kantor', score: 1 }
    ],
    explanation: 'Patuh pada 2FA sekaligus mengedukasi dan membantu rekan yang kesulitan (skor 5) memperkuat keamanan siber unit.'
  },
  {
    id: 'tkp-tik-15',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Instansi berencana memindahkan pengarsipan surat keluar-masuk dari lemari kertas ke sistem tata naskah dinas elektronik (TNDE). Sebagai pegawai muda di unit tersebut, peran Anda adalah...',
    options: [
      { text: 'Mempelajari alur TNDE, membantu menata skema penamaan berkas tim, dan mendampingi rekan senior', score: 5 },
      { text: 'Mengikuti aktif sosialisasi TNDE dan langsung menerapkannya pada seluruh surat masuk-keluar yang Anda tangani', score: 4 },
      { text: 'Membuat catatan ringkas alur unggah dan pencarian dokumen TNDE untuk dibagikan kepada tim unit', score: 3 },
      { text: 'Membantu memindai arsip surat penting bulan berjalan agar segera terintegrasi ke dalam sistem TNDE', score: 2 },
      { text: 'Berkoordinasi dengan bagian arsip untuk memastikan penomoran surat digital tetap sesuai tata naskah dinas', score: 1 }
    ],
    explanation: 'Menguasai sistem sekaligus menata skema berkas dan mendampingi rekan senior (skor 5) memuluskan masa transisi digital.'
  },
  {
    id: 'tkp-tik-16',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat bekerja dari luar kantor menggunakan jaringan Wi-Fi publik di ruang terbuka, Anda perlu mengakses sistem pelaporan internal yang memuat data sensitif instansi. Langkah aman yang Anda lakukan adalah...',
    options: [
      { text: 'Memakai tethering pribadi atau VPN resmi instansi sebelum masuk sistem dan selalu logout setelah selesai', score: 5 },
      { text: 'Menunda akses data sensitif tersebut hingga tiba di tempat dengan jaringan pribadi atau kantor yang aman', score: 4 },
      { text: 'Mengaktifkan koneksi aman pada perangkat kerja serta memastikan autentikasi dua faktor aktif saat masuk', score: 3 },
      { text: 'Mengerjakan draf pelaporan secara luring terlebih dahulu lalu mengunggahnya saat sudah di jaringan aman', score: 2 },
      { text: 'Memastikan seluruh sesi browser dibersihkan dan hanya mengakses data non-sensitif bila terpaksa daring', score: 1 }
    ],
    explanation: 'Menggunakan tethering pribadi atau VPN resmi serta logout tuntas (skor 5) menjaga kerahasiaan data saat bekerja mobile.'
  },
  {
    id: 'tkp-tik-17',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Dalam memanfaatkan teknologi kecerdasan buatan (AI) atau alat otomasi untuk membantu menyusun kerangka naskah informasi publik, sikap kerja yang paling tepat adalah...',
    options: [
      { text: 'Memanfaatkannya untuk draf awal tanpa memasukkan data rahasia, lalu memverifikasi fakta dan akurasi hukum', score: 5 },
      { text: 'Menggunakannya sebatas merapikan struktur kalimat dari naskah non-rahasia yang sudah terverifikasi', score: 4 },
      { text: 'Memakainya sebagai pembanding ide penyampaian publik sebelum menyusun sendiri naskah resmi instansi', score: 3 },
      { text: 'Menunggu arahan atau pedoman resmi bagian humas dan IT terkait standar penggunaan alat bantu AI', score: 2 },
      { text: 'Mengutamakan penulisan manual berbasis regulasi resmi sambil mempelajari fitur otomasi yang aman', score: 1 }
    ],
    explanation: 'Pemanfaatan AI secara bijak untuk efisiensi draf non-rahasia dengan verifikasi fakta/hukum ketat (skor 5) menjaga akuntabilitas publik.'
  },
  {
    id: 'tkp-tik-18',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat memandu rapat koordinasi daring yang dihadiri peserta dari puluhan daerah dengan kualitas koneksi internet beragam, langkah agar rapat berlangsung efektif adalah...',
    options: [
      { text: 'Membagikan bahan ringan lebih awal, menyiapkan notula kolaboratif, dan membuka opsi tanya jawab via chat', score: 5 },
      { text: 'Memulai rapat tepat waktu dan menganjurkan peserta mematikan kamera bila jaringan mulai melambat', score: 4 },
      { text: 'Menyajikan poin materi secara ringkas lalu mengirimkan rekaman serta notula resmi setelah acara usai', score: 3 },
      { text: 'Menunjuk co-host khusus untuk memantau kolom obrolan dan membantu peserta yang terkendala audio', score: 2 },
      { text: 'Mengadakan uji koneksi singkat 10 menit sebelum rapat dimulai bagi narasumber utama tiap daerah', score: 1 }
    ],
    explanation: 'Persiapan materi ringan, notula langsung, dan kanal chat inklusif (skor 5) memastikan peserta di daerah tetap mengikuti rapat efektif.'
  },
  {
    id: 'tkp-tik-19',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Anda menemukan bahwa sistem informasi layanan yang baru dirilis ternyata memiliki kendala tampilan tidak rapi saat dibuka dari layar ponsel warga. Tindakan Anda adalah...',
    options: [
      { text: 'Mendokumentasikan tangkapan layar dan jenis perangkat lalu melaporkannya ke tim pengembang agar diperbaiki', score: 5 },
      { text: 'Melaporkan kendala tampilan tersebut kepada tim IT kantor agar segera ditinjau oleh pengembang', score: 4 },
      { text: 'Mencatat halaman mana saja yang tampilannya terpotong di ponsel untuk dibahas pada evaluasi layanan', score: 3 },
      { text: 'Membantu warga yang kebingungan mengakses lewat ponsel dengan memandu tampilan desktop sementara', score: 2 },
      { text: 'Mengusulkan penambahan tombol panduan akses resmi di beranda situs selagi menunggu perbaikan tampilan', score: 1 }
    ],
    explanation: 'Laporan teknis lengkap beserta tangkapan layar dan tipe perangkat (skor 5) mempercepat tim pengembang memperbaiki bug.'
  },
  {
    id: 'tkp-tik-20',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Untuk mencegah hilangnya data penting pekerjaan apabila komputer meja kantor tiba-tiba rusak atau terkena pemadaman listrik, kebiasaan kerja digital yang paling baik adalah...',
    options: [
      { text: 'Mencadangkan data berkala ke cloud resmi instansi atau media terenkripsi sesuai SOP keamanan informasi', score: 5 },
      { text: 'Menyalin berkas penting secara berkala ke penyimpanan eksternal resmi yang disimpan aman di laci kerja', score: 4 },
      { text: 'Mengaktifkan fitur simpan otomatis pada dokumen kerja serta menyinkronkannya ke server internal unit', score: 3 },
      { text: 'Membuat jadwal rutin setiap Jumat sore untuk merapikan dan menggandakan arsip penting tim', score: 2 },
      { text: 'Memastikan komputer kerja terhubung dengan perangkat penyimpan daya cadangan (UPS) agar aman saat listrik padam', score: 1 }
    ],
    explanation: 'Pencadangan berkala ke sarana resmi terenkripsi sesuai SOP (skor 5) melindungi keutuhan data sekaligus keamanan informasi.'
  },
  {
    id: 'tkp-tik-21',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Ketika terjadi gangguan sementara pada salah satu menu aplikasi pelayanan yang baru diperbarui sehingga antrean pengguna menumpuk, sikap Anda sebagai operator layanan adalah...',
    options: [
      { text: 'Mencatat pesan error akurat untuk tim IT, memantau perbaikan, dan memakai alur cadangan resmi layanan', score: 5 },
      { text: 'Menghubungi helpdesk IT segera dan menyampaikan informasi estimasi pemulihan kepada pemohon', score: 4 },
      { text: 'Mengecek apakah kendala serupa juga terjadi di loket lain agar tim IT mendapat gambaran menyeluruh', score: 3 },
      { text: 'Menenangkan pemohon di ruang tunggu sembari menerima dan memeriksa kelengkapan berkas fisik lebih dulu', score: 2 },
      { text: 'Menyalakan ulang sesi aplikasi sesuai prosedur standar sambil menunggu arahan dari petugas teknis', score: 1 }
    ],
    explanation: 'Pelaporan pesan error yang presisi disertai aktivasi alur cadangan resmi (skor 5) menjaga layanan tetap berjalan.'
  },
  {
    id: 'tkp-tik-22',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Atasan meminta Anda merangkum tren pengaduan masyarakat dalam enam bulan terakhir agar pimpinan mudah membaca jenis masalah terbanyak di tiap wilayah. Cara penyajian paling efektif adalah...',
    options: [
      { text: 'Mengelompokkan data kategori dan wilayah ke dasbor grafik interaktif disertai poin kesimpulan utama', score: 5 },
      { text: 'Menyusun tabel ringkasan persentase kategori masalah beserta diagram batang di dokumen presentasi', score: 4 },
      { text: 'Mengolah data pengaduan ke dalam spreadsheet terstruktur dengan filter wilayah dan ringkasan angka', score: 3 },
      { text: 'Membuat laporan tertulis per bulan yang dilengkapi daftar lima keluhan terbanyak di masing-masing daerah', score: 2 },
      { text: 'Menyajikan peta sebaran pengaduan sederhana disertai catatan rekomendasi tindak lanjut tiap bidang', score: 1 }
    ],
    explanation: 'Visualisasi dasbor grafik interaktif disertai poin kesimpulan utama (skor 5) memudahkan pimpinan mengambil keputusan cepat.'
  },

  // ===================== 6B. ANTI RADIKALISME TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-ar-12',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang rekan kerja baru sering menyebarkan pamflet digital yang menyatakan bahwa mematuhi hukum nasional dan hormat bendera bertentangan dengan ajaran kebenaran mutlak versinya. Sikap terbaik Anda adalah...',
    options: [
      { text: 'Berdiskusi santun berbasis konstitusi dan moderasi, serta melapor ke atasan bila penyebaran terus berlanjut', score: 5 },
      { text: 'Menyampaikan tenang namun tegas bahwa setiap ASN terikat sumpah setia pada Pancasila, UUD 1945, dan NKRI', score: 4 },
      { text: 'Mengingatkan di grup kerja agar seluruh anggota tidak membagikan materi yang menolak simbol negara', score: 3 },
      { text: 'Menyampaikan temuan pamflet tersebut kepada unit pembinaan pegawai untuk mendapat arahan pendampingan', score: 2 },
      { text: 'Mengajak rekan senior berdiskusi bersama pegawai baru itu guna menjelaskan etika kebangsaan ASN secara hangat', score: 1 }
    ],
    explanation: 'Dialog konstitusional yang santun disertai pelaporan bila berlanjut (skor 5) menjaga ketegasan ideologi tanpa memicu konflik.'
  },
  {
    id: 'tkp-ar-13',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Saat berdiskusi di ruang publik kantor, muncul perdebatan panas yang mulai mengarah pada pelabelan negatif dan pengucilan terhadap kelompok minoritas tertentu. Tindakan Anda untuk meredamnya adalah...',
    options: [
      { text: 'Menengahi diskusi objektif, mengingatkan pentingnya hormat martabat sesama, dan kembalikan ke topik kerja', score: 5 },
      { text: 'Mengingatkan rekan-rekan agar tidak menggeneralisasi sifat buruk kepada suatu kelompok suku atau agama', score: 4 },
      { text: 'Mengalihkan pembicaraan secara halus ke agenda pekerjaan tim yang sedang membutuhkan penyelesaian', score: 3 },
      { text: 'Menyampaikan pandangan berimbang berbasis fakta keberagaman agar suasana diskusi kembali sejuk', score: 2 },
      { text: 'Mengajak peserta diskusi menyudahi perdebatan topik sensitif demi menjaga kenyamanan ruang kerja bersama', score: 1 }
    ],
    explanation: 'Menengahi langsung secara objektif dan mengembalikan ke profesionalitas kerja (skor 5) memutus ujaran intoleran.'
  },
  {
    id: 'tkp-ar-14',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda melihat remaja di lingkungan tempat tinggal Anda mulai tertarik mengikuti ajakan forum daring tertutup yang mengampanyekan pembenaran aksi kekerasan sebagai solusi perubahan sosial. Langkah bijak Anda adalah...',
    options: [
      { text: 'Berdialog dengan orang tua dan tokoh warga untuk pendampingan literasi kritis serta konsultasi aparat bila perlu', score: 5 },
      { text: 'Mengajak remaja tersebut berdiskusi santai mengenai bahaya info sepihak dan pentingnya cara damai bermasyarakat', score: 4 },
      { text: 'Memberitahu ketua RT agar diadakan kegiatan positif pemuda dan pengawasan lingkungan secara persuasif', score: 3 },
      { text: 'Mengajak remaja tersebut bergabung dalam kegiatan karang taruna atau olahraga rutin di lingkungan sekitar', score: 2 },
      { text: 'Membagikan informasi ciri konten ekstremis kepada para orang tua melalui forum pertemuan warga', score: 1 }
    ],
    explanation: 'Melibatkan orang tua, tokoh warga, dan konsultasi aparat bila ada indikasi perekrutan (skor 5) menjaga pencegahan tetap humanis dan aman.'
  },
  {
    id: 'tkp-ar-15',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam memilih materi ceramah keagamaan atau pembinaan mental bulanan di kantor, Anda dimintai saran panitia agar kegiatan tersebut memperkuat persatuan pegawai. Usulan terbaik Anda adalah...',
    options: [
      { text: 'Memilih narasumber moderat yang menyejukkan, menjunjung toleransi, dan selaras semangat kebangsaan', score: 5 },
      { text: 'Memastikan tema kegiatan menekankan etika kerja, integritas, dan kerukunan antarpegawai lintas latar', score: 4 },
      { text: 'Meminta rekomendasi narasumber tepercaya dari instansi pembina moderasi beragama atau kepegawaian', score: 3 },
      { text: 'Mengusulkan format diskusi interaktif bertema nilai persatuan dan pelayanan publik yang aplikatif', score: 2 },
      { text: 'Menyarankan panitia meninjau rekam jejak ceramah calon pembicara terlebih dahulu sebelum mengundang', score: 1 }
    ],
    explanation: 'Memilih narasumber berwawasan moderat dan toleran (skor 5) memastikan pembinaan mental memperkuat persatuan pegawai.'
  },
  {
    id: 'tkp-ar-16',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang pemohon layanan meminta agar permohonannya hanya dilayani oleh petugas yang memiliki keyakinan sama dengannya sambil merendahkan petugas loket lain yang berbeda latar belakang. Sikap Anda adalah...',
    options: [
      { text: 'Menolak permintaan diskriminatif itu santun namun tegas serta menegaskan layanan setara tanpa SARA', score: 5 },
      { text: 'Tetap melayani pemohon dengan profesional sambil meyakinkan bahwa seluruh petugas memiliki kompetensi sama', score: 4 },
      { text: 'Mengajak penyelia layanan ikut menjelaskan standar pelayanan publik yang adil bagi seluruh masyarakat', score: 3 },
      { text: 'Menjelaskan maklumat pelayanan instansi yang menjamin kesetaraan hak setiap warga tanpa membeda-bedakan', score: 2 },
      { text: 'Meminta pemohon tetap menghormati seluruh petugas yang bertugas sesuai prosedur antrean resmi', score: 1 }
    ],
    explanation: 'Menolak santun namun tegas terhadap permintaan diskriminatif (skor 5) menegakkan prinsip kesetaraan layanan negara.'
  },
  {
    id: 'tkp-ar-17',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda menemukan tautan situs penggalangan dana daring berkedok bantuan sosial yang setelah dicek ternyata tidak memiliki izin resmi dan terindikasi terafiliasi dengan kelompok penyebar kekerasan. Tindakan Anda adalah...',
    options: [
      { text: 'Tidak menyebar tautan, edukasi rekan berdonasi lewat lembaga resmi, dan laporkan ke kanal pemerintah', score: 5 },
      { text: 'Melaporkan situs mencurigakan tersebut melalui fitur pelaporan platform dan memperingatkan grup kerja', score: 4 },
      { text: 'Mengingatkan rekan yang terlanjur menerima tautan tersebut agar selalu mengecek izin resmi lembaga amil', score: 3 },
      { text: 'Membagikan daftar lembaga penyalur bantuan sosial resmi terverifikasi sebagai rujukan aman bagi rekan', score: 2 },
      { text: 'Mengabaikan ajakan donasi tidak resmi tersebut dan menghapus pesannya agar tidak tersebar tidak sengaja', score: 1 }
    ],
    explanation: 'Menolak menyebar, mengedukasi, sekaligus melaporkan ke kanal resmi pemerintah (skor 5) mencegah pendanaan kelompok ekstrem.'
  },
  {
    id: 'tkp-ar-18',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Ketika masyarakat di sekitar wilayah kerja terprovokasi oleh isu hoaks penodaan tempat ibadah hingga nyaris memicu aksi massa, kontribusi paling konstruktif yang dapat Anda lakukan sesuai kapasitas adalah...',
    options: [
      { text: 'Menyebar klarifikasi resmi dari tokoh dan aparat berwenang serta mengajak warga menahan diri', score: 5 },
      { text: 'Menghubungi tokoh lintas agama atau aparat setempat untuk mengabarkan situasi agar segera dimediasi', score: 4 },
      { text: 'Mengingatkan keluarga dan tetangga terdekat agar tetap tenang dan tidak terpancing provokasi hoaks', score: 3 },
      { text: 'Mengonfirmasi kebenaran informasi kepada pihak keamanan wilayah sebelum menyampaikannya kepada warga sekitar', score: 2 },
      { text: 'Mengimbau masyarakat di grup komunikasi warga agar menunggu keterangan resmi dari pihak berwajib', score: 1 }
    ],
    explanation: 'Menyebarkan klarifikasi resmi sekaligus mengajak warga menahan diri (skor 5) efektif meredam provokasi aksi massa.'
  },
  {
    id: 'tkp-ar-19',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam sebuah pelatihan kebangsaan, sebagian peserta berpendapat bahwa di era globalisasi, nilai-nilai Pancasila sudah tidak lagi relevan dan boleh diganti dengan ideologi lain. Sikap argumentatif Anda adalah...',
    options: [
      { text: 'Menyampaikan argumen santun berbasis sejarah bahwa Pancasila terbuka terhadap zaman dan jaga persatuan', score: 5 },
      { text: 'Menjelaskan bahwa Pancasila adalah konsensus final pendiri bangsa yang menjadi dasar konstitusi negara', score: 4 },
      { text: 'Mengajak peserta melihat contoh nyata penerapan nilai Pancasila dalam menjaga kerukunan bangsa majemuk', score: 3 },
      { text: 'Meminta fasilitator pelatihan ikut meluruskan pemahaman mengenai sifat ideologi terbuka Pancasila', score: 2 },
      { text: 'Mendengarkan pandangan peserta lain dengan tenang lalu menegaskan posisi konstitusional ASN pada Pancasila', score: 1 }
    ],
    explanation: 'Dialog rasional, santun, dan kontekstual tentang relevansi Pancasila (skor 5) membela ideologi negara secara meyakinkan.'
  },
  {
    id: 'tkp-ar-20',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Rekan kerja di sebelah Anda tiba-tiba bersikap eksklusif, menolak bekerja sama dalam tim proyek dengan alasan tidak ingin berinteraksi dengan rekan lain yang berbeda latar belakang keyakinan. Sebagai rekan satu tim, tindakan Anda adalah...',
    options: [
      { text: 'Mengajak dialog pribadi soal etika inklusif ASN dan berkonsultasi dengan atasan bila tugas tetap terhambat', score: 5 },
      { text: 'Menegaskan secara santun bahwa pembagian tim murni berbasis kompetensi kerja, bukan latar belakang pribadi', score: 4 },
      { text: 'Membantu menjembatani komunikasi tugas sementara sembari mendorong rekan bersikap lebih terbuka', score: 3 },
      { text: 'Mengajak seluruh anggota tim berdiskusi mengenai pentingnya kerja sama profesional tanpa membeda-bedakan', score: 2 },
      { text: 'Melaporkan hambatan koordinasi tersebut kepada koordinator tim supaya target proyek tidak tertunda', score: 1 }
    ],
    explanation: 'Dialog persuasif personal disertai konsultasi atasan bila menghambat tugas (skor 5) menjaga inklusivitas dan kinerja tim.'
  },
  {
    id: 'tkp-ar-21',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Jika Anda melihat tayangan video pendek di media sosial yang mengagungkan aksi teror atau perusakan fasilitas publik dengan musik heroik untuk memengaruhi anak muda, tindakan literasi digital Anda adalah...',
    options: [
      { text: 'Melaporkan konten ke moderasi platform dan Komdigi agar ditindak serta tidak ikut menyebarluaskannya', score: 5 },
      { text: 'Menggunakan fitur laporkan konten berbahaya pada aplikasi media sosial dan menutup tayangan tersebut', score: 4 },
      { text: 'Mengingatkan keluarga atau adik agar tidak terpengaruh tayangan yang memuja aksi kekerasan', score: 3 },
      { text: 'Mengganti tontonan dan membagikan konten literasi digital positif sebagai penyeimbang di lini masa', score: 2 },
      { text: 'Langsung melewati video tersebut tanpa berinteraksi agar algoritma tidak memperluas jangkauannya', score: 1 }
    ],
    explanation: 'Melaporkan ke moderasi platform dan kanal resmi pemerintah tanpa memviralkan (skor 5) memutus penyebaran propaganda kekerasan.'
  },
  {
    id: 'tkp-ar-22',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Menurut Anda, pendekatan paling tepat yang harus dilakukan instansi pemerintah untuk menjaga ketahanan pegawai dari paparan paham ekstremisme dan intoleransi adalah...',
    options: [
      { text: 'Membangun dialog sehat, keteladanan adil pimpinan, penguatan kebangsaan, dan deteksi dini yang humanis', score: 5 },
      { text: 'Mengadakan seminar kebangsaan dan penguatan kode etik ASN secara berkala bagi seluruh pegawai', score: 4 },
      { text: 'Menciptakan budaya kerja inklusif melalui kegiatan kolaborasi lintas unit dan latar belakang pegawai', score: 3 },
      { text: 'Menyusun pakta integritas kebangsaan disertai evaluasi pembinaan mental pegawai setiap tahun', score: 2 },
      { text: 'Menyediakan kanal konsultasi internal yang aman bagi pegawai untuk berdiskusi mengenai isu kebangsaan', score: 1 }
    ],
    explanation: 'Kombinasi keteladanan pimpinan, dialog sehat, literasi kebangsaan, dan deteksi dini humanis (skor 5) membangun ketahanan berkelanjutan.'
  }
];
