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
      { text: 'Menyapa dengan ramah, membantu mengarahkan pengisian langkah demi langkah secara cepat, dan tetap menjaga kelancaran antrean', score: 5 },
      { text: 'Meminta petugas keamanan atau rekan di meja informasi untuk mendampingi warga tersebut sementara Anda melayani antrean berikutnya', score: 4 },
      { text: 'Menjelaskan petunjuk singkat secara lisan lalu meminta warga tersebut membaca papan panduan di ruang tunggu', score: 3 },
      { text: 'Menyarankan warga tersebut pulang dahulu untuk meminta bantuan anggota keluarganya di rumah', score: 2 },
      { text: 'Meminta warga tersebut keluar dari barisan antrean karena memperlambat layanan pemohon lain', score: 1 }
    ],
    explanation: 'Pelayanan publik menuntut sikap ramah, responsif, inklusif terhadap kelompok rentan/lansia, sekaligus tetap menjaga ketertiban antrean.'
  },
  {
    id: 'tkp-pp-02',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang pemohon layanan datang dengan nada suara tinggi dan marah karena berkasnya dikembalikan akibat kurang lengkap, padahal syarat tersebut sudah tercantum di papan pengumuman. Sikap Anda sebagai petugas pelayanan adalah...',
    options: [
      { text: 'Tetap tenang, mendengarkan keluhannya dengan empati, meminta maaf atas ketidaknyamanannya, lalu menjelaskan kekurangan berkas dan cara melengkapinya dengan jelas', score: 5 },
      { text: 'Menenangkan pemohon tersebut dan langsung menunjukkan daftar persyaratan resmi di papan pengumuman', score: 4 },
      { text: 'Mendengarkan keluhannya hingga selesai tanpa menyela kemudian meminta petugas senior menanganinya', score: 3 },
      { text: 'Memintanya menurunkan nada bicara terlebih dahulu sebelum berkasnya dapat diperiksa ulang', score: 2 },
      { text: 'Membalas dengan nada tegas agar pemohon menyadari bahwa kelalaian berasal dari dirinya sendiri', score: 1 }
    ],
    explanation: 'Mengendalikan emosi, bersikap empatik, dan memberikan solusi konkret untuk melengkapi berkas adalah standar prima pelayanan publik.'
  },
  {
    id: 'tkp-pp-03',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Lima menit sebelum jam istirahat siang berakhir, datang seorang warga dari desa terpencil yang membutuhkan legalisasi dokumen mendesak pada hari itu juga. Apa yang akan Anda lakukan?',
    options: [
      { text: 'Segera melayani dan memproses dokumennya sesuai prosedur karena warga tersebut menempuh perjalanan jauh', score: 5 },
      { text: 'Menerima berkasnya terlebih dahulu dan memprosesnya tepat setelah jam pelayanan siang dibuka kembali', score: 4 },
      { text: 'Memeriksa kelengkapan berkas secara singkat lalu menjanjikan penyelesaian pada keesokan paginya', score: 3 },
      { text: 'Menyarankan warga tersebut menunggu di luar hingga bel jam istirahat berakhir', score: 2 },
      { text: 'Menolak pengajuan berkas karena saat itu masih merupakan hak waktu istirahat pegawai', score: 1 }
    ],
    explanation: 'Orientasi pelayanan prima mengutamakan kepentingan dan urgensi masyarakat secara tulus tanpa mengabaikan prosedur.'
  },
  {
    id: 'tkp-pp-04',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang kenalan lama menghubungi Anda dan meminta berkas izin usahanya didahulukan dari antrean pemohon lain dengan imbalan ucapan terima kasih khusus. Sikap Anda adalah...',
    options: [
      { text: 'Menolak secara santun dan menjelaskan bahwa seluruh pemohon berhak mendapatkan urutan layanan yang adil sesuai nomor antrean', score: 5 },
      { text: 'Memintanya tetap mengambil nomor antrean reguler sambil membantunya mengecek kelengkapan syarat terlebih dahulu', score: 4 },
      { text: 'Mengalihkan pengurusan berkas kenalan tersebut kepada petugas loket lain agar tetap objektif', score: 3 },
      { text: 'Mendahulukan berkasnya hanya jika antrean sedang sepi agar tidak terlihat oleh pemohon lain', score: 2 },
      { text: 'Memproses permintaannya segera demi menjaga hubungan baik dengan kenalan lama', score: 1 }
    ],
    explanation: 'Keadilan dan non-diskriminasi adalah prinsip dasar pelayanan publik ASN; tidak boleh ada jalur istimewa yang melanggar antrean.'
  },
  {
    id: 'tkp-pp-05',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda ditempatkan di unit pelayanan masyarakat yang masih sering menerima keluhan serupa terkait alur pengajuan layanan yang membingungkan warga. Inisiatif terbaik Anda adalah...',
    options: [
      { text: 'Mengusulkan pembuatan infografis alur layanan yang ringkas di loket dan laman FAQ daring agar mudah dipahami masyarakat', score: 5 },
      { text: 'Mengumpulkan seluruh catatan keluhan warga untuk dilaporkan dalam rapat evaluasi bulanan pimpinan', score: 4 },
      { text: 'Menjelaskan ulang alur pengajuan secara lisan kepada setiap warga yang bertanya di loket', score: 3 },
      { text: 'Meminta bagian humas menangani seluruh pertanyaan teknis warga agar loket tidak terhambat', score: 2 },
      { text: 'Tetap menjalankan tugas sesuai alur yang ada karena perubahan prosedur bukan wewenang staf', score: 1 }
    ],
    explanation: 'ASN yang berorientasi pelayanan selalu proaktif mencari solusi kreatif untuk menghilangkan hambatan informasi bagi masyarakat.'
  },
  {
    id: 'tkp-pp-06',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Saat bertugas di daerah terpencil dengan sebagian warga belum lancar membaca, Anda diminta mensosialisasikan sistem antrean layanan kesehatan yang baru. Langkah paling efektif adalah...',
    options: [
      { text: 'Memberikan penjelasan lisan secara langsung dengan bahasa sederhana disertai peragaan visual dan melibatkan tokoh warga untuk menyebarkan informasi', score: 5 },
      { text: 'Menjelaskan tata cara antrean secara lisan di ruang tunggu setiap pagi sebelum pelayanan dimulai', score: 4 },
      { text: 'Memasang poster bergambar besar di dekat loket pendaftaran agar warga dapat menirunya', score: 3 },
      { text: 'Membagikan selebaran tertulis kepada keluarga pasien yang mengantar ke klinik', score: 2 },
      { text: 'Menjalankan sistem baru apa adanya sambil membiarkan warga belajar sendiri seiring waktu', score: 1 }
    ],
    explanation: 'Pelayanan publik harus menyesuaikan karakteristik penerima layanan; kombinasi komunikasi lisan, visual, dan pelibatan warga sangat efektif.'
  },
  {
    id: 'tkp-pp-07',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Dalam situasi antrean yang padat, seorang ibu hamil datang mengurus dokumen kependudukan yang memerlukan verifikasi tatap muka. Sikap Anda sebagai petugas adalah...',
    options: [
      { text: 'Mengarahkan ibu hamil tersebut ke jalur/kursi prioritas layanan sesuai standar pelayanan ramah kelompok rentan sambil menjelaskan kepada pengantre lain', score: 5 },
      { text: 'Menyediakan tempat duduk yang nyaman dan membantunya menyiapkan dokumen sambil menunggu giliran cepat', score: 4 },
      { text: 'Meminta rekan kerja memeriksa kelengkapan berkasnya terlebih dahulu sebelum dipanggil', score: 3 },
      { text: 'Memintanya menunggu sesuai nomor urut seperti pemohon lain agar tidak memicu protes', score: 2 },
      { text: 'Menyarankannya datang kembali esok hari saat jumlah pengantre lebih sedikit', score: 1 }
    ],
    explanation: 'Sesuai UU Pelayanan Publik, kelompok rentan (ibu hamil, lansia, disabilitas) berhak memperoleh fasilitas dan jalur layanan prioritas secara transparan.'
  },
  {
    id: 'tkp-pp-08',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Sistem antrean daring di instansi Anda mengalami gangguan teknis mendadak selama 20 menit sehingga sejumlah warga mulai gelisah. Apa tindakan Anda?',
    options: [
      { text: 'Segera menginformasikan kendala secara terbuka kepada warga, beralih ke pencatatan antrean manual sementara, dan berkoordinasi dengan tim IT', score: 5 },
      { text: 'Meminta maaf atas gangguan jaringan dan menghubungi tim IT agar segera memperbaikinya', score: 4 },
      { text: 'Tetap menenangkan warga di ruang tunggu sambil menunggu sistem kembali normal', score: 3 },
      { text: 'Menyarankan warga yang terburu-buru untuk kembali lagi pada hari berikutnya', score: 2 },
      { text: 'Menutup loket sementara sampai jaringan internet pulih sepenuhnya tanpa penjelasan', score: 1 }
    ],
    explanation: 'Transparansi informasi dan penyediaan solusi alternatif (manual fallback) mencegah kepanikan serta menjaga kontinuitas pelayanan.'
  },
  {
    id: 'tkp-pp-09',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda melihat seorang rekan petugas loket bersikap ketus kepada warga yang kurang paham prosedur administrasi. Tindakan Anda setelah warga tersebut selesai dilayani adalah...',
    options: [
      { text: 'Mengajak rekan tersebut berdiskusi secara pribadi dengan sopan dan mengingatkannya tentang standar keramahan pelayanan publik', score: 5 },
      { text: 'Membantu menjelaskan kembali prosedur kepada warga tersebut dengan ramah agar citra instansi terjaga', score: 4 },
      { text: 'Mencatat kejadian tersebut sebagai bahan evaluasi budaya kerja dalam rapat internal tim', score: 3 },
      { text: 'Langsung melaporkannya kepada kepala bagian tanpa berbicara terlebih dahulu dengan rekan bersangkutan', score: 2 },
      { text: 'Membiarkan saja karena setiap petugas memiliki gaya komunikasi yang berbeda-beda', score: 1 }
    ],
    explanation: 'Menegur rekan secara personal dan konstruktif menjaga etika kerja sekaligus meningkatkan kualitas pelayanan publik instansi.'
  },
  {
    id: 'tkp-pp-10',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Instansi Anda meluncurkan survei kepuasan masyarakat secara digital, namun banyak pemohon melewatkannya karena terburu-buru pulang. Bagaimana sikap Anda?',
    options: [
      { text: 'Mempermudah akses survei melalui kode QR di meja layanan dan mengajak pemohon secara sopan memberikan penilaian jujur demi perbaikan layanan', score: 5 },
      { text: 'Mengingatkan setiap pemohon setelah dokumen selesai diserahkan agar mengisi survei kepuasan', score: 4 },
      { text: 'Menempatkan petugas khusus di pintu keluar untuk membantu pemohon mengisi kuesioner singkat', score: 3 },
      { text: 'Mengisi sebagian kuesioner atas nama pemohon yang tampak puas agar target responden tercapai', score: 2 },
      { text: 'Membiarkan pemohon memilih mengisi atau tidak tanpa perlu mengarahkan sama sekali', score: 1 }
    ],
    explanation: 'Memudahkan akses umpan balik secara jujur dan sukarela membantu perbaikan mutu layanan berkelanjutan tanpa memanipulasi data.'
  },
  {
    id: 'tkp-pp-11',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang penyandang disabilitas tunarungu datang mengurus surat keterangan di kantor Anda tanpa pendamping. Cara berkomunikasi yang paling tepat adalah...',
    options: [
      { text: 'Menghadap ke arahnya dengan ekspresi ramah, berkomunikasi melalui tulisan jelas atau media visual pendukung, dan memastikan ia memahami setiap tahapan', score: 5 },
      { text: 'Menuliskan seluruh syarat layanan pada selembar kertas lalu menyerahkannya dengan sopan', score: 4 },
      { text: 'Memanggil rekan kerja yang sedikit memahami bahasa isyarat untuk membantu menerjemahkan', score: 3 },
      { text: 'Berbicara sangat keras dan perlahan sambil menunjuk papan pengumuman instansi', score: 2 },
      { text: 'Memintanya datang kembali di lain hari bersama anggota keluarga yang dapat berbicara', score: 1 }
    ],
    explanation: 'Pelayanan inklusif menuntut penyesuaian media komunikasi (tulisan/visual/bahasa isyarat) dengan penuh hormat agar penyandang disabilitas terlayani mandiri.'
  },

  // ===================== 2. SOSIAL BUDAYA (11 Soal) =====================
  {
    id: 'tkp-sb-01',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Anda baru saja dimutasi ke unit kerja di daerah yang memiliki adat istiadat dan bahasa pergaulan yang sangat berbeda dari daerah asal Anda. Sikap Anda dalam beradaptasi adalah...',
    options: [
      { text: 'Mempelajari adat istiadat setempat secara terbuka, menghormatinya dalam interaksi sehari-hari, serta tetap menjalin komunikasi hangat dengan semua rekan', score: 5 },
      { text: 'Menghormati kebiasaan warga sekitar dan mengikuti kegiatan kantor seperti biasa dengan sopan', score: 4 },
      { text: 'Menjalin keakraban terlebih dahulu dengan rekan kerja yang mudah diajak berkomunikasi', score: 3 },
      { text: 'Menjaga jarak seperlunya agar tidak melakukan kesalahan etika terhadap adat setempat', score: 2 },
      { text: 'Mempertahankan sepenuhnya kebiasaan daerah asal dan meminta rekan baru memahaminya', score: 1 }
    ],
    explanation: 'ASN yang adaptif secara sosial budaya mampu menghormati kearifan lokal tanpa kehilangan jati diri profesional.'
  },
  {
    id: 'tkp-sb-02',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Di lingkungan tempat tinggal Anda, warga sedang bergotong royong mempersiapkan perayaan hari besar keagamaan yang bukan merupakan agama Anda. Sebagai bagian dari warga setempat, sikap Anda adalah...',
    options: [
      { text: 'Turut berpartisipasi dalam kerja bakti kebersihan dan persiapan teknis lingkungan sesuai batas toleransi demi kerukunan warga', score: 5 },
      { text: 'Memberikan dukungan berupa bantuan konsumsi atau logistik bagi warga yang sedang bergotong royong', score: 4 },
      { text: 'Menyampaikan ucapan selamat dan izin tidak hadir jika sedang memiliki kesibukan mendesak', score: 3 },
      { text: 'Berada di dalam rumah sepanjang kegiatan berlangsung agar tidak mengganggu acara warga', score: 2 },
      { text: 'Menolak segala bentuk keterlibatan lingkungan karena berbeda keyakinan', score: 1 }
    ],
    explanation: 'Gotong royong sosial kemasyarakatan adalah wujud nyata toleransi dan harmoni sosial dalam keberagaman Indonesia.'
  },
  {
    id: 'tkp-sb-03',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam satu kelompok kerja proyek lintas daerah, terjadi kesalahpahaman akibat gaya bicara salah seorang anggota yang terdengar keras menurut budaya anggota lainnya. Sebagai anggota tim, sikap Anda adalah...',
    options: [
      { text: 'Menengahi dengan bijaksana, menjelaskan perbedaan latar budaya komunikasi masing-masing pihak, dan mengarahkan tim kembali fokus pada solusi kerja', score: 5 },
      { text: 'Mengajak kedua rekan tersebut berbicara secara santai di luar rapat agar saling memahami karakter masing-masing', score: 4 },
      { text: 'Menasihati rekan yang berbicara keras agar melembutkan intonasinya di dalam forum tim', score: 3 },
      { text: 'Memilih diam agar tidak memperkeruh suasana diskusi kelompok', score: 2 },
      { text: 'Mengusulkan pemisahan kelompok kerja berdasarkan kesamaan latar belakang daerah', score: 1 }
    ],
    explanation: 'Kemampuan mengelola keberagaman budaya (cultural intelligence) mencegah konflik dan memperkuat soliditas tim.'
  },
  {
    id: 'tkp-sb-04',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Sebagian rekan kerja di kantor mengeluhkan kurang nyamannya jadwal rapat yang berbenturan dengan waktu ibadah kelompok agama tertentu. Jika Anda adalah koordinator rapat, tindakan Anda adalah...',
    options: [
      { text: 'Menyesuaikan jadwal rapat atau memberi jeda waktu istirahat ibadah agar seluruh pegawai dapat menjalankan kewajiban agama dengan tenang', score: 5 },
      { text: 'Berdiskusi dengan tim untuk menyepakati jam rapat yang paling tidak mengganggu waktu ibadah siapa pun', score: 4 },
      { text: 'Mempersilakan pegawai yang berkepentingan izin keluar sebentar saat rapat berlangsung', score: 3 },
      { text: 'Mengikuti jadwal yang sudah ditetapkan atasan dan mencatat masukan untuk rapat berikutnya', score: 2 },
      { text: 'Tetap melanjutkan rapat tanpa jeda demi mengejar efisiensi waktu kerja', score: 1 }
    ],
    explanation: 'Menghormati hak beribadah setiap warga/pegawai menciptakan iklim kerja yang harmonis dan berkeadilan.'
  },
  {
    id: 'tkp-sb-05',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Sebagai kepala lingkungan/RT di kawasan yang kini banyak dihuni warga pendatang dari berbagai suku dan latar profesi yang sibuk, langkah terbaik agar warga tetap guyub adalah...',
    options: [
      { text: 'Menyapa langsung secara personal maupun melalui grup komunikasi warga untuk mengajak berpartisipasi dalam kegiatan sosial yang fleksibel waktunya', score: 5 },
      { text: 'Membuat surat edaran jadwal pertemuan warga setiap bulan pada akhir pekan', score: 4 },
      { text: 'Mengajak warga yang sudah aktif terlebih dahulu untuk menjadi contoh bagi warga pendatang', score: 3 },
      { text: 'Memaklumi kesibukan pendatang sehingga tidak perlu mengundang mereka dalam agenda lingkungan', score: 2 },
      { text: 'Memberlakukan denda wajib bagi warga yang tidak pernah menghadiri kerja bakti', score: 1 }
    ],
    explanation: 'Pendekatan personal dan persuasif yang menghargai kesibukan warga efektif membangun kohesi sosial tanpa pemaksaan.'
  },
  {
    id: 'tkp-sb-06',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Anda melihat seorang teman kantor sering melontarkan candaan yang menyinggung logat daerah rekan kerja baru. Sikap Anda yang paling tepat adalah...',
    options: [
      { text: 'Mengingatkan teman tersebut secara empat mata dengan sopan bahwa candaan berbasis suku/logat dapat melukai perasaan dan tidak sesuai etika kerja', score: 5 },
      { text: 'Mengalihkan pembicaraan ke topik pekerjaan agar rekan baru tidak merasa canggung', score: 4 },
      { text: 'Memberikan dukungan moril kepada rekan baru dan menyarankannya tidak terlalu memasukkan ke hati', score: 3 },
      { text: 'Ikut tersenyum canggung karena menganggap hal itu hanya bercanda biasa', score: 2 },
      { text: 'Ikut menimpali candaan agar suasana ruang kerja terasa lebih santai', score: 1 }
    ],
    explanation: 'Menolak mikroagresi atau perundungan berbasis identitas daerah secara santun menjaga martabat dan inklusivitas lingkungan kerja.'
  },
  {
    id: 'tkp-sb-07',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Ketika menaiki kereta komuter yang penuh sesak dalam keadaan lelah sepulang kerja, di depan Anda berdiri seorang ibu hamil, seorang lansia, dan seorang anak usia sekolah dasar. Tindakan Anda adalah...',
    options: [
      { text: 'Segera berdiri memberikan tempat duduk kepada ibu hamil atau lansia yang paling berisiko secara fisik, serta memastikan mereka aman', score: 5 },
      { text: 'Menawarkan tempat duduk kepada penumpang lanjut usia di depan Anda dengan sopan', score: 4 },
      { text: 'Mengajak penumpang lain di kursi prioritas sebelah ikut memberi ruang bagi mereka', score: 3 },
      { text: 'Tetap duduk karena Anda juga sangat kelelahan setelah berjalan jauh seharian', score: 2 },
      { text: 'Pura-pura tertidur agar tidak merasa sungkan kepada penumpang yang berdiri', score: 1 }
    ],
    explanation: 'Kepekaan sosial dan empati terhadap kelompok rentan di ruang publik merupakan karakter dasar pelayan masyarakat.'
  },
  {
    id: 'tkp-sb-08',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Di kantor Anda tersedia program pertukaran pegawai antardaerah selama tiga bulan. Anda ditugaskan ke wilayah yang mayoritas penduduknya berbusana sopan sesuai adat lokal. Sikap Anda adalah...',
    options: [
      { text: 'Menyesuaikan cara berpakaian sopan sesuai norma dan adat daerah setempat selama bertugas sebagai wujud penghormatan budaya', score: 5 },
      { text: 'Tetap mengenakan seragam dinas standar sambil menghormati warga yang mengenakan busana adat', score: 4 },
      { text: 'Bertanya kepada rekan lokal mengenai batasan etika berpenampilan agar tidak menyinggung warga', score: 3 },
      { text: 'Berpakaian seperti biasa saat di kota asal karena merasa itu hak pribadi masing-masing', score: 2 },
      { text: 'Mengajukan keberatan penugasan ke pimpinan karena merasa kurang nyaman dengan adat baru', score: 1 }
    ],
    explanation: 'Kemampuan menyesuaikan diri dengan norma kesopanan dan budaya lokal menunjukkan kedewasaan sosial budaya seorang ASN.'
  },
  {
    id: 'tkp-sb-09',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Tetangga sebelah rumah menumpuk sampah di depan pagarnya hingga menimbulkan bau tidak sedap karena menunggak iuran kebersihan lingkungan. Sikap Anda yang paling bijak adalah...',
    options: [
      { text: 'Mengomunikasikan kondisi tersebut secara baik-baik bersama pengurus RT agar dicari solusi bersama tanpa mempermalukan tetangga', score: 5 },
      { text: 'Mendatangi tetangga secara sopan untuk membicarakan dampak bau sampah terhadap kenyamanan bersama', score: 4 },
      { text: 'Menghubungi petugas kebersihan untuk menanyakan mekanisme penyelesaian tunggakan secara bertahap', score: 3 },
      { text: 'Membiarkannya saja agar tidak terjadi pertengkaran antar tetangga', score: 2 },
      { text: 'Menyindir tetangga tersebut di grup pesan warga agar segera sadar', score: 1 }
    ],
    explanation: 'Penyelesaian masalah sosial bertetangga melalui musyawarah bersama pengurus lingkungan menjaga keharmonisan dan menyelesaikan akar masalah.'
  },
  {
    id: 'tkp-sb-10',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam rapat penyusunan acara Hari Kemerdekaan di kantor, sebagian pegawai menginginkan pertunjukan budaya tradisional, sedangkan pegawai muda menginginkan kompetisi gim digital. Sebagai panitia, Anda akan...',
    options: [
      { text: 'Mengakomodasi kedua gagasan secara seimbang dalam rangkaian acara agar lintas generasi dan budaya merasa terwakili', score: 5 },
      { text: 'Mengadakan pemungutan suara terbuka dengan tetap menjaga suasana musyawarah yang saling menghargai', score: 4 },
      { text: 'Memilih pertunjukan budaya tradisional karena lebih sesuai dengan tema kemerdekaan', score: 3 },
      { text: 'Mengikuti keinginan kelompok terbanyak tanpa membahas usulan kelompok lainnya', score: 2 },
      { text: 'Membatalkan kedua usulan dan hanya mengadakan upacara formal singkat', score: 1 }
    ],
    explanation: 'Sikap inklusif yang merangkul keragaman minat lintas generasi memperkuat persatuan sosial di lingkungan kerja.'
  },
  {
    id: 'tkp-sb-11',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Saat makan di warung bersama rekan kerja, seorang anak jalanan datang meminta makanan karena kelaparan. Sikap yang paling mencerminkan kepedulian sosial Anda adalah...',
    options: [
      { text: 'Membelikannya seporsi makanan yang layak dan menyapanya dengan santun', score: 5 },
      { text: 'Memberikan sebagian makanan baru yang masih bersih atau uang secukupnya dengan ramah', score: 4 },
      { text: 'Menanyakan keberadaan orang tuanya dan memberi nasihat agar berhati-hati di jalan', score: 3 },
      { text: 'Memberinya sedikit uang receh sambil memintanya segera pergi agar tidak mengganggu', score: 2 },
      { text: 'Mengabaikannya karena merasa itu bukan tanggung jawab pribadi Anda', score: 1 }
    ],
    explanation: 'Memanusiakan sesama dengan memberikan bantuan yang bermartabat (membelikan makanan layak) menunjukkan empati sosial tinggi.'
  },

  // ===================== 3. PROFESIONALISME (11 Soal) =====================
  {
    id: 'tkp-pro-01',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda sudah merencanakan liburan akhir tahun bersama keluarga jauh hari sebelumnya. Tiba-tiba pada malam sebelum keberangkatan, kantor menghadapi audit mendadak dan atasan meminta bantuan data laporan yang hanya Anda kuasai detailnya. Sikap Anda adalah...',
    options: [
      { text: 'Menuntaskan penyusunan dan pengiriman data laporan penting tersebut sebelum berangkat berlibur dan memastikan tim dapat mengaksesnya', score: 5 },
      { text: 'Tetap berangkat sesuai rencana namun meluangkan waktu penuh di perjalanan/penginapan untuk mengirim data melalui surat elektronik', score: 4 },
      { text: 'Menjelaskan kepada keluarga untuk menunda keberangkatan beberapa jam hingga laporan selesai dikerjakan di kantor', score: 3 },
      { text: 'Menyerahkan mentahan data kepada rekan kerja agar ia menyusunnya sendiri selama Anda berlibur', score: 2 },
      { text: 'Mematikan ponsel saat berlibur karena waktu cuti adalah hak mutlak pegawai', score: 1 }
    ],
    explanation: 'Profesionalisme menuntut tanggung jawab menuntaskan kewajiban kerja krusial secara terukur tanpa harus merusak komitmen jika dapat diselesaikan sebelum berangkat.'
  },
  {
    id: 'tkp-pro-02',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat Anda baru bekerja dan sedang fokus menyelesaikan laporan harian yang harus diserahkan sore ini, beberapa rekan kerja mengajak Anda keluar ngopi selama satu jam karena melihat pekerjaan terlihat santai. Sikap Anda adalah...',
    options: [
      { text: 'Menolak ajakan secara halus dan menjelaskan bahwa Anda ingin menuntaskan laporan tepat waktu terlebih dahulu', score: 5 },
      { text: 'Berjanji akan menyusul saat jam istirahat atau setelah seluruh laporan selesai dikirim', score: 4 },
      { text: 'Mengajak mereka sekadar minum kopi di pantri kantor selama 10 menit sambil tetap memantau pekerjaan', score: 3 },
      { text: 'Ikut sebentar demi menjaga kekompakan lalu mengerjakan laporan dengan lembur di malam hari', score: 2 },
      { text: 'Langsung ikut keluar ngopi karena laporan bisa dikerjakan besok pagi', score: 1 }
    ],
    explanation: 'Disiplin kerja dan fokus menyelesaikan tanggung jawab sesuai jadwal menunjukkan integritas profesional yang tinggi.'
  },
  {
    id: 'tkp-pro-03',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda ditugaskan menggantikan pekerjaan seorang rekan yang mendadak dirawat di rumah sakit, padahal tugas Anda sendiri memiliki tenggat waktu yang cukup ketat. Tindakan Anda adalah...',
    options: [
      { text: 'Mengatur ulang skala prioritas waktu kerja dan berusaha maksimal menyelesaikan kedua tanggung jawab secara tuntas sesuai tenggat', score: 5 },
      { text: 'Mengerjakan tugas utama terlebih dahulu hingga tuntas lalu segera menyelesaikan tugas rekan tersebut', score: 4 },
      { text: 'Berdiskusi dengan atasan mengenai pembagian beban agar kedua pekerjaan tetap terjaga kualitasnya', score: 3 },
      { text: 'Mengerjakan tugas rekan seadanya saja karena hal tersebut bukan tanggung jawab asli Anda', score: 2 },
      { text: 'Menolak penugasan pengganti secara tegas agar tidak membebani target pribadi', score: 1 }
    ],
    explanation: 'Profesionalitas terlihat dari kemampuan mengelola prioritas dan kesediaan memikul tanggung jawab organisasi di situasi darurat.'
  },
  {
    id: 'tkp-pro-04',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda menyadari adanya kekeliruan perhitungan pada laporan keuangan yang terlanjur Anda kirimkan kepada atasan satu jam lalu. Sikap Anda yang paling profesional adalah...',
    options: [
      { text: 'Segera mengakui kekeliruan tersebut kepada atasan, memohon maaf, dan mengirimkan laporan revisi yang telah diperbaiki secepatnya', score: 5 },
      { text: 'Langsung memperbaiki kesalahan data tersebut dan mengirim ulang berkas revisi disertai catatan perbaikan', score: 4 },
      { text: 'Berkonsultasi dengan rekan senior untuk memastikan letak kesalahan sebelum melapor kepada atasan', score: 3 },
      { text: 'Menunggu apakah atasan menyadari kesalahan tersebut sebelum melakukan perbaikan', score: 2 },
      { text: 'Mencari alasan bahwa kesalahan terjadi akibat data dari divisi lain kurang lengkap', score: 1 }
    ],
    explanation: 'Akuntabilitas berarti berani mengakui kesalahan sendiri secara cepat dan bertanggung jawab memperbaikinya.'
  },
  {
    id: 'tkp-pro-05',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Dalam situasi rapat tim, usulan program yang sudah Anda siapkan dengan matang ditolak oleh pimpinan karena dianggap belum sesuai anggaran tahun berjalan. Reaksi Anda adalah...',
    options: [
      { text: 'Menerima keputusan dengan lapang dada, mencatat masukan pimpinan, dan menyempurnakan kembali usulan agar lebih efisien', score: 5 },
      { text: 'Menanyakan aspek mana yang perlu disesuaikan agar usulan dapat dipertimbangkan pada periode berikutnya', score: 4 },
      { text: 'Tetap menghormati keputusan pimpinan dan mendukung usulan rekan lain yang disetujui', score: 3 },
      { text: 'Merasa kecewa dan memilih tidak lagi mengajukan gagasan baru dalam rapat berikutnya', score: 2 },
      { text: 'Berdebat keras mempertahankan usulan karena yakin pimpinan kurang memahami kondisi lapangan', score: 1 }
    ],
    explanation: 'Kedewasaan profesional ditunjukkan dengan keterbukaan terhadap kritik dan semangat perbaikan berkelanjutan.'
  },
  {
    id: 'tkp-pro-06',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Hampir sebagian besar rekan di ruangan Anda memiliki kebiasaan pulang 15 menit lebih awal dari jam kerja resmi apabila atasan sedang dinas luar. Sikap Anda adalah...',
    options: [
      { text: 'Tetap bekerja dan pulang sesuai ketentuan jam kerja resmi serta menjaga kualitas penyelesaian tugas harian', score: 5 },
      { text: 'Mengajak rekan terdekat untuk tetap tertib jam kerja sambil memberi teladan disiplin', score: 4 },
      { text: 'Tetap bertahan hingga jam pulang resmi tanpa ikut terpengaruh kebiasaan rekan lain', score: 3 },
      { text: 'Segera membereskan meja dan ikut bersiap pulang lebih awal jika semua tugas sudah selesai', score: 2 },
      { text: 'Ikut pulang 15 menit lebih awal setiap hari agar tidak dianggap sok rajin oleh rekan kerja', score: 1 }
    ],
    explanation: 'Kepatuhan terhadap aturan disiplin jam kerja meski tanpa pengawasan atasan merupakan cerminan integritas dan profesionalisme ASN.'
  },
  {
    id: 'tkp-pro-07',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda mengalami kegagalan dalam uji kompetensi sertifikasi profesi yang penting bagi peningkatan kinerja unit kerja Anda. Sikap Anda selanjutnya adalah...',
    options: [
      { text: 'Mengevaluasi bagian materi yang masih lemah, menyusun jadwal belajar terstruktur, dan mempersiapkan diri mengikuti ujian ulang hingga lulus', score: 5 },
      { text: 'Tetap tenang menerima hasil dan meminta bimbingan rekan yang sudah lulus sertifikasi', score: 4 },
      { text: 'Menjadikan pengalaman tersebut pelajaran berharga untuk tetap semangat bekerja seperti biasa', score: 3 },
      { text: 'Merasa kurang percaya diri sehingga menunda pendaftaran ujian ulang hingga tahun depan', score: 2 },
      { text: 'Menganggap soal ujian tidak adil dan menyalahkan panitia penyelenggara', score: 1 }
    ],
    explanation: 'Ketangguhan mental dan kemauan belajar dari kegagalan adalah ciri pribadi profesional yang berorientasi prestasi.'
  },
  {
    id: 'tkp-pro-08',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Atasan mempercayakan Anda menyimpan dokumen evaluasi kinerja rahasia seluruh pegawai, termasuk nama kandidat promosi yang salah satunya adalah Anda sendiri, dengan pesan agar berkas tidak dibuka sebelum rapat resmi. Tindakan Anda adalah...',
    options: [
      { text: 'Menjaga amanah dengan menyimpan dokumen di tempat terkunci dan sama sekali tidak membukanya hingga rapat resmi berlangsung', score: 5 },
      { text: 'Menyimpan berkas secara aman dan langsung menyerahkannya kembali kepada atasan begitu ia tiba di kantor', score: 4 },
      { text: 'Menjaga kerahasiaan dokumen tanpa membicarakannya dengan rekan kerja mana pun', score: 3 },
      { text: 'Mengintip bagian hasil penilaian diri sendiri saja tanpa memberitahu orang lain', score: 2 },
      { text: 'Membuka seluruh berkas bersama rekan akrab untuk membahas siapa saja yang dipromosikan', score: 1 }
    ],
    explanation: 'Menjaga kerahasiaan informasi organisasi dan menahan rasa ingin tahu pribadi merupakan standar etika profesional.'
  },
  {
    id: 'tkp-pro-09',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Ketika mendapat tugas baru yang tingkat kesulitannya di atas pengalaman Anda sebelumnya, sikap yang Anda ambil adalah...',
    options: [
      { text: 'Menganggap tugas tersebut sebagai tantangan untuk berkembang, mempelajari referensinya, dan berdiskusi bila ada hal teknis yang belum dipahami', score: 5 },
      { text: 'Menerima tugas dengan penuh tanggung jawab dan berusaha mengerjakannya sesuai arahan atasan', score: 4 },
      { text: 'Meminta pendampingan rekan senior sejak awal agar tidak melakukan kesalahan fatal', score: 3 },
      { text: 'Mengerjakan bagian yang mudah terlebih dahulu lalu menunda bagian sulit hingga ada bantuan', score: 2 },
      { text: 'Meminta atasan memindahkan tugas tersebut kepada pegawai lain yang lebih berpengalaman', score: 1 }
    ],
    explanation: 'Pegawai profesional menyambut tantangan dengan kemauan belajar tinggi dan tanggung jawab penuh.'
  },
  {
    id: 'tkp-pro-10',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Perusahaan/instansi mengalami efisiensi anggaran sehingga proyek kegiatan tahunan yang Anda pimpin hanya memperoleh 60% dana dari rencana awal. Langkah manajerial Anda adalah...',
    options: [
      { text: 'Menyusun ulang prioritas program dengan memfokuskan anggaran pada sasaran utama agar tujuan tetap tercapai efektif', score: 5 },
      { text: 'Mengajak tim berdiskusi mencari metode pelaksanaan yang lebih hemat biaya namun tetap berkualitas', score: 4 },
      { text: 'Melaporkan penyesuaian target kegiatan kepada pimpinan sesuai besaran anggaran yang tersedia', score: 3 },
      { text: 'Mengurangi sebagian besar kegiatan inti tanpa menyusun ulang perencanaan', score: 2 },
      { text: 'Menunda seluruh pelaksanaan proyek hingga tahun anggaran berikutnya', score: 1 }
    ],
    explanation: 'Kreativitas manajerial dan pengelolaan sumber daya secara efektif di tengah keterbatasan adalah inti profesionalisme.'
  },
  {
    id: 'tkp-pro-11',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat sedang mengerjakan tugas dengan tenggat 1 jam lagi di ruang kerja, rekan dari divisi sebelah meminta bantuan Anda mencarikan arsip lama di gudang. Sikap Anda yang paling tepat adalah...',
    options: [
      { text: 'Menjelaskan dengan sopan tenggat mendesak yang sedang Anda kejar dan berjanji membantu segera setelah tugas selesai, atau mengarahkan ke indeks arsip yang tersedia', score: 5 },
      { text: 'Membantu menunjukkan lokasi rak arsip secara singkat agar tidak mengganggu penyelesaian tugas utama Anda', score: 4 },
      { text: 'Menyarankannya menghubungi petugas kearsipan resmi yang sedang bertugas hari itu', score: 3 },
      { text: 'Menghentikan pekerjaan Anda sepenuhnya untuk membantunya mencari di gudang hingga ketemu', score: 2 },
      { text: 'Menolaknya dengan ketus karena tugas divisi lain bukan urusan Anda', score: 1 }
    ],
    explanation: 'Mampu bekerja mandiri dan tuntas sesuai prioritas tenggat sambil tetap menjaga komunikasi santun dan solutif.'
  },

  // ===================== 4. JEJARING KERJA (11 Soal) =====================
  {
    id: 'tkp-jk-01',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda ditunjuk sebagai ketua tim lintas unit kerja untuk menyelesaikan proyek strategis dalam waktu dua minggu. Pada awal pembentukan tim, langkah paling efektif yang Anda lakukan adalah...',
    options: [
      { text: 'Menggelar rapat penyamaan visi, memetakan keahlian tiap anggota, serta membagi peran dan target kerja secara jelas dan terbuka', score: 5 },
      { text: 'Mengumpulkan seluruh anggota untuk saling berkenalan dan mendengarkan masukan mengenai rencana kerja', score: 4 },
      { text: 'Membagi tugas secara merata berdasarkan daftar hadir anggota yang hadir pertama kali', score: 3 },
      { text: 'Mengerjakan bagian konsep utama sendiri terlebih dahulu lalu membagikan sisanya kepada anggota', score: 2 },
      { text: 'Menyerahkan seluruh pembagian tugas kepada anggota yang paling senior saja', score: 1 }
    ],
    explanation: 'Kepemimpinan jejaring kerja yang efektif memaksimalkan potensi setiap anggota secara adil dan kolaboratif.'
  },
  {
    id: 'tkp-jk-02',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Salah satu mitra kerja dalam tim proyek tampak kehilangan semangat dan kinerjanya melambat di tengah proses pengerjaan. Sebagai sesama anggota tim, tindakan Anda adalah...',
    options: [
      { text: 'Mengajak berdialog secara hangat untuk mengetahui kendala yang dihadapi, memberi motivasi, serta menawarkan dukungan agar target tim tercapai bersama', score: 5 },
      { text: 'Mengingatkannya secara baik-baik tentang tenggat waktu bersama dan menanyakan bagian mana yang bisa dibantu', score: 4 },
      { text: 'Melaporkan situasi tersebut kepada ketua tim agar dilakukan penyesuaian beban kerja', score: 3 },
      { text: 'Mengambil alih seluruh pekerjaannya secara diam-diam tanpa menegurnya', score: 2 },
      { text: 'Membiarkannya saja karena masing-masing pegawai dinilai berdasarkan kinerja individunya', score: 1 }
    ],
    explanation: 'Kolaborasi bukan sekadar membagi tugas, melainkan saling mendukung dan memotivasi rekan agar tujuan tim tercapai.'
  },
  {
    id: 'tkp-jk-03',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Dalam sebuah forum koordinasi antarinstansi, Anda memiliki gagasan solusi yang berbeda tajam dengan perwakilan instansi mitra. Bagaimana cara Anda menyampaikan pendapat?',
    options: [
      { text: 'Menyampaikan gagasan secara lugas, berbasis data, santun, serta membuka ruang diskusi untuk mencari titik temu terbaik bagi pelayanan publik', score: 5 },
      { text: 'Mendengarkan argumen mitra hingga tuntas terlebih dahulu lalu memaparkan alternatif solusi dari sudut pandang instansi Anda', score: 4 },
      { text: 'Menyampaikan usulan secara tertulis kepada moderator rapat agar dibahas bersama', score: 3 },
      { text: 'Mempertahankan pendapat Anda dengan suara keras agar mitra memahami urgensi masalahnya', score: 2 },
      { text: 'Memilih diam sepanjang rapat karena khawatir menimbulkan ketegangan antarinstansi', score: 1 }
    ],
    explanation: 'Komunikasi asertif yang santun dan berbasis data menjaga kemitraan jangka panjang antarinstansi.'
  },
  {
    id: 'tkp-jk-04',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda dimutasi ke kantor baru di mana sebagian besar pegawainya sudah lama bekerja bersama dan tampak kurang terbuka terhadap pegawai baru. Sikap Anda untuk membangun jejaring kerja adalah...',
    options: [
      { text: 'Proaktif memperkenalkan diri, bersikap ramah, cepat memahami budaya kerja tim, serta ringan tangan membantu bila dibutuhkan', score: 5 },
      { text: 'Menunjukkan kinerja kerja yang rapi sambil menyapa rekan-rekan baru di sela jam istirahat', score: 4 },
      { text: 'Bertanya kepada atasan langsung mengenai alur koordinasi dengan rekan-rekan di unit baru', score: 3 },
      { text: 'Menunggu hingga rekan-rekan kerja lama mengajak Anda berbicara terlebih dahulu', score: 2 },
      { text: 'Hanya fokus bekerja sendiri di meja kerja dan menghindari interaksi di luar tugas wajib', score: 1 }
    ],
    explanation: 'Inisiatif membuka komunikasi dan sikap kolaboratif mempercepat terbangunnya kepercayaan dalam lingkungan kerja baru.'
  },
  {
    id: 'tkp-jk-05',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Saat melakukan kerja sama lintas divisi, terjadi miskomunikasi yang membuat hasil pekerjaan terlambat satu hari dari jadwal yang disepakati. Tindakan tim yang paling konstruktif adalah...',
    options: [
      { text: 'Mengadakan rapat evaluasi bersama untuk mengidentifikasi celah komunikasi, memperbaikinya bersama, dan menyepakati langkah percepatan penyelesaian', score: 5 },
      { text: 'Berkoordinasi langsung dengan perwakilan divisi terkait untuk segera menuntaskan sisa pekerjaan', score: 4 },
      { text: 'Melaporkan kendala keterlambatan kepada pimpinan sambil menyiapkan jadwal revisi', score: 3 },
      { text: 'Meminta divisi lain bertanggung jawab penuh karena kesalahan awal berasal dari pihak mereka', score: 2 },
      { text: 'Mengurangi komunikasi dengan divisi tersebut pada proyek-proyek selanjutnya', score: 1 }
    ],
    explanation: 'Jejaring kerja sehat berfokus pada pemecahan masalah dan perbaikan alur koordinasi, bukan saling menyalahkan.'
  },
  {
    id: 'tkp-jk-06',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Telepon di meja rekan kerja Anda terus berdering sementara ia sedang keluar ruangan mengikuti rapat singkat. Apa yang sebaiknya Anda lakukan?',
    options: [
      { text: 'Mengangkat telepon dengan sopan, menyebutkan bahwa rekan Anda sedang rapat, serta mencatat identitas dan pesan penelepon secara lengkap untuk disampaikan', score: 5 },
      { text: 'Mengangkat telepon dan meminta penelepon menghubungi kembali 30 menit lagi', score: 4 },
      { text: 'Mengirimkan pesan singkat kepada rekan Anda bahwa ada telepon masuk di mejanya', score: 3 },
      { text: 'Meminta pegawai magang atau rekan di meja lain yang lebih dekat untuk mengangkatnya', score: 2 },
      { text: 'Membiarkan telepon berdering hingga mati sendiri karena bukan tanggung jawab Anda', score: 1 }
    ],
    explanation: 'Kepedulian terhadap kelancaran tugas rekan satu tim membantu menjaga kualitas layanan dan komunikasi organisasi.'
  },
  {
    id: 'tkp-jk-07',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Rekan kerja satu tim Anda mengalami cedera ringan di tangannya sehingga kesulitan mengetik laporan harian yang saling terhubung dengan laporan Anda dan harus dikumpulkan hari ini juga. Sikap Anda adalah...',
    options: [
      { text: 'Membantunya menyelesaikan pengetikan dan sinkronisasi laporan secara bersama-sama agar seluruh target tim tuntas tepat waktu', score: 5 },
      { text: 'Menyelesaikan bagian laporan Anda dengan cepat lalu segera membantu mengetikkan laporan rekan tersebut', score: 4 },
      { text: 'Menghubungi koordinator tim untuk membantu membagi pengerjaan laporan rekan yang cedera', score: 3 },
      { text: 'Memberikan semangat kepadanya agar tetap berusaha mengetik perlahan dengan satu tangan', score: 2 },
      { text: 'Menyerahkan laporan bagian Anda sendiri dan melaporkan bahwa rekan Anda belum selesai', score: 1 }
    ],
    explanation: 'Sinergi dalam tim yang saling terhubung menuntut empati dan kolaborasi nyata agar hasil akhir organisasi terselamatkan.'
  },
  {
    id: 'tkp-jk-08',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Seorang staf baru di tim Anda tampak canggung dan sering keliru menjalankan prosedur kerja sehingga memperlambat alur tim. Sebagai rekan kerja yang lebih berpengalaman, sikap Anda adalah...',
    options: [
      { text: 'Membimbingnya dengan sabar, membagikan panduan praktis alur kerja, dan membuka ruang bertanya kapan saja', score: 5 },
      { text: 'Memberikan contoh hasil kerja yang benar agar ia dapat mempelajarinya secara mandiri', score: 4 },
      { text: 'Mengingatkannya setiap kali melakukan kesalahan agar segera diperbaiki', score: 3 },
      { text: 'Mengusulkan kepada atasan agar staf baru tersebut dipindahkan ke bagian yang lebih ringan', score: 2 },
      { text: 'Membiarkannya belajar dari kesalahan sendiri agar lebih cepat mandiri', score: 1 }
    ],
    explanation: 'Mentoring antarrekan mempercepat transfer pengetahuan dan memperkuat kapasitas kolektif tim.'
  },
  {
    id: 'tkp-jk-09',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Unit kerja Anda meraih penghargaan kinerja terbaik tahun ini. Saat diminta menjelaskan kunci keberhasilan tim dalam forum instansi, pernyataan yang paling mencerminkan semangat jejaring kerja adalah...',
    options: [
      { text: 'Keberhasilan diraih berkat soliditas seluruh anggota yang saling mendukung, terbuka berkomunikasi, dan patuh pada tujuan bersama', score: 5 },
      { text: 'Tim bekerja disiplin sesuai target harian dan arahan pimpinan secara konsisten', score: 4 },
      { text: 'Kinerja unggul dicapai karena setiap anggota memiliki kecerdasan dan keahlian tinggi', score: 3 },
      { text: 'Prestasi tersebut merupakan hasil kerja keras saya dalam mengarahkan tim setiap hari', score: 2 },
      { text: 'Tim beruntung mendapatkan beban kerja yang lebih ringan dibanding unit lain', score: 1 }
    ],
    explanation: 'Mengakui kontribusi kolektif seluruh anggota menumbuhkan rasa memiliki dan menjaga keharmonisan jejaring kerja.'
  },
  {
    id: 'tkp-jk-10',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda mengetahui ada dua rekan satu tim yang sedang terlibat konflik pribadi sehingga enggan berkoordinasi dalam pekerjaan. Sebagai anggota tim, sikap Anda adalah...',
    options: [
      { text: 'Berinisiatif menjadi penengah yang netral agar keduanya memisahkan urusan pribadi dari profesionalitas kerja tim', score: 5 },
      { text: 'Menjadi penghubung komunikasi kerja sementara sambil mendorong keduanya berdamai', score: 4 },
      { text: 'Mengajak salah satu pihak berdiskusi agar bersedia lebih dulu menurunkan ego demi tim', score: 3 },
      { text: 'Tidak ikut campur sama sekali karena masalah pribadi adalah urusan masing-masing', score: 2 },
      { text: 'Memihak rekan yang lebih dekat dengan Anda dan menjauhi rekan satunya', score: 1 }
    ],
    explanation: 'Menjaga netralitas dan memfasilitasi rekonsiliasi profesional mencegah terganggunya kinerja tim.'
  },
  {
    id: 'tkp-jk-11',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Ketika koordinator tim Anda tampak kewalahan mengatur jadwal pembagian tugas hingga mendekati tenggat, tindakan anggota tim yang paling tepat adalah...',
    options: [
      { text: 'Menyemangati dan menawarkan bantuan penyusunan daftar prioritas tugas agar seluruh tim dapat menuntaskannya tepat waktu', score: 5 },
      { text: 'Proaktif menanyakan bagian tugas apa lagi yang bisa segera dikerjakan tanpa menunggu perintah', score: 4 },
      { text: 'Mengajak rekan lain tetap menyelesaikan tugas masing-masing sesuai arahan awal koordinator', score: 3 },
      { text: 'Mengadakan rapat diam-diam tanpa koordinator untuk mengambil alih kendali tim', score: 2 },
      { text: 'Meminta atasan segera mengganti koordinator karena dianggap tidak kompeten', score: 1 }
    ],
    explanation: 'Teamwork sejati adalah saling menopang kelemahan di dalam tim secara elegan agar tujuan bersama tercapai.'
  },

  // ===================== 5. ADAPTASI TIK (11 Soal) =====================
  {
    id: 'tkp-tik-01',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Instansi tempat Anda bekerja mulai beralih dari sistem persuratan manual ke aplikasi tata naskah dinas elektronik (e-office), namun sebagian pegawai senior kesulitan menggunakannya. Sikap Anda adalah...',
    options: [
      { text: 'Mempelajari aplikasi tersebut hingga mahir lalu berinisiatif mendampingi dan mengajari pegawai senior secara sabar', score: 5 },
      { text: 'Mengikuti pelatihan resmi dengan tekun dan segera menerapkannya pada pekerjaan harian Anda', score: 4 },
      { text: 'Mengusulkan kepada bagian IT agar dibuatkan buku panduan bergambar bagi seluruh pegawai', score: 3 },
      { text: 'Tetap menggunakan sistem baru untuk berkas pribadi sambil membiarkan pegawai senior memakai cara lama', score: 2 },
      { text: 'Meminta agar sistem manual tetap dipertahankan karena proses digital terasa lebih rumit', score: 1 }
    ],
    explanation: 'Adaptasi TIK menuntut kesiapan belajar teknologi baru sekaligus membantu ekosistem kerja bertransformasi bersama.'
  },
  {
    id: 'tkp-tik-02',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Salah seorang rekan mengajak Anda menyimpan dan membagikan dokumen data kependudukan warga melalui layanan penyimpanan awan pribadi gratisan agar lebih mudah diakses dari rumah. Sikap Anda adalah...',
    options: [
      { text: 'Menolak karena berisiko kebocoran data sensitif dan mengusulkan pemanfaatan server internal atau sistem resmi terenkripsi milik instansi', score: 5 },
      { text: 'Menyarankan rekan berkonsultasi terlebih dahulu dengan tim keamanan IT sebelum mengunggah dokumen kerja apa pun', score: 4 },
      { text: 'Hanya mengizinkan penyimpanan dokumen pengumuman umum yang tidak mengandung data pribadi warga', score: 3 },
      { text: 'Mengikuti ajakan rekan dengan syarat tautan penyimpanan hanya dibagikan ke sesama tim', score: 2 },
      { text: 'Langsung mengunggah seluruh dokumen kerja ke akun pribadi demi kepraktisan akses', score: 1 }
    ],
    explanation: 'Adaptasi TIK wajib dibarengi kesadaran keamanan siber dan perlindungan data pribadi warga sesuai regulasi.'
  },
  {
    id: 'tkp-tik-03',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Di tengah proses pengiriman laporan mendadak melalui komputer kantor, perangkat komputer tiba-tiba mati total akibat gangguan listrik sementara sebagian laporan belum terkirim. Tindakan cepat Anda adalah...',
    options: [
      { text: 'Segera memanfaatkan perangkat cadangan (laptop/ponsel kerja yang aman) untuk menyelesaikan pengiriman laporan, sambil melapor ke tim teknis komputer', score: 5 },
      { text: 'Meminjam komputer rekan kerja di sebelah yang sedang tidak terpakai untuk menuntaskan pengiriman laporan', score: 4 },
      { text: 'Menghubungi teknisi IT segera agar komputer diperbaiki dan menginformasikan potensi keterlambatan ke atasan', score: 3 },
      { text: 'Mencetak dokumen secara fisik terlebih dahulu untuk diantarkan langsung ke ruangan divisi terkait', score: 2 },
      { text: 'Menunggu hingga komputer menyala kembali meski melewati batas waktu pengiriman', score: 1 }
    ],
    explanation: 'Kelincahan memanfaatkan alternatif teknologi saat terjadi kendala teknis menjaga produktivitas tanpa menunda tenggat.'
  },
  {
    id: 'tkp-tik-04',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat mengetik laporan penting, Anda menerima pesan surel berisi tautan "Pembaruan Akun Kepegawaian Mendesak" dari alamat pengirim yang mencurigakan. Tindakan Anda yang paling tepat adalah...',
    options: [
      { text: 'Tidak mengeklik tautan tersebut, memverifikasi keasliannya ke tim IT/kepegawaian resmi, dan melaporkan indikasi phishing agar pegawai lain waspada', score: 5 },
      { text: 'Mengabaikan dan langsung menghapus surel tersebut karena merasa tidak pernah mengajukan pembaruan akun', score: 4 },
      { text: 'Bertanya kepada rekan kerja satu ruangan apakah mereka juga menerima pesan serupa', score: 3 },
      { text: 'Membuka tautannya saja tanpa memasukkan kata sandi untuk melihat isi halamannya', score: 2 },
      { text: 'Segera mengisi NIP dan kata sandi akun kantor di tautan tersebut agar tidak diblokir', score: 1 }
    ],
    explanation: 'Kewaspadaan terhadap rekayasa sosial (phishing) dan pelaporan ke tim keamanan siber melindungi sistem instansi.'
  },
  {
    id: 'tkp-tik-05',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Sebagai upaya pengurangan penggunaan kertas (paperless) sesuai arahan pimpinan, langkah inovasi teknologi yang paling efektif Anda terapkan di unit kerja adalah...',
    options: [
      { text: 'Memaksimalkan penggunaan formulir digital, tanda tangan elektronik resmi, dan arsip kolaboratif berbasis jaringan kantor', score: 5 },
      { text: 'Mengirimkan seluruh dokumen undangan dan notulen rapat melalui surel resmi instansi', score: 4 },
      { text: 'Mengajak rekan kerja mencetak dokumen hanya apabila benar-benar diwajibkan secara hukum', score: 3 },
      { text: 'Mengurangi ukuran huruf saat mencetak agar pemakaian kertas menjadi lebih hemat', score: 2 },
      { text: 'Tetap mencetak seluruh dokumen karena khawatir berkas digital mudah hilang', score: 1 }
    ],
    explanation: 'Transformasi paperless berbasis digitalisasi menyeluruh meningkatkan efisiensi, akuntabilitas, dan keberlanjutan lingkungan.'
  },
  {
    id: 'tkp-tik-06',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Atasan meminta Anda mempelajari perangkat lunak analisis data terbaru yang belum pernah digunakan di kantor dalam waktu singkat untuk kebutuhan penyajian laporan triwulan. Sikap Anda adalah...',
    options: [
      { text: 'Antusias mempelajari modul resminya secara mandiri melalui tutorial terpercaya dan langsung mempraktikkannya pada sampel data', score: 5 },
      { text: 'Mencari pelatihan daring singkat atau berdiskusi dengan kenalan yang menguasai perangkat lunak tersebut', score: 4 },
      { text: 'Mempelajari fitur-fitur dasarnya terlebih dahulu agar laporan dapat tersaji tepat waktu', score: 3 },
      { text: 'Menggunakan perangkat lunak lama terlebih dahulu sambil menunggu kantor mengadakan bimbingan teknis resmi', score: 2 },
      { text: 'Menyatakan ketidakmampuan karena perangkat lunak tersebut tidak dipelajari saat kuliah dahulu', score: 1 }
    ],
    explanation: 'Kemampuan belajar mandiri (self-directed learning) terhadap teknologi baru mencerminkan ASN yang adaptif.'
  },
  {
    id: 'tkp-tik-07',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Anda melihat banyak pegawai di kantor masih menggunakan kata sandi yang sama dan mudah ditebak untuk berbagai akun aplikasi layanan publik. Sikap Anda adalah...',
    options: [
      { text: 'Mengingatkan pentingnya kata sandi unik serta autentikasi dua faktor dan mengusulkan sosialisasi singkat keamanan akun kepada tim IT', score: 5 },
      { text: 'Mengubah kata sandi akun kerja Anda sendiri menjadi kombinasi kuat dan mengajak rekan terdekat melakukan hal yang sama', score: 4 },
      { text: 'Melaporkan kebiasaan berisiko tersebut dalam rapat internal bidang teknologi informasi', score: 3 },
      { text: 'Hanya menjaga keamanan akun pribadi Anda tanpa mencampuri kebiasaan rekan lainnya', score: 2 },
      { text: 'Ikut memakai kata sandi sederhana agar mudah diingat saat bergantian tugas', score: 1 }
    ],
    explanation: 'Keamanan sistem informasi instansi merupakan tanggung jawab kolektif seluruh pengguna aplikasi layanan.'
  },
  {
    id: 'tkp-tik-08',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat mengikuti rapat koordinasi daring (video conference) dengan peserta dari berbagai daerah, koneksi internet di ruangan Anda tiba-tiba tidak stabil sehingga suara terputus-putus. Tindakan Anda adalah...',
    options: [
      { text: 'Mematikan kamera sementara untuk menghemat bandwidth, beralih ke jaringan cadangan jika ada, serta menyampaikan poin penting melalui kolom obrolan resmi', score: 5 },
      { text: 'Segera berpindah ke ruangan dengan sinyal lebih stabil sambil menginformasikan kendala di kolom pesan rapat', score: 4 },
      { text: 'Meminta izin moderator untuk menyampaikan tanggapan secara tertulis hingga sinyal membaik', score: 3 },
      { text: 'Keluar dari rapat daring dan menunggu kiriman notulen setelah acara berakhir', score: 2 },
      { text: 'Tetap berbicara terus meski tahu peserta lain tidak dapat mendengar suara Anda dengan jelas', score: 1 }
    ],
    explanation: 'Penguasaan etika dan solusi teknis rapat daring menjaga efektivitas komunikasi jarak jauh.'
  },
  {
    id: 'tkp-tik-09',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Perusahaan/instansi mengalami pembaruan sistem absensi dan pelaporan kinerja berbasis aplikasi ponsel pintar, namun ada pegawai yang mengeluhkan ponselnya memiliki memori terbatas. Sebagai bagian dari tim pengelola, usulan Anda adalah...',
    options: [
      { text: 'Mengusulkan penyediaan versi web ringan atau terminal komputer absensi di kantor sebagai alternatif yang tetap terintegrasi dalam satu sistem', score: 5 },
      { text: 'Membantu pegawai tersebut membersihkan ruang penyimpanan aplikasi yang tidak perlu atau memandu akses lewat peramban', score: 4 },
      { text: 'Mencatat keluhan tersebut untuk disampaikan kepada pengembang aplikasi agar ukuran aplikasi diperkecil', score: 3 },
      { text: 'Meminta pegawai tersebut membeli ponsel baru dengan spesifikasi lebih tinggi', score: 2 },
      { text: 'Membolehkan pegawai tersebut tidak melakukan absensi daring tanpa pencatatan alternatif', score: 1 }
    ],
    explanation: 'Transformasi digital yang baik selalu memperhatikan aksesibilitas pengguna tanpa mengorbankan integritas sistem.'
  },
  {
    id: 'tkp-tik-10',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Perkembangan kecerdasan buatan (AI) mulai banyak digunakan untuk membantu penyusunan draf tulisan. Bagaimana sikap bijak seorang ASN dalam memanfaatkannya untuk tugas kantor?',
    options: [
      { text: 'Memanfaatkannya sebagai alat bantu efisiensi dengan tetap memeriksa akurasi fakta, tidak memasukkan data rahasia instansi, dan bertanggung jawab penuh atas hasil akhir', score: 5 },
      { text: 'Menggunakannya sebatas mencari referensi kerangka tulisan lalu menyusun naskah akhir secara manual', score: 4 },
      { text: 'Menunggu pedoman resmi pimpinan mengenai batasan penggunaan teknologi AI di lingkungan instansi', score: 3 },
      { text: 'Menyalin langsung hasil generasi AI ke dalam naskah dinas tanpa verifikasi ulang agar cepat selesai', score: 2 },
      { text: 'Menolak sama sekali penggunaan teknologi baru dalam pekerjaan administrasi modern', score: 1 }
    ],
    explanation: 'Adaptif terhadap teknologi mutakhir berarti memanfaatkannya secara etis, aman terhadap kerahasiaan data, dan tetap akuntabel.'
  },
  {
    id: 'tkp-tik-11',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'File presentasi penting untuk rapat pimpinan besok pagi tiba-tiba rusak (corrupt) karena serangan virus dari flashdisk lama. Langkah pencegahan dan penyelesaian terbaik Anda adalah...',
    options: [
      { text: 'Memulihkan versi cadangan (backup) di penyimpanan resmi kantor, berkoordinasi dengan tim IT untuk pembersihan perangkat, dan membiasakan cadangan rutin', score: 5 },
      { text: 'Segera memanggil tim IT untuk melakukan pemulihan data sambil menyiapkan ulang poin inti materi presentasi', score: 4 },
      { text: 'Melaporkan kejadian kepada pimpinan dan meminta waktu tambahan untuk menyusun ulang materi', score: 3 },
      { text: 'Mencoba mengunduh aplikasi pemulih gratis dari situs tidak dikenal ke komputer kantor', score: 2 },
      { text: 'Memindahkan file rusak tersebut ke beberapa komputer rekan lain untuk dicoba buka', score: 1 }
    ],
    explanation: 'Mengutamakan backup aman dan berkoordinasi dengan IT mencegah penyebaran malware ke jaringan kantor.'
  },

  // ===================== 6. ANTI RADIKALISME (11 Soal) =====================
  {
    id: 'tkp-ar-01',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda menemukan seorang rekan kerja sering membagikan artikel di grup obrolan kantor yang mengajak menolak dasar negara Pancasila dan menyudutkan kelompok warga tertentu. Sikap Anda yang paling tepat adalah...',
    options: [
      { text: 'Menegur dan mengingatkan secara santun namun tegas bahwa ASN terikat sumpah setia kepada Pancasila dan UUD 1945, serta melapor ke atasan/unit pembinaan bila berlanjut', score: 5 },
      { text: 'Memberikan klarifikasi berbasis fakta dan regulasi ASN di grup agar rekan lain tidak terpengaruh ajakan tersebut', score: 4 },
      { text: 'Mengajak rekan tersebut berdiskusi secara pribadi untuk memahami pola pikirnya sekaligus meluruskannya', score: 3 },
      { text: 'Mengabaikan pesan tersebut dan keluar dari grup obrolan agar tidak terlibat masalah', score: 2 },
      { text: 'Ikut membagikan artikel tersebut ke grup lain untuk menanyakan kebenarannya secara luas', score: 1 }
    ],
    explanation: 'ASN wajib menjaga netralitas dan kesetiaan pada Pancasila; sikap tegas namun edukatif serta pelaporan berjenjang mencegah penyebaran paham radikal di birokrasi.'
  },
  {
    id: 'tkp-ar-02',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Di lingkungan tempat tinggal Anda muncul kelompok tertutup yang kerap menyebarkan kebencian dan membenarkan tindakan kekerasan terhadap pihak yang berbeda pandangan. Sebagai warga yang peduli, tindakan Anda adalah...',
    options: [
      { text: 'Melaporkan aktivitas mencurigakan tersebut kepada pengurus lingkungan (RT/RW) dan aparat berwenang serta mengajak warga memperkuat kewaspadaan bersama', score: 5 },
      { text: 'Berdiskusi dengan tokoh masyarakat setempat untuk mengambil langkah pencegahan dan dialog lingkungan', score: 4 },
      { text: 'Mengingatkan anggota keluarga dan tetangga terdekat agar tidak terpengaruh ajakan kelompok tertutup tersebut', score: 3 },
      { text: 'Mendiamkannya selama kelompok tersebut belum melakukan kekerasan fisik di depan rumah Anda', score: 2 },
      { text: 'Menyerang langsung markas kelompok tersebut bersama beberapa pemuda lingkungan secara sepihak', score: 1 }
    ],
    explanation: 'Deteksi dini dan pelaporan kepada aparat berwenang tanpa tindakan main hakim sendiri adalah langkah tepat menangkal radikalisme.'
  },
  {
    id: 'tkp-ar-03',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang teman lama mengajak Anda bergabung dalam komunitas daring yang mengklaim memiliki tujuan sosial, namun materi diskusinya selalu mendorong intoleransi dan penolakan terhadap konstitusi negara. Sikap Anda adalah...',
    options: [
      { text: 'Menolak ajakan dengan tegas, keluar dari komunitas tersebut, serta menasihati teman agar menjauhi paham yang bertentangan dengan nilai kebangsaan', score: 5 },
      { text: 'Menolak bergabung secara sopan dengan menjelaskan bahwa Anda berpegang teguh pada nilai Pancasila dan persatuan', score: 4 },
      { text: 'Mencari alasan kesibukan pekerjaan agar tidak terlibat dalam diskusi komunitas tersebut', score: 3 },
      { text: 'Tetap berada di dalam komunitas hanya untuk mengamati tanpa pernah berkomentar', score: 2 },
      { text: 'Ikut menyebarkan materi komunitas tersebut karena menghargai pertemanan lama', score: 1 }
    ],
    explanation: 'Ketegasan menolak keterlibatan dalam jaringan intoleran dan anti-konstitusi adalah benteng utama integritas diri.'
  },
  {
    id: 'tkp-ar-04',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam suatu diskusi masyarakat terkait pembangunan fasilitas umum, sekelompok orang memaksakan kehendaknya dengan ancaman kekerasan apabila tuntutan mereka tidak disetujui. Sebagai peserta diskusi, sikap Anda adalah...',
    options: [
      { text: 'Menolak segala bentuk intimidasi dan kekerasan, mengajak forum kembali pada musyawarah damai sesuai hukum, serta melibatkan aparat keamanan bila ancaman berlanjut', score: 5 },
      { text: 'Menenangkan suasana dan mengingatkan bahwa perbedaan pendapat harus diselesaikan melalui dialog tanpa paksaan', score: 4 },
      { text: 'Meminta pimpinan rapat menunda diskusi hingga kondisi forum kondusif dan aman', score: 3 },
      { text: 'Memilih keluar dari ruangan karena takut menghadapi ketegangan', score: 2 },
      { text: 'Menyetujui tuntutan kelompok tersebut meskipun merugikan warga lain demi menghindari keributan', score: 1 }
    ],
    explanation: 'Penolakan terhadap cara-cara kekerasan dan komitmen pada dialog konstitusional mencerminkan sikap anti-radikalisme.'
  },
  {
    id: 'tkp-ar-05',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda menemukan anak remaja di lingkungan sekitar terpapar konten propaganda kekerasan ekstrem melalui gim dan media sosial sehingga mulai bersikap anti-sosial. Langkah konstruktif yang dapat Anda lakukan adalah...',
    options: [
      { text: 'Mengkomunikasikan temuan tersebut secara bijak kepada orang tuanya serta mendorong pelibatan guru atau konselor untuk pendampingan literasi digital dan kebangsaan', score: 5 },
      { text: 'Mengajak remaja tersebut berdialog santai dan mengarahkannya pada kegiatan positif seperti olahraga atau karang taruna', score: 4 },
      { text: 'Memberitahu ketua RT agar diadakan kegiatan penyuluhan bahaya konten ekstrem bagi orang tua dan remaja', score: 3 },
      { text: 'Membiarkannya karena menganggap hal tersebut hanya fase kenakalan remaja biasa', score: 2 },
      { text: 'Memarahi dan mengucilkan remaja tersebut dari pergaulan lingkungan sekitar', score: 1 }
    ],
    explanation: 'Pendekatan kolaboratif bersama keluarga dan pendidik jauh lebih efektif memulihkan generasi muda dari paparan radikalisme daripada pengucilan.'
  },
  {
    id: 'tkp-ar-06',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Jika Anda adalah pemimpin tim di instansi pemerintah dan mendapati adanya penyebaran pamflet berisi ajakan menentang pemerintahan yang sah di papan pengumuman kantor, tindakan Anda adalah...',
    options: [
      { text: 'Segera mengamankan pamflet sebagai bukti, melaporkannya kepada pimpinan instansi serta unit kepatuhan internal untuk ditelusuri, dan memperkuat pembinaan wawasan kebangsaan', score: 5 },
      { text: 'Mencopot pamflet tersebut segera lalu mengingatkan seluruh staf agar menjaga netralitas dan ketertiban lingkungan kantor', score: 4 },
      { text: 'Memanggil petugas keamanan kantor untuk memeriksa rekaman kamera pengawas guna mengetahui pelaku pemasangannya', score: 3 },
      { text: 'Mencopot pamflet diam-diam dan membuangnya ke tempat sampah tanpa melaporkan kepada siapa pun', score: 2 },
      { text: 'Membiarkan pamflet tetap terpasang sebagai bentuk kebebasan berpendapat di tempat kerja', score: 1 }
    ],
    explanation: 'Mengamankan barang bukti dan melapor berjenjang memungkinkan penanganan tegas sesuai disiplin ASN.'
  },
  {
    id: 'tkp-ar-07',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang warga baru di kompleks Anda menolak memasang bendera Merah Putih saat perayaan Hari Kemerdekaan dan menganggap penghormatan terhadap simbol negara tidak penting. Sikap warga dan pengurus yang paling bijak adalah...',
    options: [
      { text: 'Mendatangi dengan pendekatan dialog yang santun untuk menumbuhkan kesadaran cinta tanah air dan menjelaskan makna persatuan di balik simbol negara', score: 5 },
      { text: 'Mengajak warga tersebut terlibat dalam kegiatan kebersamaan lingkungan agar tumbuh rasa memiliki terhadap komunitas dan bangsa', score: 4 },
      { text: 'Melaporkan kepada pengurus RT/RW untuk dilakukan pembinaan persuasif bersama tokoh masyarakat', score: 3 },
      { text: 'Membiarkannya tanpa pernah menyapa agar tidak terjadi perdebatan', score: 2 },
      { text: 'Mengusir warga tersebut dari kompleks secara sepihak bersama warga lainnya', score: 1 }
    ],
    explanation: 'Pendekatan persuasif dan dialog humanis lebih tepat dalam menumbuhkan kesadaran kebangsaan dibandingkan tindakan anarkis.'
  },
  {
    id: 'tkp-ar-08',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Beredar pesan berantai yang memprovokasi masyarakat agar memboikot dan merusak fasilitas layanan publik akibat isu hoaks kebijakan pemerintah. Sebagai ASN, sikap Anda di ruang publik maupun media sosial adalah...',
    options: [
      { text: 'Tidak ikut menyebarkan hoaks, menyampaikan informasi resmi yang benar dan menenangkan masyarakat, serta melaporkan akun penyebar provokasi kekerasan ke kanal aduan resmi', score: 5 },
      { text: 'Mengimbau kerabat dan rekan terdekat untuk memeriksa kebenaran berita melalui sumber resmi pemerintah sebelum bereaksi', score: 4 },
      { text: 'Membagikan tautan klarifikasi resmi instansi terkait di akun media sosial pribadi Anda', score: 3 },
      { text: 'Diam saja dan menonton perkembangan situasi di media sosial', score: 2 },
      { text: 'Ikut meneruskan pesan provokasi tersebut sambil menulis komentar "semoga tidak benar"', score: 1 }
    ],
    explanation: 'ASN berperan sebagai perekat bangsa dengan aktif meluruskan disinformasi dan menolak provokasi perusakan fasilitas publik.'
  },
  {
    id: 'tkp-ar-09',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam pandangan Anda, faktor utama yang paling ampuh membentengi diri sendiri dan lingkungan kerja dari paham radikalisme dan intoleransi adalah...',
    options: [
      { text: 'Pemahaman moderat yang menghargai keberagaman, literasi informasi yang kritis, serta pengamalan nyata nilai-nilai Pancasila', score: 5 },
      { text: 'Ketaatan penuh pada kode etik ASN dan aturan disiplin kepegawaian', score: 4 },
      { text: 'Memperbanyak kegiatan olahraga dan kesenian bersama di lingkungan kantor', score: 3 },
      { text: 'Membatasi penggunaan internet di kantor hanya untuk situs internal instansi', score: 2 },
      { text: 'Menghindari semua pembicaraan mengenai topik sosial dan kebangsaan dengan rekan kerja', score: 1 }
    ],
    explanation: 'Moderasi, literasi kritis, dan internalisasi Pancasila membangun ketahanan ideologis yang kokoh terhadap radikalisme.'
  },
  {
    id: 'tkp-ar-10',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda melihat komentar bernada ujaran kebencian terhadap agama tertentu di kolom unggahan resmi instansi tempat Anda bekerja. Tindakan Anda sebagai pengelola atau pegawai instansi adalah...',
    options: [
      { text: 'Berkoordinasi dengan admin humas untuk menyembunyikan/menghapus komentar ujaran kebencian sesuai pedoman moderasi, memblokir spam provokatif, dan menjaga ruang diskusi tetap sehat', score: 5 },
      { text: 'Melaporkan komentar tersebut melalui fitur pelaporan platform dan menginformasikan admin resmi instansi', score: 4 },
      { text: 'Mengingatkan warganet melalui balasan resmi yang santun agar berkomentar secara beradab', score: 3 },
      { text: 'Membiarkannya agar tampak ramai interaksi di akun media sosial instansi', score: 2 },
      { text: 'Membalas komentar tersebut dengan kata-kata kasar menggunakan akun pribadi', score: 1 }
    ],
    explanation: 'Moderasi ruang digital instansi mencegah eskalasi kebencian dan menjaga ketertiban informasi publik.'
  },
  {
    id: 'tkp-ar-11',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Ketika mengikuti seminar kebangsaan, seorang pembicara tamu menyisipkan narasi yang merendahkan keberagaman suku dan menyebut kekerasan sebagai jalan perubahan yang sah. Sikap Anda sebagai peserta dari unsur ASN adalah...',
    options: [
      { text: 'Menggunakan sesi tanya jawab untuk menyampaikan sanggahan secara santun berbasis konstitusi dan melaporkan isi materi tersebut kepada panitia penyelenggara', score: 5 },
      { text: 'Segera melapor kepada panitia penyelenggara agar menghentikan atau meluruskan materi pembicara tersebut', score: 4 },
      { text: 'Mencatat pernyataan tersebut dan menyampaikannya dalam laporan keikutsertaan seminar kepada atasan', score: 3 },
      { text: 'Tetap duduk mendengarkan hingga selesai tanpa memberikan tanggapan apa pun', score: 2 },
      { text: 'Bertepuk tangan mengikuti peserta lain agar suasana seminar terlihat meriah', score: 1 }
    ],
    explanation: 'ASN tidak boleh bersikap permisif terhadap normalisasi kekerasan; sanggahan santun dan pelaporan kepada panitia menjaga marwah forum.'
  },

  // ===================== 1B. PELAYANAN PUBLIK TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-pp-12',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Menjelang waktu istirahat siang, seorang pemohon yang baru menempuh perjalanan jauh dari kecamatan terpencil datang ke loket Anda dengan dokumen pengurusan izin yang sedikit lagi selesai diverifikasi. Sikap Anda adalah...',
    options: [
      { text: 'Menyelesaikan verifikasi dokumen pemohon tersebut terlebih dahulu dengan ramah sebelum beristirahat agar ia tidak perlu menunggu terlalu lama', score: 5 },
      { text: 'Menerima berkasnya dan meminta rekan yang belum istirahat untuk segera melanjutkan proses verifikasinya', score: 4 },
      { text: 'Menjelaskan jam istirahat kantor lalu berjanji memprioritaskan berkasnya tepat pukul 13.00 WIB', score: 3 },
      { text: 'Memintanya menitipkan berkas di kotak pengaduan dan mengecek hasilnya melalui website besok', score: 2 },
      { text: 'Menutup loket tepat waktu dan memintanya kembali pada hari kerja berikutnya', score: 1 }
    ],
    explanation: 'Pelayanan prima mempertimbangkan urgensi dan kondisi pemohon tanpa mengabaikan standar akurasi verifikasi.'
  },
  {
    id: 'tkp-pp-13',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang penyandang disabilitas netra datang ke kantor pelayanan untuk memperbarui data administrasi tanpa didampingi keluarga. Tindakan terbaik Anda sebagai petugas layanan adalah...',
    options: [
      { text: 'Menyambut dengan sopan, menawarkan bantuan pengisian formulir dengan membacakan setiap poin secara jelas dan transparan sebelum disetujui pemohon', score: 5 },
      { text: 'Mengarahkan pemohon ke meja layanan khusus prioritas agar dibantu petugas pendamping', score: 4 },
      { text: 'Memberikan formulir huruf braille bila tersedia dan menunggu pemohon mengisinya sendiri di ruang tunggu', score: 3 },
      { text: 'Meminta pemohon menelepon anggota keluarganya terlebih dahulu untuk membantunya mengisi berkas', score: 2 },
      { text: 'Menolak pengajuan hari itu karena pemohon tidak membawa pendamping pribadi', score: 1 }
    ],
    explanation: 'Pelayanan publik inklusif memastikan kelompok disabilitas memperoleh akses setara dengan pendampingan yang menghormati hak persetujuan pemohon.'
  },
  {
    id: 'tkp-pp-14',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda menemukan keluhan berulang di kotak saran dan media sosial instansi mengenai lamanya waktu tunggu pengambilan dokumen cetak. Langkah perbaikan yang paling tepat adalah...',
    options: [
      { text: 'Mengumpulkan data durasi tunggu aktual, mengevaluasi titik hambatan alur cetak bersama tim, lalu mengusulkan SOP antrean bertahap atau pengambilan terjadwal', score: 5 },
      { text: 'Memperbanyak informasi estimasi waktu tunggu di papan pengumuman agar pemohon maklum', score: 4 },
      { text: 'Mencatat seluruh keluhan tersebut untuk dibahas pada rapat evaluasi akhir tahun', score: 3 },
      { text: 'Membalas komentar warganet dengan alasan keterbatasan jumlah mesin cetak instansi', score: 2 },
      { text: 'Menonaktifkan kolom komentar media sosial instansi agar citra kantor tetap baik', score: 1 }
    ],
    explanation: 'Keluhan publik harus dijawab dengan analisis akar masalah dan perbaikan sistem layanan secara terukur.'
  },
  {
    id: 'tkp-pp-15',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Saat sistem antrean elektronik mengalami gangguan teknis mendadak di jam sibuk pagi hari, sikap Anda yang bertanggung jawab terhadap pelayanan masyarakat adalah...',
    options: [
      { text: 'Segera beralih ke pencatatan antrean manual sementara agar pelayanan tetap berjalan tertib sambil berkoordinasi dengan tim IT memperbaiki mesin antrean', score: 5 },
      { text: 'Mengumumkan kendala teknis melalui pengeras suara dan meminta warga menunggu tim IT selesai memperbaiki', score: 4 },
      { text: 'Melayani pemohon yang berdiri paling dekat dengan loket tanpa membuat daftar urutan baru', score: 3 },
      { text: 'Menutup sementara seluruh loket selama satu jam hingga sistem kembali normal', score: 2 },
      { text: 'Memulangkan pemohon yang sudah mengantre sejak pagi dan menyarankan datang keesokan harinya', score: 1 }
    ],
    explanation: 'Kontinuitas pelayanan publik tidak boleh terhenti oleh gangguan alat; solusi darurat manual menjaga ketertiban dan kepuasan warga.'
  },
  {
    id: 'tkp-pp-16',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang kenalan lama yang sedang terburu-buru meminta berkasnya didahulukan dari antrean pemohon lain yang sudah menunggu sejak pagi. Sikap Anda adalah...',
    options: [
      { text: 'Menolak dengan sopan sambil menjelaskan bahwa seluruh pemohon wajib dilayani adil sesuai urutan antrean yang berlaku', score: 5 },
      { text: 'Membantunya memeriksa kelengkapan berkas terlebih dahulu agar saat gilirannya tiba prosesnya cepat selesai', score: 4 },
      { text: 'Memintanya menunggu di luar loket dan berjanji akan mengabari begitu antrean agak lengang', score: 3 },
      { text: 'Mengambil berkasnya diam-diam lalu menyelipkannya dua nomor di depan antrean saat ini', score: 2 },
      { text: 'Langsung memproses berkas kenalan tersebut lebih dahulu demi menjaga hubungan baik', score: 1 }
    ],
    explanation: 'Asas keadilan dan non-diskriminasi dalam pelayanan publik melarang keistimewaan antrean berdasarkan relasi pribadi.'
  },
  {
    id: 'tkp-pp-17',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Pemohon layanan datang membawa berkas yang ternyata menjadi kewenangan dinas lain di gedung berbeda, namun ia tampak bingung karena sudah dua kali bolak-balik. Tindakan Anda adalah...',
    options: [
      { text: 'Menjelaskan dengan ramah instansi yang berwenang, menuliskan alamat atau kontak layanan resminya, serta memastikan syarat yang perlu ia bawa agar tidak salah lagi', score: 5 },
      { text: 'Menunjukkan gedung instansi tujuan dengan jelas serta memberi nomor layanan informasi mereka', score: 4 },
      { text: 'Memberitahukan nama instansi tujuan secara singkat agar pemohon segera menuju lokasi tersebut', score: 3 },
      { text: 'Meminta petugas keamanan mengarahkan pemohon keluar menuju jalan utama', score: 2 },
      { text: 'Menyatakan berkas tersebut bukan urusan loket Anda dan langsung memanggil nomor antrean berikutnya', score: 1 }
    ],
    explanation: 'Pelayanan berorientasi solusi membantu warga memahami alur lintas instansi secara tuntas agar tidak bolak-balik.'
  },
  {
    id: 'tkp-pp-18',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Dalam survei kepuasan masyarakat, responden banyak mengeluhkan bahasa surat pemberitahuan resmi kantor yang terlalu kaku dan sulit dipahami warga awam. Sebagai penyusun draf layanan informasi, langkah Anda adalah...',
    options: [
      { text: 'Mengusulkan penyederhanaan format surat resmi agar tetap baku secara hukum namun menggunakan kalimat lugas disertai ringkasan poin tindak lanjut bagi pemohon', score: 5 },
      { text: 'Menambahkan infografis alur sederhana di papan informasi lobi kantor', score: 4 },
      { text: 'Menugaskan petugas loket untuk menjelaskan ulang isi surat secara lisan kepada setiap penerima', score: 3 },
      { text: 'Mempertahankan format surat lama karena sudah dipakai sejak instansi berdiri', score: 2 },
      { text: 'Menganggap warga sendiri yang harus membiasakan diri membaca dokumen administratif resmi', score: 1 }
    ],
    explanation: 'Komunikasi publik yang baik membuat informasi regulasi mudah dipahami seluruh lapisan masyarakat.'
  },
  {
    id: 'tkp-pp-19',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Anda melihat rekan loket sebelah kewalahan menghadapi antrean panjang sedangkan antrean di loket Anda sudah kosong. Tindakan paling tepat yang Anda lakukan adalah...',
    options: [
      { text: 'Menawarkan bantuan secara langsung atau membuka loket Anda untuk memecah sebagian antrean agar waktu tunggu warga berkurang', score: 5 },
      { text: 'Melaporkan kepada koordinator pelayanan agar menambah petugas sementara di loket sebelah', score: 4 },
      { text: 'Menenangkan pemohon di ruang tunggu bahwa loket sebelah sedang memproses berkas secara berurutan', score: 3 },
      { text: 'Menggunakan waktu luang di meja untuk merapikan berkas pribadi sambil menunggu antrean baru datang', score: 2 },
      { text: 'Membiarkannya karena setiap loket sudah memiliki pembagian tugas masing-masing', score: 1 }
    ],
    explanation: 'Responsivitas tim di front-office mempercepat layanan publik secara keseluruhan.'
  },
  {
    id: 'tkp-pp-20',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Saat terjadi kesalahan cetak data nama pada dokumen resmi yang sudah Anda serahkan dan pemohon baru menyadarinya lima menit kemudian, sikap Anda adalah...',
    options: [
      { text: 'Segera meminta maaf dengan tulus, menarik dokumen keliru tersebut, dan memprioritaskan cetak ulang perbaikan secepatnya tanpa biaya tambahan', score: 5 },
      { text: 'Meminta maaf dan memproses perbaikan dokumen sesuai jadwal pencetakan sore hari', score: 4 },
      { text: 'Memeriksa ulang formulir isian awal pemohon terlebih dahulu untuk memastikan siapa yang salah', score: 3 },
      { text: 'Meminta pemohon mengambil nomor antrean baru untuk mengajukan permohonan perbaikan data', score: 2 },
      { text: 'Menyarankan pemohon membiarkan kesalahan ketik kecil tersebut asalkan nomor induknya benar', score: 1 }
    ],
    explanation: 'Akuntabilitas layanan menuntut perbaikan cepat atas kekeliruan petugas tanpa membebani masyarakat.'
  },
  {
    id: 'tkp-pp-21',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Ketika melayani masyarakat di daerah dengan banyak pekerja harian yang sulit datang pada jam kerja siang, inovasi pelayanan yang dapat Anda usulkan kepada pimpinan adalah...',
    options: [
      { text: 'Membuka kanal layanan daring atau layanan keliling akhir pekan terjadwal sesuai hasil pemetaan kebutuhan warga', score: 5 },
      { text: 'Memperpanjang jam buka loket 30 menit lebih awal pada pagi hari tertentu', score: 4 },
      { text: 'Memperbolehkan pengurusan berkas diwakilkan melalui surat kuasa standar', score: 3 },
      { text: 'Mengimbau pekerja harian mengambil cuti kerja khusus untuk mengurus administrasi', score: 2 },
      { text: 'Mempertahankan jam layanan standar kantor tanpa mempertimbangkan kondisi masyarakat', score: 1 }
    ],
    explanation: 'Inovasi layanan adaptif mendekatkan akses pelayanan negara kepada kelompok masyarakat pekerja.'
  },
  {
    id: 'tkp-pp-22',
    category: 'TKP',
    subtopic: 'Pelayanan Publik',
    prompt: 'Seorang pemohon menanyakan informasi tarif resmi layanan yang sebenarnya gratis karena sempat mendengar kabar adanya biaya tambahan dari calo di luar gedung. Jawaban Anda adalah...',
    options: [
      { text: 'Menegaskan bahwa layanan sepenuhnya gratis sesuai maklumat pelayanan, menunjukkan papan tarif resmi, serta mengimbau pemohon mengurus langsung tanpa perantara', score: 5 },
      { text: 'Menyatakan bahwa layanan tersebut gratis dan melarang pemohon berurusan dengan calo', score: 4 },
      { text: 'Meminta pemohon melaporkan identitas calo kepada petugas keamanan di pos depan', score: 3 },
      { text: 'Menjawab singkat bahwa tidak ada biaya resmi di loket sambil melanjutkan proses berkas', score: 2 },
      { text: 'Mengatakan Anda tidak tahu urusan transaksi warga di luar pagar kantor', score: 1 }
    ],
    explanation: 'Keterbukaan tarif dan edukasi anti-percaloan melindungi warga dari pungutan liar.'
  },

  // ===================== 2B. SOSIAL BUDAYA TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-sb-12',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Anda dipindahtugaskan ke unit kerja di daerah baru yang mayoritas pegawainya menggunakan logat dan tata krama komunikasi yang sangat berbeda dengan daerah asal Anda. Sikap adaptasi Anda adalah...',
    options: [
      { text: 'Aktif mempelajari etika komunikasi dan kebiasaan lokal setempat sambil tetap menjaga profesionalitas berbahasa Indonesia di forum kerja resmi', score: 5 },
      { text: 'Bersikap ramah serta mengamati kebiasaan rekan kerja sebelum menyesuaikan gaya bicara Anda', score: 4 },
      { text: 'Hanya berkomunikasi menggunakan bahasa formal seperlunya agar terhindar dari salah paham', score: 3 },
      { text: 'Lebih banyak bergaul dengan sesama perantau yang memiliki kesamaan budaya asal', score: 2 },
      { text: 'Meminta rekan setempat menyesuaikan gaya bicara mereka dengan kebiasaan daerah Anda', score: 1 }
    ],
    explanation: 'Kemampuan beradaptasi menghormati budaya lokal mempercepat penerimaan sosial dan efektivitas kerja lintas daerah.'
  },
  {
    id: 'tkp-sb-13',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam acara makan bersama kantor untuk menyambut pegawai baru, tersedia beragam pilihan menu karena sebagian peserta memiliki pantangan makanan berbasis keyakinan maupun kesehatan. Sebagai panitia konsumsi, langkah Anda adalah...',
    options: [
      { text: 'Menyediakan variasi menu yang aman bagi seluruh keyakinan dan kebutuhan kesehatan serta memberi label keterangan bahan secara jelas', score: 5 },
      { text: 'Menanyakan terlebih dahulu pantangan makanan pegawai sebelum memesan katering', score: 4 },
      { text: 'Memilih satu jenis makanan umum yang biasa dipesan kantor pada acara serupa', score: 3 },
      { text: 'Meminta pegawai yang memiliki pantangan khusus membawa bekal makanan sendiri', score: 2 },
      { text: 'Menganggap pilihan menu acara tidak perlu memperhatikan perbedaan kebiasaan peserta', score: 1 }
    ],
    explanation: 'Kepekaan inklusif dalam hal sederhana menunjukkan penghargaan nyata terhadap keragaman.'
  },
  {
    id: 'tkp-sb-14',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Saat rapat penyusunan acara bakti sosial kantor, muncul perbedaan pendapat mengenai jadwal pelaksanaan karena bertepatan dengan hari besar keagamaan sebagian pegawai. Sikap Anda sebagai peserta rapat adalah...',
    options: [
      { text: 'Mengusulkan penyesuaian tanggal ke hari lain yang memungkinkan seluruh unsur pegawai berpartisipasi tanpa mengganggu kekhusyukan ibadah siapa pun', score: 5 },
      { text: 'Mengikuti keputusan musyawarah dengan tetap menjamin pegawai yang merayakan hari besar diberi kelonggaran tidak hadir', score: 4 },
      { text: 'Mendukung jadwal tetap berjalan selama kuorum rapat menyetujuinya', score: 3 },
      { text: 'Memilih diam dan menyerahkan keputusan jadwal sepenuhnya kepada ketua panitia', score: 2 },
      { text: 'Bersikeras mempertahankan jadwal awal karena mayoritas pegawai tetap bisa hadir', score: 1 }
    ],
    explanation: 'Toleransi dan inklusivitas mencari solusi jadwal yang menghormati hak beribadah seluruh rekan kerja.'
  },
  {
    id: 'tkp-sb-15',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Di lingkungan tempat tinggal Anda yang majemuk, diadakan kerja bakti perbaikan saluran air di akhir pekan. Sebagai ASN yang baru menetap di lingkungan tersebut, tindakan Anda adalah...',
    options: [
      { text: 'Turut hadir berbaur bekerja bakti bersama warga sekitar sekaligus mengenalkan diri sebagai bentuk partisipasi sosial yang setara', score: 5 },
      { text: 'Ikut hadir sebentar di pagi hari dan menyumbangkan air minum bagi warga yang bekerja', score: 4 },
      { text: 'Mengirimkan sumbangan dana konsumsi karena masih ingin beristirahat di akhir pekan', score: 3 },
      { text: 'Mengamati dari dalam rumah karena belum mengenal pengurus RT setempat', score: 2 },
      { text: 'Tidak berpartisipasi karena merasa status pegawai dinas tidak wajib ikut kegiatan warga', score: 1 }
    ],
    explanation: 'ASN menjadi teladan kerukunan sosial dengan aktif membaur dalam gotong royong masyarakat tanpa sikap eksklusif.'
  },
  {
    id: 'tkp-sb-16',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Rekan kerja baru yang berasal dari daerah terpencil tampak sering canggung dan jarang berbicara saat makan siang bersama karena belum terbiasa dengan gaya candaan di kantor kota. Sikap Anda adalah...',
    options: [
      { text: 'Menyapanya dengan hangat, mengajaknya mengobrol dengan topik netral yang inklusif, serta membantu mengenalkannya kepada rekan tim lain', score: 5 },
      { text: 'Menawarinya bergabung di meja makan siang agar ia merasa diterima di lingkungan baru', score: 4 },
      { text: 'Tersenyum ramah setiap berpapasan di koridor kantor', score: 3 },
      { text: 'Menunggunya berinisiatif menyapa terlebih dahulu karena ia adalah pegawai baru', score: 2 },
      { text: 'Tetap melontarkan candaan yang menyinggung logat daerahnya agar suasana cair', score: 1 }
    ],
    explanation: 'Empati dan sikap merangkul menciptakan lingkungan kerja yang aman, harmonis, dan bebas perundungan berbasis latar belakang.'
  },
  {
    id: 'tkp-sb-17',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam menjalankan program penyuluhan kesehatan di desa adat, masyarakat awalnya enggan menerima petugas karena khawatir program tersebut bertentangan dengan tradisi setempat. Pendekatan terbaik Anda adalah...',
    options: [
      { text: 'Berdialog santun dengan tokoh adat dan warga untuk menjelaskan manfaat program secara selaras dengan kearifan lokal tanpa merendahkan tradisi mereka', score: 5 },
      { text: 'Menggandeng kader warga setempat yang dipercaya masyarakat untuk mendampingi penyuluhan', score: 4 },
      { text: 'Membagikan brosur program terlebih dahulu di balai desa sebelum memulai sosialisasi', score: 3 },
      { text: 'Menegaskan bahwa program pemerintah wajib diikuti seluruh desa sesuai peraturan resmi', score: 2 },
      { text: 'Membatalkan penyuluhan di desa tersebut dan mengalihkannya ke wilayah perkotaan', score: 1 }
    ],
    explanation: 'Komunikasi lintas budaya yang persuasif melalui tokoh masyarakat menjembatani program publik dengan nilai adat setempat.'
  },
  {
    id: 'tkp-sb-18',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Seorang rekan kerja sering berbicara menggunakan bahasa daerahnya di tengah diskusi kelompok kerja yang berisi pegawai dari berbagai suku, sehingga sebagian anggota tidak mengerti maksudnya. Sikap Anda adalah...',
    options: [
      { text: 'Mengingatkan dengan ramah agar menggunakan bahasa Indonesia saat rapat tim berlangsung supaya seluruh anggota memahami pembicaraan secara setara', score: 5 },
      { text: 'Meminta rekan tersebut menerjemahkan poin pentingnya ke dalam bahasa Indonesia setelah selesai berbicara', score: 4 },
      { text: 'Berusaha menebak konteks pembicaraan dari ekspresi dan catatan rapat yang ada', score: 3 },
      { text: 'Memilih diam agar tidak dianggap menyinggung kebiasaan berbahasa rekan tersebut', score: 2 },
      { text: 'Membalas menggunakan bahasa daerah Anda sendiri sebagai bentuk protes', score: 1 }
    ],
    explanation: 'Penggunaan bahasa Indonesia sebagai bahasa persatuan dalam forum resmi menjamin keterbukaan dan mencegah kesalahpahaman antarsuku.'
  },
  {
    id: 'tkp-sb-19',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Tim Anda terdiri atas pegawai dari berbagai generasi dengan kebiasaan kerja berbeda; generasi senior terbiasa diskusi tatap muka rinci, sementara pegawai muda lebih suka koordinasi ringkas lewat aplikasi pesan. Peran Anda untuk menjaga keharmonisan tim adalah...',
    options: [
      { text: 'Menjembatani komunikasi dengan menyepakati pertemuan tatap muka berkala untuk hal strategis dan ringkasan tertulis singkat di grup kerja untuk tindak lanjut harian', score: 5 },
      { text: 'Menjelaskan kepada masing-masing pihak kelebihan gaya komunikasi rekan lintas generasi', score: 4 },
      { text: 'Menyesuaikan diri secara terpisah saat berbicara dengan pegawai senior maupun junior', score: 3 },
      { text: 'Meminta pimpinan mewajibkan satu cara komunikasi saja tanpa kompromi', score: 2 },
      { text: 'Mengelompokkan tugas berdasarkan usia pegawai agar tidak perlu sering berkoordinasi', score: 1 }
    ],
    explanation: 'Kemampuan mengelola keberagaman gaya kerja lintas generasi memperkuat kohesi dan kinerja organisasi.'
  },
  {
    id: 'tkp-sb-20',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Saat mengunjungi kantor mitra di wilayah yang memiliki adat penyambutan tamu khas, Anda disuguhi hidangan tradisional yang belum pernah Anda coba sebelumnya. Sikap sopan santun Anda adalah...',
    options: [
      { text: 'Menerima dengan senyum, mengucapkan terima kasih, dan mencicipi hidangan tersebut secukupnya sebagai bentuk penghormatan terhadap tuan rumah', score: 5 },
      { text: 'Menghormati suguhan tuan rumah sambil menanyakan bahan pembuatannya secara sopan bila memiliki alergi tertentu', score: 4 },
      { text: 'Mengambil sedikit lalu menyisihkannya dengan hati-hati tanpa berkomentar negatif', score: 3 },
      { text: 'Langsung menolak suguhan karena tidak terbiasa dengan aroma makanan daerah tersebut', score: 2 },
      { text: 'Mengomentari rasa makanan tersebut secara terbuka sebagai hidangan yang aneh', score: 1 }
    ],
    explanation: 'Penghargaan tulus terhadap tata krama dan warisan kuliner setempat mencerminkan kecerdasan sosial budaya.'
  },
  {
    id: 'tkp-sb-21',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Dalam proyek pengabdian masyarakat, warga desa meminta agar waktu sosialisasi tidak dilakukan saat jam panen pagi maupun waktu ibadah sore. Keputusan terbaik Anda adalah...',
    options: [
      { text: 'Menyepakati jadwal sosialisasi pada waktu luang warga setelah aktivitas panen dan di luar jam ibadah agar partisipasi masyarakat maksimal', score: 5 },
      { text: 'Membagi sosialisasi menjadi dua sesi singkat agar warga dapat memilih waktu yang cocok', score: 4 },
      { text: 'Mengikuti jadwal standar kunjungan dinas pada jam kerja kantor meski warga yang hadir sedikit', score: 3 },
      { text: 'Hanya menemui perangkat desa tanpa melibatkan warga secara langsung', score: 2 },
      { text: 'Menunda kegiatan hingga musim panen berakhir beberapa bulan kemudian', score: 1 }
    ],
    explanation: 'Menghargai ritme sosial-ekonomi dan ibadah masyarakat meningkatkan kepercayaan serta efektivitas program.'
  },
  {
    id: 'tkp-sb-22',
    category: 'TKP',
    subtopic: 'Sosial Budaya',
    prompt: 'Sebuah konflik kecil terjadi antarwarga di sekitar kantor terkait batas parkir kendaraan saat ada acara adat kampung. Sebagai pegawai yang ikut mengelola keamanan lingkungan kantor, tindakan Anda adalah...',
    options: [
      { text: 'Bermusyawarah secara tenang bersama pengurus kampung untuk menyepakati zona parkir sementara dan jalur akses darurat agar acara berjalan lancar', score: 5 },
      { text: 'Menginstruksikan petugas keamanan mengatur lalu lintas depan gerbang selama acara berlangsung', score: 4 },
      { text: 'Memasang papan penanda batas area parkir khusus kantor di depan halaman', score: 3 },
      { text: 'Melarang seluruh kendaraan tamu acara adat berhenti di sepanjang jalan depan kantor', score: 2 },
      { text: 'Membiarkan adu mulut antarwarga hingga selesai sendiri tanpa mediasi', score: 1 }
    ],
    explanation: 'Pendekatan dialogis dan solusi berbagi ruang menjaga hubungan harmonis instansi dengan masyarakat sekitar.'
  },

  // ===================== 3B. PROFESIONALISME TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-pro-12',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat Anda hampir menyelesaikan laporan bulanan sesuai jadwal, atasan meminta perubahan format tabel mengikuti pedoman baru kementerian yang harus dikirim sore itu juga. Sikap profesional Anda adalah...',
    options: [
      { text: 'Segera mempelajari pedoman format baru tersebut, memprioritaskan penyesuaian data inti secara cermat, dan mengirimkannya tepat waktu', score: 5 },
      { text: 'Menyesuaikan bagian utama laporan sesuai format baru sambil mengonfirmasi kepada atasan bagian mana yang paling mendesak', score: 4 },
      { text: 'Meminta perpanjangan waktu hingga keesokan pagi agar tidak terburu-buru mengubah tabel', score: 3 },
      { text: 'Mengirimkan format lama terlebih dahulu dengan alasan perubahan diminta mendadak', score: 2 },
      { text: 'Mengeluh di grup tim bahwa perubahan aturan di akhir waktu sangat merepotkan', score: 1 }
    ],
    explanation: 'Profesionalisme menuntut kelincahan beradaptasi dengan perubahan standar tanpa mengorbankan ketelitian dan tenggat.'
  },
  {
    id: 'tkp-pro-13',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda menemukan kekeliruan perhitungan angka pada draf kontrak yang disusun oleh atasan langsung dan akan ditandatangani esok pagi. Langkah yang paling tepat Anda ambil adalah...',
    options: [
      { text: 'Menghubungi atasan secara santun disertai data pembanding dan hitungan koreksi yang jelas agar dapat diperbaiki sebelum ditandatangani', score: 5 },
      { text: 'Mengirimkan catatan revisi singkat melalui pesan resmi kantor agar atasan memeriksanya kembali', score: 4 },
      { text: 'Membahas temuan angka tersebut bersama rekan staf lain terlebih dahulu untuk meminta pendapat', score: 3 },
      { text: 'Tidak berani menegur atasan dan membiarkan dokumen tersebut apa adanya', score: 2 },
      { text: 'Menyalahkan bagian keuangan secara sepihak saat kontrak bermasalah di kemudian hari', score: 1 }
    ],
    explanation: 'Menyampaikan koreksi berbasis data secara etis kepada pimpinan melindungi organisasi dari risiko hukum dan finansial.'
  },
  {
    id: 'tkp-pro-14',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Dalam satu minggu ini Anda menerima tiga tugas penting dengan tenggat waktu hampir bersamaan dari unit kerja Anda. Cara pengelolaan kerja paling profesional adalah...',
    options: [
      { text: 'Membuat daftar prioritas berdasarkan urgensi dan tenggat, menyusun jadwal penyelesaian bertahap, serta berkomunikasi dengan atasan bila perlu penyesuaian beban', score: 5 },
      { text: 'Mengerjakan tugas dengan tenggat paling dekat terlebih dahulu hingga selesai satu per satu', score: 4 },
      { text: 'Mengerjakan ketiga tugas secara bergantian sedikit demi sedikit tanpa jadwal terstruktur', score: 3 },
      { text: 'Meminta rekan lain mengerjakan dua tugas sementara Anda hanya memegang satu tugas', score: 2 },
      { text: 'Menunda pengerjaan karena merasa beban kerja tidak seimbang', score: 1 }
    ],
    explanation: 'Perencanaan prioritas dan komunikasi transparan menjaga mutu seluruh pekerjaan di bawah tekanan waktu.'
  },
  {
    id: 'tkp-pro-15',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Setelah menerima kritik konstruktif atas presentasi laporan Anda yang dinilai kurang menampilkan data visual, respons terbaik Anda untuk tugas berikutnya adalah...',
    options: [
      { text: 'Menerima masukan dengan terbuka, mempelajari teknik penyajian grafik yang komunikatif, lalu menyempurnakan materi presentasi berikutnya', score: 5 },
      { text: 'Mengucapkan terima kasih atas masukan tersebut dan menambahkan beberapa tabel angka di slide', score: 4 },
      { text: 'Menjelaskan panjang lebar kendala waktu pembuatan slide agar audiens memaklumi kekurangan', score: 3 },
      { text: 'Merasa kecewa dan enggan tampil mempresentasikan laporan tim lagi', score: 2 },
      { text: 'Mengabaikan kritik karena merasa isi laporan tertulis sudah cukup lengkap', score: 1 }
    ],
    explanation: 'Keterbukaan terhadap umpan balik merupakan pendorong peningkatan kualitas kinerja berkelanjutan.'
  },
  {
    id: 'tkp-pro-16',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Ketika melakukan perjalanan dinas dan menginap di hotel dengan pembiayaan negara, Anda melihat fasilitas restoran menyediakan layanan tambahan berbayar di luar komponen biaya perjalanan dinas resmi. Sikap Anda adalah...',
    options: [
      { text: 'Memastikan seluruh pengeluaran pribadi di luar ketentuan biaya perjalanan dinas dibayar menggunakan dana pribadi secara terpisah', score: 5 },
      { text: 'Memeriksa rincian bukti pembayaran dengan bendahara agar tidak terjadi pencampuran tagihan', score: 4 },
      { text: 'Menghindari semua fasilitas hotel di luar kamar standar agar kuitansi tetap rapi', score: 3 },
      { text: 'Memasukkan sebagian biaya tambahan pribadi ke tagihan kamar asalkan tidak melebihi pagu', score: 2 },
      { text: 'Menganggap seluruh pengeluaran selama berada di luar kota otomatis ditanggung kantor', score: 1 }
    ],
    explanation: 'Akuntabilitas anggaran dan disiplin memisahkan biaya dinas dengan keperluan pribadi adalah standar profesional ASN.'
  },
  {
    id: 'tkp-pro-17',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Sebagai anggota tim seleksi penerimaan pegawai kontrak, Anda mengetahui bahwa daftar nilai sementara peserta belum boleh dipublikasikan sebelum rapat penetapan resmi, namun seorang teman meminta bocoran hasilnya. Tindakan Anda adalah...',
    options: [
      { text: 'Menolak permintaan tersebut dengan tegas namun sopan sambil menjaga kerahasiaan data seleksi hingga pengumuman resmi diterbitkan', score: 5 },
      { text: 'Menyarankan teman tersebut menunggu pengumuman resmi di laman instansi sesuai jadwal', score: 4 },
      { text: 'Mengalihkan pembicaraan dan memblokir pesan teman bila terus mendesak', score: 3 },
      { text: 'Memberikan gambaran umum peringkat peserta tanpa menyebutkan angka pastinya', score: 2 },
      { text: 'Membocorkan hasil sementara dengan syarat tidak disebarkan ke pihak lain', score: 1 }
    ],
    explanation: 'Menjaga kerahasiaan informasi jabatan melindungi objektivitas dan kredibilitas proses seleksi.'
  },
  {
    id: 'tkp-pro-18',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Anda ditugaskan mengoperasikan prosedur analisis data baru yang belum pernah Anda tangani sebelumnya. Langkah pertama yang mencerminkan sikap profesional adalah...',
    options: [
      { text: 'Mempelajari panduan teknis secara mandiri, berlatih pada data uji, serta bertanya secara spesifik kepada mentor atau rekan berpengalaman bila menemui kendala', score: 5 },
      { text: 'Meminta bimbingan langsung dari rekan yang sudah menguasai prosedur tersebut sebelum memulai', score: 4 },
      { text: 'Mencoba langsung pada data asli dengan mengandalkan pengalaman tugas sebelumnya', score: 3 },
      { text: 'Mengusulkan kepada atasan agar tugas diberikan kepada pegawai lain yang lebih senior', score: 2 },
      { text: 'Menunggu jadwal pelatihan formal dari kementerian baru kemudian memulai pekerjaan', score: 1 }
    ],
    explanation: 'Kemauan belajar mandiri yang disertai konsultasi terarah mempercepat penguasaan kompetensi baru.'
  },
  {
    id: 'tkp-pro-19',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Saat sedang cuti tahunan di luar kota, rekan pengganti sementara menghubungi Anda karena tidak menemukan lokasi arsip perjanjian penting yang hanya sempat Anda simpan sebelum berangkat. Sikap Anda adalah...',
    options: [
      { text: 'Membantu menjelaskan lokasi penyimpanan berkas atau panduan aksesnya melalui pesan/telepon singkat agar pelayanan unit tidak terhambat', score: 5 },
      { text: 'Mengirimkan foto catatan serah terima arsip yang tersimpan di ponsel Anda', score: 4 },
      { text: 'Meminta rekan tersebut menanyakan kepada kepala subbagian karena berkas sudah diserahkan', score: 3 },
      { text: 'Membalas pesan keesokan harinya setelah Anda selesai beraktivitas di luar kota', score: 2 },
      { text: 'Menolak menjawab panggilan dengan alasan sedang menjalani hak cuti resmi', score: 1 }
    ],
    explanation: 'Komitmen terhadap kelancaran tugas unit mendorong tanggung jawab serah terima pekerjaan yang tuntas.'
  },
  {
    id: 'tkp-pro-20',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Meskipun pekerjaan rutin harian Anda telah selesai dua jam lebih awal dari jam pulang kantor, masih terdapat daftar arsip digital bulan lalu yang belum diindeks rapi. Pilihan tindakan Anda adalah...',
    options: [
      { text: 'Memanfaatkan waktu kerja tersisa untuk merapikan indeks arsip digital tersebut agar pencarian dokumen tim ke depan lebih cepat', score: 5 },
      { text: 'Menawarkan bantuan kepada rekan satu ruangan yang masih memiliki tumpukan pekerjaan mendesak', score: 4 },
      { text: 'Membaca ulang peraturan terbaru terkait bidang tugas Anda di meja kerja', score: 3 },
      { text: 'Bersantai membuka media sosial hingga jam presensi pulang tiba', score: 2 },
      { text: 'Mengemas barang lebih awal dan menunggu di lobi kantor sambil mengobrol', score: 1 }
    ],
    explanation: 'Etos kerja produktif memanfaatkan jam kerja secara bermakna untuk mendukung ketertiban dan efektivitas unit.'
  },
  {
    id: 'tkp-pro-21',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Rekan kerja di dekat meja Anda sering mengajak mengobrol topik di luar pekerjaan saat Anda sedang fokus mengaudit angka laporan keuangan yang sensitif. Cara terbaik menyikapinya adalah...',
    options: [
      { text: 'Menyampaikan dengan ramah bahwa Anda sedang menyelesaikan audit angka yang butuh konsentrasi penuh dan mengajak mengobrol saat jam istirahat', score: 5 },
      { text: 'Mengangguk sopan lalu kembali menatap layar kerja agar rekan memahami Anda sedang sibuk', score: 4 },
      { text: 'Memakai pelindung telinga tanpa berbicara apa pun agar tidak terdengar', score: 3 },
      { text: 'Melayani obrolan sambil tetap mengetik angka laporan secara perlahan', score: 2 },
      { text: 'Menegur rekan tersebut dengan nada kesal karena mengganggu konsentrasi kerja Anda', score: 1 }
    ],
    explanation: 'Komunikasi asertif yang santun menjaga akurasi pekerjaan sekaligus memelihara hubungan kerja.'
  },
  {
    id: 'tkp-pro-22',
    category: 'TKP',
    subtopic: 'Profesionalisme',
    prompt: 'Menjelang evaluasi kinerja triwulanan, Anda menyadari satu indikator target pribadi Anda masih berada pada capaian 70%. Sikap yang mencerminkan tanggung jawab profesional adalah...',
    options: [
      { text: 'Menganalisis penyebab keterlambatan, menyusun rencana percepatan kerja terukur untuk menutup selisih 30%, dan melaporkannya secara jujur', score: 5 },
      { text: 'Menambah jam fokus kerja di kantor agar capaian indikator segera meningkat sebelum evaluasi', score: 4 },
      { text: 'Membuat catatan kendala eksternal sebagai lampiran laporan evaluasi triwulanan', score: 3 },
      { text: 'Berharap indikator lain yang sudah tinggi dapat menutupi kekurangan tersebut tanpa perbaikan', score: 2 },
      { text: 'Memodifikasi data laporan sementara agar capaian tampak mencapai 100%', score: 1 }
    ],
    explanation: 'Integritas capaian kerja menuntut evaluasi jujur disertai rencana perbaikan nyata, bukan manipulasi laporan.'
  },

  // ===================== 4B. JEJARING KERJA TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-jk-12',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda ditunjuk mewakili instansi dalam forum koordinasi lintas kementerian untuk menyusun draf standar data bersama. Sebagian perwakilan mengusulkan metode yang berbeda dengan sistem instansi Anda. Sikap kolaboratif Anda adalah...',
    options: [
      { text: 'Mendengarkan argumen teknis tiap perwakilan secara objektif, memaparkan keunggulan serta batasan sistem Anda, lalu mencari titik temu standar yang interoperabel bagi semua pihak', score: 5 },
      { text: 'Mencatat usulan teknis dari berbagai pihak untuk dikonsultasikan kembali dengan pimpinan instansi', score: 4 },
      { text: 'Mengikuti suara mayoritas peserta rapat tanpa menyampaikan kondisi sistem instansi Anda', score: 3 },
      { text: 'Bersikeras bahwa format instansi Anda adalah satu-satunya yang harus dipakai secara nasional', score: 2 },
      { text: 'Menarik diri dari tim perumus karena perbedaan teknis dianggap sulit disatukan', score: 1 }
    ],
    explanation: 'Jejaring kerja lintas instansi berhasil bila masing-masing pihak terbuka berdialog mencari solusi yang dapat dijalankan bersama.'
  },
  {
    id: 'tkp-jk-13',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Di dalam kelompok proyek baru, terdapat dua anggota yang memiliki riwayat kurang harmonis sehingga diskusi pembagian tugas kerap menemui jalan buntu. Peran konstruktif Anda sebagai anggota tim adalah...',
    options: [
      { text: 'Menjadi penengah netral dengan mengarahkan fokus diskusi pada sasaran proyek serta merumuskan pembagian peran tertulis yang jelas dan adil bagi keduanya', score: 5 },
      { text: 'Berbicara empat mata dengan masing-masing pihak agar bersedia menurunkan ego demi kelancaran proyek', score: 4 },
      { text: 'Mengusulkan pembagian tugas yang meminimalkan interaksi langsung antara kedua anggota tersebut', score: 3 },
      { text: 'Menyerahkan seluruh mediasi kepada ketua tim sementara Anda hanya mengerjakan bagian Anda', score: 2 },
      { text: 'Memilih berpihak pada anggota yang paling dekat hubungannya dengan Anda', score: 1 }
    ],
    explanation: 'Kemampuan mengelola dinamika konflik secara adil menjaga produktivitas dan keutuhan tim.'
  },
  {
    id: 'tkp-jk-14',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Sebuah ide perbaikan alur kerja yang Anda ajukan dalam rapat tim ternyata ditolak sebagian besar anggota karena dinilai belum siap diterapkan tahun ini. Respons terbaik Anda adalah...',
    options: [
      { text: 'Menghargai keputusan tim, mencatat poin masukan rekan sebagai bahan penyempurnaan gagasan, serta tetap antusias mendukung rencana kerja yang disepakati', score: 5 },
      { text: 'Meminta waktu singkat di akhir rapat untuk memahami aspek mana dari ide Anda yang paling berat diterapkan', score: 4 },
      { text: 'Menerima hasil rapat dan menyimpan ide tersebut untuk diajukan tahun depan', score: 3 },
      { text: 'Mengikuti keputusan rapat secara pasif karena merasa kontribusi Anda tidak dihargai', score: 2 },
      { text: 'Menunjukkan ketidaksukaan dan menolak membantu pelaksanaan gagasan alternatif yang terpilih', score: 1 }
    ],
    explanation: 'Kedewasaan berkolaborasi terlihat saat tetap berkomitmen penuh pada keputusan kolektif meski usulan pribadi belum diterima.'
  },
  {
    id: 'tkp-jk-15',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Anda baru saja mengikuti bimbingan teknis metode evaluasi terbaru yang sangat bermanfaat bagi kinerja unit, sementara rekan satu tim Anda belum berkesempatan ikut. Langkah Anda sepulang pelatihan adalah...',
    options: [
      { text: 'Menyusun ringkasan materi praktis dan mengadakan sesi berbagi pengetahuan singkat bersama rekan tim agar kapasitas seluruh unit meningkat merata', score: 5 },
      { text: 'Membagikan salinan file modul pelatihan ke grup tim agar dapat dibaca siapa saja yang berminat', score: 4 },
      { text: 'Menerapkan metode baru tersebut pada pekerjaan pribadi Anda agar hasilnya lebih menonjol', score: 3 },
      { text: 'Menunggu permintaan dari atasan sebelum menyampaikan materi pelatihan kepada rekan lain', score: 2 },
      { text: 'Menyimpan catatan pelatihan sebagai keunggulan pribadi menghadapi penilaian kinerja', score: 1 }
    ],
    explanation: 'Budaya berbagi pengetahuan (knowledge sharing) memperkuat kapabilitas kolektif dalam jejaring tim.'
  },
  {
    id: 'tkp-jk-16',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Pihak kampus atau komunitas lokal mengajak unit kerja Anda berkolaborasi menyelenggarakan sosialisasi literasi publik, namun jadwal tim Anda cukup padat. Tindakan Anda adalah...',
    options: [
      { text: 'Berkoordinasi dengan atasan dan mitra untuk memetakan peran yang realistis, seperti berbagi sesi pembicara atau menyediakan materi edukasi terstruktur', score: 5 },
      { text: 'Mengusulkan penjadwalan ulang kegiatan kolaborasi pada bulan berikutnya yang lebih longgar', score: 4 },
      { text: 'Menyarankan mitra tersebut menghubungi unit kehumasan pusat secara langsung', score: 3 },
      { text: 'Menolak tawaran kerja sama sejak awal tanpa meninjau peluang pembagian peran', score: 2 },
      { text: 'Mengabaikan surat ajakan kolaborasi hingga tanggal acara terlewat', score: 1 }
    ],
    explanation: 'Membangun kemitraan eksternal secara strategis memperluas dampak program instansi.'
  },
  {
    id: 'tkp-jk-17',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Dalam pengerjaan laporan gabungan antarunit, bagian dari unit lain terlambat dikirim dua hari sebelum batas waktu sehingga berisiko menunda pengumpulan akhir. Langkah terbaik Anda adalah...',
    options: [
      { text: 'Menghubungi narahubung unit tersebut secara komunikatif untuk menanyakan kendala, menawarkan bantuan penyelarasan format data, dan menyepakati jadwal kirim pasti', score: 5 },
      { text: 'Mengirimkan pengingat tertulis resmi sambil menyusun kerangka laporan yang belum terisi', score: 4 },
      { text: 'Menyiapkan seluruh bagian unit Anda lalu menunggu data unit lain masuk', score: 3 },
      { text: 'Langsung melaporkan keterlambatan unit tersebut kepada pimpinan tinggi tanpa konfirmasi dahulu', score: 2 },
      { text: 'Mengumpulkan laporan tanpa memasukkan data unit lain dan tanpa memberitahu mereka', score: 1 }
    ],
    explanation: 'Komunikasi kolaboratif yang solutif mencegah saling menyalahkan dan menjaga target bersama tetap tercapai.'
  },
  {
    id: 'tkp-jk-18',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Sebagai ketua panitia kegiatan gabungan yang melibatkan anggota dari berbagai subbagian, cara Anda memastikan seluruh anggota merasa terlibat dan bertanggung jawab adalah...',
    options: [
      { text: 'Melibatkan seluruh anggota sejak tahap perencanaan, membagi tugas secara proporsional sesuai keahlian, serta memberi ruang evaluasi bersama secara rutin', score: 5 },
      { text: 'Menyusun pembagian seksi yang rapi lalu memantau perkembangan tiap minggu lewat rapat singkat', score: 4 },
      { text: 'Memberikan arahan tertulis rinci kepada tiap anggota tanpa banyak rapat koordinasi', score: 3 },
      { text: 'Menangani sebagian besar pekerjaan inti sendirian bersama dua orang terdekat agar cepat selesai', score: 2 },
      { text: 'Menunjuk langsung anggota tanpa menjelaskan tujuan dan alur besar kegiatan', score: 1 }
    ],
    explanation: 'Kepemimpinan partisipatif menumbuhkan rasa memiliki dan memperkokoh sinergi lintas subbagian.'
  },
  {
    id: 'tkp-jk-19',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Seorang rekan dari divisi berbeda yang sebelumnya pernah Anda bantu dalam penyusunan data kini menghadapi kesalahan teknis mendesak menjelang audit. Sikap Anda adalah...',
    options: [
      { text: 'Meluangkan waktu sejenak untuk membantu mendiagnosis letak kesalahan data bersama rekan tersebut tanpa mengabaikan prioritas tugas utama Anda', score: 5 },
      { text: 'Memberikan panduan tertulis langkah perbaikan yang pernah Anda terapkan sebelumnya', score: 4 },
      { text: 'Menyarankannya menghubungi tim pengelola aplikasi agar ditangani secara teknis', score: 3 },
      { text: 'Menolak membantu karena proyek tersebut merupakan tanggung jawab divisinya sendiri', score: 2 },
      { text: 'Menjadikannya bahan sindiran di grup kerja lintas divisi', score: 1 }
    ],
    explanation: 'Saling dukung lintas divisi membangun jejaring kerja yang kuat dan budaya kerja saling percaya.'
  },
  {
    id: 'tkp-jk-20',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Saat melakukan koordinasi proyek jarak jauh bersama mitra di beberapa kabupaten, sering terjadi salah tafsir mengenai status kemajuan pekerjaan masing-masing pihak. Solusi kolaboratif Anda adalah...',
    options: [
      { text: 'Membuat papan pelacakan status bersama yang diperbarui rutin serta mengadakan check-in singkat terjadwal untuk menyamakan pemahaman tiap pekan', score: 5 },
      { text: 'Meminta setiap mitra mengirim laporan tertulis setiap Jumat sore melalui surel', score: 4 },
      { text: 'Menghubungi masing-masing mitra melalui telepon secara terpisah bila ada yang tertinggal', score: 3 },
      { text: 'Membiarkan tiap kabupaten bekerja sesuai jadwal masing-masing hingga akhir bulan', score: 2 },
      { text: 'Menghentikan komunikasi daring dan menuntut rapat tatap muka setiap dua hari sekali', score: 1 }
    ],
    explanation: 'Transparansi informasi dan ritme koordinasi teratur menjaga keselarasan kerja tim jarak jauh.'
  },
  {
    id: 'tkp-jk-21',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Keberhasilan program kerja tim Anda dipuji oleh pimpinan dalam rapat besar, padahal gagasan kuncinya berasal dari kontribusi salah satu anggota junior yang pendiam. Sikap Anda saat menyampaikan sambutan adalah...',
    options: [
      { text: 'Mengakui secara terbuka kontribusi seluruh tim serta menyebutkan secara khusus peran gagasan rekan junior tersebut sebagai bentuk apresiasi', score: 5 },
      { text: 'Menyampaikan terima kasih atas nama tim tanpa menonjolkan diri sendiri', score: 4 },
      { text: 'Menerima pujian tersebut lalu mengucapkan terima kasih kepada anggota junior secara pribadi setelah rapat', score: 3 },
      { text: 'Menekankan peran Anda dalam memimpin rapat penyusunan ide tim', score: 2 },
      { text: 'Mengklaim gagasan tersebut sepenuhnya sebagai inisiatif pribadi di hadapan pimpinan', score: 1 }
    ],
    explanation: 'Memberikan kredit kepada rekan yang berkontribusi membangun rasa saling percaya dan motivasi kolaborasi jangka panjang.'
  },
  {
    id: 'tkp-jk-22',
    category: 'TKP',
    subtopic: 'Jejaring Kerja',
    prompt: 'Untuk mempercepat pertukaran informasi saat terjadi perubahan kebijakan layanan daerah, cara terbaik Anda menjaga hubungan baik dengan rekan instansi vertikal maupun pemda terkait adalah...',
    options: [
      { text: 'Memelihara komunikasi profesional secara berkala, memperbarui kontak narahubung resmi, dan sigap merespons permintaan konfirmasi data sesuai kewenangan', score: 5 },
      { text: 'Berkomunikasi secara aktif setiap kali ada kegiatan bersama atau rapat koordinasi tahunan', score: 4 },
      { text: 'Mengirimkan surat permohonan data hanya ketika dibutuhkan mendesak oleh pimpinan', score: 3 },
      { text: 'Mengandalkan perkenalan informal tanpa mendokumentasikan jalur koordinasi resmi', score: 2 },
      { text: 'Membatasi komunikasi dengan instansi lain agar tidak menambah beban koordinasi', score: 1 }
    ],
    explanation: 'Jejaring antarinstansi perlu dirawat secara konsisten dan profesional agar koordinasi berjalan cepat saat dibutuhkan.'
  },

  // ===================== 5B. ADAPTASI TIK TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-tik-12',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Anda menerima surat elektronik yang tampak berasal dari bagian kepegawaian berisi permintaan segera memperbarui kata sandi portal ASN melalui tautan beralamat domain tidak resmi. Tindakan Anda adalah...',
    options: [
      { text: 'Tidak mengklik tautan tersebut, memverifikasi langsung melalui kanal resmi kepegawaian/IT, dan melaporkan indikasi phishing agar rekan lain ikut waspada', score: 5 },
      { text: 'Menghapus pesan tersebut dan langsung mengecek portal resmi instansi dengan mengetik alamatnya sendiri', score: 4 },
      { text: 'Menanyakan kepada teman sebelah meja apakah mereka juga menerima pesan serupa', score: 3 },
      { text: 'Membuka tautan tersebut sebentar untuk melihat apakah tampilannya mirip portal resmi', score: 2 },
      { text: 'Langsung memasukkan username dan kata sandi karena takut akun kepegawaian terblokir', score: 1 }
    ],
    explanation: 'Kewaspadaan terhadap rekayasa sosial (phishing) dan pelaporan ke tim keamanan siber melindungi sistem kepegawaian instansi.'
  },
  {
    id: 'tkp-tik-13',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Unit kerja Anda masih mengolah ribuan baris rekapitulasi survei secara manual satu per satu sehingga sering memakan waktu berhari-hari dan rawan salah ketik. Langkah adaptif Anda adalah...',
    options: [
      { text: 'Membuat templat rumus otomatis atau dasbor validasi data yang mudah dipakai tim serta mendokumentasikan cara penggunaannya agar proses rekap jauh lebih cepat dan akurat', score: 5 },
      { text: 'Mengusulkan kepada pimpinan pengadaan perangkat lunak pengolahan data baru yang lebih canggih', score: 4 },
      { text: 'Menggunakan rumus otomatis pada file kerja pribadi Anda agar bagian Anda selesai lebih cepat', score: 3 },
      { text: 'Memperbanyak jumlah pegawai yang bertugas memeriksa ulang data secara manual', score: 2 },
      { text: 'Tetap mempertahankan cara manual karena sudah terbiasa dilakukan setiap bulan', score: 1 }
    ],
    explanation: 'Pemanfaatan teknologi sederhana yang dibagikan ke tim meningkatkan efisiensi dan akurasi kerja organisasi.'
  },
  {
    id: 'tkp-tik-14',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Kebijakan terbaru mewajibkan pengaktifan autentikasi dua faktor (2FA) dan perubahan kata sandi berkala pada seluruh aplikasi kerja, yang menurut beberapa rekan terasa merepotkan. Sikap Anda adalah...',
    options: [
      { text: 'Segera mengaktifkan 2FA sesuai standar keamanan, menjelaskan manfaat perlindungan data kepada rekan kerja, dan membantu rekan yang kesulitan mengaturnya', score: 5 },
      { text: 'Langsung mengaktifkan fitur keamanan tersebut pada seluruh akun dinas yang Anda gunakan', score: 4 },
      { text: 'Mengaktifkan 2FA hanya pada aplikasi yang paling sering dibuka setiap hari', score: 3 },
      { text: 'Menunda pengaktifan sampai sistem benar-benar mengunci akses masuk Anda', score: 2 },
      { text: 'Menggunakan satu kata sandi yang sama dan sangat sederhana di semua aplikasi agar mudah diingat', score: 1 }
    ],
    explanation: 'Kepatuhan terhadap kontrol keamanan siber seperti 2FA dan manajemen sandi yang kuat adalah kunci adaptasi TIK yang aman.'
  },
  {
    id: 'tkp-tik-15',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Instansi berencana memindahkan pengarsipan surat keluar-masuk dari lemari kertas ke sistem tata naskah dinas elektronik (TNDE). Sebagai pegawai muda di unit tersebut, peran Anda adalah...',
    options: [
      { text: 'Mempelajari alur TNDE secara menyeluruh, membantu menata skema penamaan berkas digital tim, dan mendampingi rekan senior saat masa transisi', score: 5 },
      { text: 'Menjadi peserta aktif dalam sosialisasi TNDE dan mulai mengunggah surat unit secara tertib', score: 4 },
      { text: 'Menggunakan sistem TNDE untuk surat baru saja sementara arsip lama dibiarkan menumpuk', score: 3 },
      { text: 'Tetap mencetak seluruh surat elektronik karena kurang percaya pada penyimpanan server', score: 2 },
      { text: 'Menunggu hingga sistem fisik benar-benar dihapus baru belajar membuka aplikasi TNDE', score: 1 }
    ],
    explanation: 'Mendukung transisi sistem elektronik sekaligus membantu rekan beradaptasi mempercepat keberhasilan digitalisasi arsip.'
  },
  {
    id: 'tkp-tik-16',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat bekerja dari luar kantor menggunakan jaringan Wi-Fi publik di ruang terbuka, Anda perlu mengakses sistem pelaporan internal yang memuat data sensitif instansi. Langkah aman yang Anda lakukan adalah...',
    options: [
      { text: 'Menggunakan koneksi aman seperti tethering pribadi atau VPN resmi instansi sebelum masuk ke sistem dan memastikan keluar (logout) setelah selesai', score: 5 },
      { text: 'Menghindari transaksi data sensitif di Wi-Fi publik dan menundanya hingga terhubung jaringan aman kantor/pribadi', score: 4 },
      { text: 'Tetap membuka sistem lewat Wi-Fi publik asalkan menggunakan mode penyamaran browser', score: 3 },
      { text: 'Menyimpan kata sandi akun dinas di browser perangkat pinjaman agar lebih praktis', score: 2 },
      { text: 'Mengirimkan file data sensitif melalui jaringan Wi-Fi terbuka tanpa enkripsi apa pun', score: 1 }
    ],
    explanation: 'Menghindari jaringan publik tak terenkripsi dan memakai koneksi aman resmi melindungi kerahasiaan data instansi.'
  },
  {
    id: 'tkp-tik-17',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Dalam memanfaatkan teknologi kecerdasan buatan (AI) atau alat otomasi untuk membantu menyusun kerangka naskah informasi publik, sikap kerja yang paling tepat adalah...',
    options: [
      { text: 'Memanfaatkannya secara bijak untuk mempercepat draf awal tanpa memasukkan data rahasia negara, lalu selalu memverifikasi fakta, akurasi hukum, dan tata bahasanya sebelum diterbitkan', score: 5 },
      { text: 'Menggunakan alat tersebut hanya untuk merapikan struktur kalimat dari naskah non-rahasia yang sudah Anda verifikasi', score: 4 },
      { text: 'Menolak mengenal alat teknologi baru apa pun karena khawatir terjadi kesalahan otomatis', score: 3 },
      { text: 'Mengunggah dokumen internal rahasia kantor ke layanan publik daring untuk diringkas secara instan', score: 2 },
      { text: 'Menyalin mentah seluruh hasil keluaran AI ke dokumen resmi tanpa memeriksa kebenaran isi maupun sumbernya', score: 1 }
    ],
    explanation: 'Adaptasi teknologi modern menuntut pemanfaatan produktif yang tetap diimbangi keamanan data dan verifikasi faktual manusia.'
  },
  {
    id: 'tkp-tik-18',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Saat memandu rapat koordinasi daring yang dihadiri peserta dari puluhan daerah dengan kualitas koneksi internet beragam, langkah agar rapat berlangsung efektif adalah...',
    options: [
      { text: 'Membagikan bahan paparan lebih awal dalam ukuran ringan, menyiapkan notula kolaboratif secara langsung, dan memberi opsi pertanyaan lewat chat bila audio peserta terkendala', score: 5 },
      { text: 'Memulai rapat tepat waktu dan mematikan kamera peserta bila jaringan mulai terasa lambat', score: 4 },
      { text: 'Mengirimkan rekaman video rapat beresolusi tinggi setelah acara selesai', score: 3 },
      { text: 'Mewajibkan seluruh peserta menyalakan kamera resolusi penuh selama dua jam tanpa jeda', score: 2 },
      { text: 'Membatalkan rapat segera jika ada dua peserta yang mengalami gangguan suara sesaat', score: 1 }
    ],
    explanation: 'Pengelolaan rapat virtual yang inklusif terhadap kondisi jaringan peserta memastikan kolaborasi digital tetap produktif.'
  },
  {
    id: 'tkp-tik-19',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Anda menemukan bahwa sistem informasi layanan yang baru dirilis ternyata memiliki kendala tampilan tidak rapi saat dibuka dari layar ponsel warga. Tindakan Anda adalah...',
    options: [
      { text: 'Mendokumentasikan tangkapan layar kendala beserta jenis perangkatnya lalu menyampaikannya kepada tim pengembang agar segera diperbaiki demi kenyamanan pengguna', score: 5 },
      { text: 'Melaporkan masalah tampilan tersebut secara lisan saat bertemu tim IT kantor', score: 4 },
      { text: 'Membuat imbauan sementara agar masyarakat mengakses sistem menggunakan komputer desktop saja', score: 3 },
      { text: 'Menunggu hingga warga ramai mengeluh di media sosial baru melaporkannya', score: 2 },
      { text: 'Membiarkannya karena bukan tugas Anda mengembangkan tampilan aplikasi', score: 1 }
    ],
    explanation: 'Laporan bug yang jelas dan proaktif membantu tim teknis mempercepat peningkatan mutu layanan digital.'
  },
  {
    id: 'tkp-tik-20',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Untuk mencegah hilangnya data penting pekerjaan apabila komputer meja kantor tiba-tiba rusak atau terkena pemadaman listrik, kebiasaan kerja digital yang paling baik adalah...',
    options: [
      { text: 'Menerapkan pencadangan data berkala ke penyimpanan cloud resmi instansi atau media cadangan terenkripsi sesuai SOP keamanan informasi', score: 5 },
      { text: 'Menyalin file penting secara manual ke flashdisk pribadi di akhir minggu kerja', score: 4 },
      { text: 'Menyimpan file penting hanya di satu folder desktop komputer kantor agar mudah ditemukan', score: 3 },
      { text: 'Mengirimkan dokumen kerja rahasia ke akun media sosial pribadi sebagai cadangan', score: 2 },
      { text: 'Tidak pernah mencadangkan data karena menganggap perangkat keras kantor pasti selalu aman', score: 1 }
    ],
    explanation: 'Kebiasaan backup teratur ke sarana resmi yang aman menjaga keberlanjutan kerja organisasi saat insiden perangkat terjadi.'
  },
  {
    id: 'tkp-tik-21',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Ketika terjadi gangguan sementara pada salah satu menu aplikasi pelayanan yang baru diperbarui sehingga antrean pengguna menumpuk, sikap Anda sebagai operator layanan adalah...',
    options: [
      { text: 'Mencatat pesan error secara akurat untuk diteruskan ke tim IT, memantau perkembangan perbaikan, dan menggunakan alur cadangan resmi agar layanan tetap jalan', score: 5 },
      { text: 'Menghubungi helpdesk IT dan menginformasikan estimasi pemulihan kepada pemohon', score: 4 },
      { text: 'Mencoba memulai ulang komputer berkali-kali tanpa melaporkan masalah ke pihak teknis', score: 3 },
      { text: 'Mengeluhkan pembaruan sistem kepada masyarakat di depan loket', score: 2 },
      { text: 'Menutup aplikasi dan menunggu tim IT datang sendiri memeriksa loket', score: 1 }
    ],
    explanation: 'Kombinasi pelaporan kendala yang presisi dan aktivasi prosedur darurat mencerminkan literasi TIK operasional yang matang.'
  },
  {
    id: 'tkp-tik-22',
    category: 'TKP',
    subtopic: 'Adaptasi TIK',
    prompt: 'Atasan meminta Anda merangkum tren pengaduan masyarakat dalam enam bulan terakhir agar pimpinan mudah membaca jenis masalah terbanyak di tiap wilayah. Cara penyajian paling efektif adalah...',
    options: [
      { text: 'Mengelompokkan data pengaduan secara rapi berdasarkan kategori dan wilayah dalam spreadsheet atau dasbor grafik interaktif disertai poin kesimpulan utama', score: 5 },
      { text: 'Membuat tabel ringkasan persentase kategori masalah pada dokumen presentasi', score: 4 },
      { text: 'Mengirimkan file mentah seluruh ribuan baris pengaduan dalam format teks biasa', score: 3 },
      { text: 'Mencetak seluruh tangkapan layar keluhan lalu menyusunnya dalam map kertas tebal', score: 2 },
      { text: 'Menyampaikan perkiraan tren secara lisan tanpa dukungan olahan data digital', score: 1 }
    ],
    explanation: 'Kemampuan mengolah data mentah menjadi visualisasi ringkas mempercepat pengambilan keputusan pimpinan.'
  },

  // ===================== 6B. ANTI RADIKALISME TAMBAHAN (11 Soal) =====================
  {
    id: 'tkp-ar-12',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang rekan kerja baru sering menyebarkan pamflet digital yang menyatakan bahwa mematuhi hukum nasional dan hormat bendera bertentangan dengan ajaran kebenaran mutlak versinya. Sikap terbaik Anda adalah...',
    options: [
      { text: 'Mengajak berdiskusi santun berbasis konstitusi dan nilai moderasi untuk meluruskan kekeliruan, serta melaporkan pola penyebaran paham anti-Pancasila ke atasan/tim pembinaan bila terus berlanjut', score: 5 },
      { text: 'Menyampaikan secara tegas namun tenang bahwa setiap ASN terikat sumpah setia kepada Pancasila, UUD 1945, dan NKRI', score: 4 },
      { text: 'Mengingatkan di grup kerja agar tidak membagikan materi bernuansa penolakan terhadap simbol negara', score: 3 },
      { text: 'Menghindari berkomunikasi dengan rekan tersebut agar tidak terpengaruh ajakannya', score: 2 },
      { text: 'Ikut membagikan pamflet tersebut di grup keluarga untuk menanyakan pendapat kerabat', score: 1 }
    ],
    explanation: 'ASN wajib menjaga komitmen ideologis pada Pancasila dan NKRI secara persuasif sekaligus tegas menindaklanjuti penyebaran paham anti-konstitusi.'
  },
  {
    id: 'tkp-ar-13',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Saat berdiskusi di ruang publik kantor, muncul perdebatan panas yang mulai mengarah pada pelabelan negatif dan pengucilan terhadap kelompok minoritas tertentu. Tindakan Anda untuk meredamnya adalah...',
    options: [
      { text: 'Mengambil peran menengahi diskusi secara objektif, mengingatkan pentingnya saling menghormati martabat sesama warga, dan mengembalikan pembicaraan ke topik kerja profesional', score: 5 },
      { text: 'Mengingatkan rekan-rekan agar tidak menggeneralisasi sifat buruk kepada suatu kelompok suku atau agama', score: 4 },
      { text: 'Mengalihkan topik pembicaraan secara halus ke agenda rapat berikutnya', score: 3 },
      { text: 'Pergi meninggalkan ruangan tanpa berkata apa-apa agar tidak ikut berdebat', score: 2 },
      { text: 'Ikut melontarkan stereotip kelompok tersebut agar diterima oleh pihak yang paling vokal', score: 1 }
    ],
    explanation: 'Sikap aktif menolak ujaran intoleran dan stereotip mencegah tumbuhnya bibit konflik sosial di tempat kerja.'
  },
  {
    id: 'tkp-ar-14',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda melihat remaja di lingkungan tempat tinggal Anda mulai tertarik mengikuti ajakan forum daring tertutup yang mengampanyekan pembenaran aksi kekerasan sebagai solusi perubahan sosial. Langkah bijak Anda adalah...',
    options: [
      { text: 'Berdialog dengan orang tua remaja dan tokoh masyarakat setempat secara hati-hati untuk memberikan pendampingan literasi kritis serta berkonsultasi dengan pihak berwenang bila ada indikasi perekrutan jaringan ekstremis', score: 5 },
      { text: 'Mengajak remaja tersebut berdiskusi santai mengenai bahaya informasi sepihak dan pentingnya cara damai dalam bermasyarakat', score: 4 },
      { text: 'Memberitahu ketua RT setempat agar memperhatikan pergaulan pemuda di lingkungan', score: 3 },
      { text: 'Mengawasi aktivitasnya dari jauh tanpa mengambil tindakan pencegahan apa pun', score: 2 },
      { text: 'Memaki remaja tersebut di depan umum agar langsung berhenti membuka forum tersebut', score: 1 }
    ],
    explanation: 'Pencegahan radikalisme pada generasi muda efektif dilakukan lewat pendekatan persuasif keluarga, komunitas, dan deteksi dini ke otoritas terkait.'
  },
  {
    id: 'tkp-ar-15',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam memilih materi ceramah keagamaan atau pembinaan mental bulanan di kantor, Anda dimintai saran panitia agar kegiatan tersebut memperkuat persatuan pegawai. Usulan terbaik Anda adalah...',
    options: [
      { text: 'Memilih narasumber berwawasan moderat, menyejukkan, menjunjung nilai toleransi antarumat, dan menyelaraskan etos kerja dengan semangat kebangsaan', score: 5 },
      { text: 'Memastikan tema kegiatan menekankan etika kerja, kejujuran, dan kerukunan antarpegawai', score: 4 },
      { text: 'Menyerahkan daftar nama pembicara yang biasa diundang kantor pada tahun-tahun sebelumnya', score: 3 },
      { text: 'Mengusulkan acara ditiadakan saja agar tidak memicu perbedaan pandangan apa pun', score: 2 },
      { text: 'Mengundang pembicara yang gemar menyerang pandangan kelompok lain demi memancing perhatian peserta', score: 1 }
    ],
    explanation: 'Kurasi narasumber yang moderat dan inklusif membentengi lingkungan instansi dari penyusupan narasi intoleran.'
  },
  {
    id: 'tkp-ar-16',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Seorang pemohon layanan meminta agar permohonannya hanya dilayani oleh petugas yang memiliki keyakinan sama dengannya sambil merendahkan petugas loket lain yang berbeda latar belakang. Sikap Anda adalah...',
    options: [
      { text: 'Menolak permintaan diskriminatif tersebut secara santun namun tegas, menjelaskan bahwa seluruh petugas melayani secara profesional dan setara tanpa membedakan SARA', score: 5 },
      { text: 'Tetap melayani pemohon dengan profesional sambil menegaskan bahwa seluruh petugas memiliki kompetensi yang sama', score: 4 },
      { text: 'Mengalihkan pemohon ke petugas penyelia agar dijelaskan ketentuan standar pelayanan publik', score: 3 },
      { text: 'Menuruti permintaan pemohon dengan segera menukar petugas loket demi menghindari perdebatan', score: 2 },
      { text: 'Mengusir pemohon keluar ruangan dengan nada suara keras dan emosional', score: 1 }
    ],
    explanation: 'Pelayanan publik harus berdiri tegak di atas prinsip kesetaraan dan tidak tunduk pada tuntutan diskriminasi berbasis SARA.'
  },
  {
    id: 'tkp-ar-17',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Anda menemukan tautan situs penggalangan dana daring berkedok bantuan sosial yang setelah dicek ternyata tidak memiliki izin resmi dan terindikasi terafiliasi dengan kelompok penyebar kekerasan. Tindakan Anda adalah...',
    options: [
      { text: 'Tidak menyalurkan maupun menyebarkan tautan tersebut, mengedukasi rekan agar hanya berdonasi lewat lembaga resmi terverifikasi, dan melaporkannya ke kanal pelaporan pemerintah', score: 5 },
      { text: 'Melaporkan situs mencurigakan tersebut melalui fitur pelaporan konten dan memperingatkan grup kerja', score: 4 },
      { text: 'Menghapus pesan berisi tautan tersebut dari ponsel Anda dan tidak ikut berdonasi', score: 3 },
      { text: 'Menyumbang sedikit saja karena berniat membantu aspek kemanusiaannya tanpa mengecek legalitas', score: 2 },
      { text: 'Membagikan tautan tersebut ke banyak grup karena judul ajakannya terlihat menyentuh', score: 1 }
    ],
    explanation: 'Kehati-hatian memverifikasi legalitas penyaluran donasi mencegah keterlibatan tidak sengaja dalam pendanaan kelompok ekstrem.'
  },
  {
    id: 'tkp-ar-18',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Ketika masyarakat di sekitar wilayah kerja terprovokasi oleh isu hoaks penodaan tempat ibadah hingga nyaris memicu aksi massa, kontribusi paling konstruktif yang dapat Anda lakukan sesuai kapasitas adalah...',
    options: [
      { text: 'Membantu menyebarkan klarifikasi fakta terverifikasi dari tokoh masyarakat dan aparat berwenang sekaligus mengajak warga menahan diri tidak main hakim sendiri', score: 5 },
      { text: 'Menghubungi tokoh lintas agama atau aparat setempat untuk mengabarkan situasi agar segera dimediasi', score: 4 },
      { text: 'Mengingatkan keluarga dan tetangga terdekat agar tetap tenang dan tidak terpancing provokasi', score: 3 },
      { text: 'Mengunci pintu rumah dan memantau keributan dari media sosial tanpa mencari info resmi', score: 2 },
      { text: 'Ikut merekam video provokatif di lokasi dan mengunggahnya dengan keterangan memanasi situasi', score: 1 }
    ],
    explanation: 'Meredam hoaks dengan klarifikasi resmi dan menolak aksi main hakim sendiri menjaga keamanan serta kerukunan sosial.'
  },
  {
    id: 'tkp-ar-19',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Dalam sebuah pelatihan kebangsaan, sebagian peserta berpendapat bahwa di era globalisasi, nilai-nilai Pancasila sudah tidak lagi relevan dan boleh diganti dengan ideologi lain. Sikap argumentatif Anda adalah...',
    options: [
      { text: 'Menyampaikan argumen terbuka yang santun dan berbasis fakta sejarah bahwa Pancasila justru bersifat terbuka terhadap kemajuan zaman sambil tetap menjaga persatuan bangsa yang majemuk', score: 5 },
      { text: 'Menjelaskan bahwa Pancasila adalah konsensus final pendiri bangsa yang menjadi dasar konstitusi negara', score: 4 },
      { text: 'Menyerahkan penjelasan konseptual kepada fasilitator pelatihan agar tidak berdebat', score: 3 },
      { text: 'Mengkritik keras peserta tersebut sebagai pihak yang tidak memahami sejarah sama sekali', score: 2 },
      { text: 'Mengiyakan pendapat tersebut agar diskusi terasa santai dan tidak berlawanan', score: 1 }
    ],
    explanation: 'Keyakinan terhadap Pancasila perlu dibela melalui dialog rasional dan kontekstual, bukan sikap apatis maupun agresif.'
  },
  {
    id: 'tkp-ar-20',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Rekan kerja di sebelah Anda tiba-tiba bersikap eksklusif, menolak bekerja sama dalam tim proyek dengan alasan tidak ingin berinteraksi dengan rekan lain yang berbeda latar belakang keyakinan. Sebagai rekan satu tim, tindakan Anda adalah...',
    options: [
      { text: 'Mengajak berdialog secara pribadi untuk mengingatkan etika profesional ASN yang bekerja inklusif melayani semua pihak, dan berkonsultasi dengan atasan bila penolakan terus menghambat tugas', score: 5 },
      { text: 'Menegaskan bahwa pembagian tim kerja murni didasarkan pada kompetensi tugas dan bukan latar belakang pribadi', score: 4 },
      { text: 'Mengambil alih komunikasi penghubung agar pekerjaan tim tetap selesai sementara waktu', score: 3 },
      { text: 'Memaklumi sikapnya dengan memintanya bekerja terpisah di pojok ruangan', score: 2 },
      { text: 'Mengikuti sikap eksklusifnya dan ikut membatasi pergaulan di kantor', score: 1 }
    ],
    explanation: 'Sikap intoleran di tempat kerja harus diluruskan secara persuasif dan tegas agar nilai profesionalisme serta persatuan terjaga.'
  },
  {
    id: 'tkp-ar-21',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Jika Anda melihat tayangan video pendek di media sosial yang mengagungkan aksi teror atau perusakan fasilitas publik dengan musik heroik untuk memengaruhi anak muda, tindakan literasi digital Anda adalah...',
    options: [
      { text: 'Melaporkan konten tersebut ke fitur moderasi platform dan Kementerian Komunikasi dan Digital agar ditindak, serta tidak ikut menyebarluaskannya', score: 5 },
      { text: 'Menggunakan fitur laporkan konten berbahaya pada aplikasi media sosial dan menutup tayangan tersebut', score: 4 },
      { text: 'Langsung menggulir melewati video tersebut tanpa berinteraksi apa pun', score: 3 },
      { text: 'Menuliskan komentar perdebatan panjang sehingga algoritma makin menyebarkan video tersebut', score: 2 },
      { text: 'Membagikannya ke grup teman dengan keterangan menonton aksi nekat yang viral', score: 1 }
    ],
    explanation: 'Melaporkan konten propaganda kekerasan tanpa memviralkannya memutus rantai penyebaran radikalisme digital.'
  },
  {
    id: 'tkp-ar-22',
    category: 'TKP',
    subtopic: 'Anti Radikalisme',
    prompt: 'Menurut Anda, pendekatan paling tepat yang harus dilakukan instansi pemerintah untuk menjaga ketahanan pegawai dari paparan paham ekstremisme dan intoleransi adalah...',
    options: [
      { text: 'Membangun dialog internal yang sehat, keteladanan pimpinan dalam sikap adil dan moderat, penguatan wawasan kebangsaan kontekstual, serta sistem deteksi dini yang humanis', score: 5 },
      { text: 'Mengadakan seminar kebangsaan dan penguatan kode etik ASN secara berkala bagi seluruh pegawai', score: 4 },
      { text: 'Membuat pakta integritas tertulis yang ditandatangani ulang setiap awal tahun', score: 3 },
      { text: 'Memantau seluruh percakapan pribadi pegawai tanpa diimbangi pembinaan dialog', score: 2 },
      { text: 'Membiarkan dinamika ideologi pegawai tanpa arahan nilai organisasi sama sekali', score: 1 }
    ],
    explanation: 'Pencegahan radikalisme yang berkelanjutan memadukan keteladanan, dialog terbuka, literasi kebangsaan, dan pengawasan proporsional.'
  }
];
