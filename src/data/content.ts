import type {
  AudienceRole,
  CurriculumBookMapping,
  CurriculumPillar,
  FaqItem,
  HeroStat,
  NavItem,
  PenColorOption,
  RoleBenefit,
  SemesterSchedule,
  SpecRow,
  SubjectDetail,
  SubjectKey,
} from '../types/worksheet';

export const EXTERNAL_LINKS = {
  freeLynk: 'https://lynk.id/kangmasis/9v3e72j46p2m',
  fullLynk: 'https://lynk.id/kangmasis/6lg2won3pjl1',
  googlePlayBooks: 'https://play.google.com/store/books/details?id=Ik01EgAAQBAJ',
  mociPdf: 'https://mocipdf.isparmo.com',
  whatsappBase: 'https://wa.me/628121083060',
  whatsappFreeRequest:
    'https://wa.me/628121083060?text=Halo%20Pak%20Isparmo%2C%20saya%20mau%20minta%20Edisi%20Gratis%2062%20Halaman%20Worksheet%20Moci%20Kelas%201%20SD',
  email: 'mailto:mail@isparmo.com',
} as const;

export const CONTACT_INFO = {
  author: 'ISPARMO',
  brandName: 'Belajar Bersama Moci',
  whatsappDisplay: '0812 108 3060',
  whatsappRaw: '08121083060',
  emailDisplay: 'mail@isparmo.com',
} as const;

export const ASSET_IMAGES = {
  coverFull: './images/cover-full.jpg?v=2',
  coverFree: './images/cover-free.jpg?v=2',
  previewMtk: './images/preview-mtk.jpg?v=2',
  previewBindo: './images/preview-bindo.jpg?v=2',
  previewPancasila: './images/preview-pancasila.jpg?v=2',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Kurikulum', href: '#kurikulum' },
  { label: 'Intip Isi 16 pt', href: '#intip-isi' },
  { label: 'MociPDF', href: '#mocipdf' },
  { label: 'Pilihan Paket', href: '#paket' },
];

export const HERO_STATS: HeroStat[] = [
  { value: '374 Hal', label: '20 Bab · 3 Mapel + Kunci' },
  { value: '16 pt', label: 'Huruf Besar Ramah Mata' },
  { value: 'Fase A', label: 'Acuan Buku Kemendikbud' },
  { value: 'MociPDF', label: 'Coret di HP/Tablet Gratis' },
];

export const ROLE_BENEFITS: Record<AudienceRole, RoleBenefit[]> = {
  ortu: [
    {
      id: 'ortu-font',
      icon: 'eye',
      title: 'Huruf Besar 16 pt, Anak Tidak Cepat Lelah',
      desc: 'Teks soal seragam 16 pt yang lapang dan bersih (tanpa header atas yang mengganggu fokus) sehingga anak kelas 1 lebih percaya diri membaca soal sendiri.',
    },
    {
      id: 'ortu-tablet',
      icon: 'tablet',
      title: 'Tanpa Printer? Coret Langsung di Tablet',
      desc: 'Buka file PDF di mocipdf.isparmo.com. Anak bisa langsung mencoret, melingkari, atau mengetik jawaban tanpa keluar biaya cetak.',
    },
    {
      id: 'ortu-routine',
      icon: 'clock',
      title: 'Cukup 1–2 Halaman Sehari, Kunci Jawaban 16 pt',
      desc: 'Cukup 10–15 menit sehari lengkap dengan Petunjuk Orang Tua, Bintang Belajarku, dan 37 halaman Kunci Jawaban teks besar 16 pt yang nomor halamannya tersinkron otomatis.',
    },
  ],
  guru: [
    {
      id: 'guru-ecoprint',
      icon: 'printer',
      title: 'Format Eco-Print A4 Hemat Tinta Sekolah',
      desc: 'Desain latar putih bersih dengan ilustrasi orisinal ramah cetak menghasilkan fotokopi dan cetakan hitam-putih yang tajam tanpa boros toner.',
    },
    {
      id: 'guru-lkpd',
      icon: 'layers',
      title: 'Siap Pakai untuk LKPD, PR & Uji Kemampuan',
      desc: 'Tersedia 374 halaman (20 bab lengkap) untuk Semester 1 & 2 selaras buku Kemendikbudristek & BPIP, dilengkapi Uji Kemampuan Moci dan panduan skor (Benar × 10) di akhir setiap bab.',
    },
    {
      id: 'guru-projector',
      icon: 'monitor',
      title: 'Interaktif di Proyektor Kelas via MociPDF',
      desc: 'Guru bisa menampilkan lembar PDF di layar proyektor lewat mocipdf.isparmo.com lalu membahas dan mencoret soal bersama siswa.',
    },
  ],
};

export const CURRICULUM_PILLARS: CurriculumPillar[] = [
  {
    number: '01',
    title: 'Rujukan Langsung Halaman Buku Siswa',
    desc: 'Setiap subbagian kegiatan mencantumkan penanda "Buku Siswa hlm. ..." serta Tujuan Pembelajaran & Peta Belajarku di awal bab agar latihan di rumah nyambung persis dengan pelajaran sekolah.',
  },
  {
    number: '02',
    title: 'Mengacu Capaian Pembelajaran (CP) Fase A',
    desc: 'Dilengkapi Pojok Info / Kotak Moci, Bahas Bahasa, Tantangan Moci, dan teks besar 16 pt yang dirancang khusus untuk fase transisi TK ke SD kelas 1 agar anak paham konsep.',
  },
  {
    number: '03',
    title: 'Terstruktur 1 Tahun Ajaran + Evaluasi Bab',
    desc: 'Mencakup 20 bab penuh lengkap dengan Saran Jadwal Belajar Semester 1 & 2, halaman Ayo Berkarya, Jurnal Membacaku, Uji Kemampuan Moci (PG, Isian, Uraian), serta Refleksi & Paraf Orang Tua/Guru.',
  },
];

export const CURRICULUM_BOOK_MAPPINGS: CurriculumBookMapping[] = [
  {
    subject: 'Matematika Kelas 1 SD',
    pages: '8 Bab · 117 Halaman',
    officialReference:
      'Buku Siswa Matematika untuk SD/MI Kelas I (Kemendikbudristek, 2022), Bab 1–8',
    scope:
      'Bilangan hingga 20 dengan Bingkai 10, penjumlahan & pengurangan bertahap, bangun datar & bangun ruang, pengukuran panjang, hingga membaca & membuat diagram.',
    chapters: [
      'Bab 1 · Ayo Membilang sampai dengan 10',
      'Bab 2 · Penjumlahan sampai dengan 10',
      'Bab 3 · Pengurangan sampai dengan 10',
      'Bab 4 · Mengenal Bentuk',
      'Bab 5 · Ayo Membilang sampai dengan 20',
      'Bab 6 · Penjumlahan dan Pengurangan sampai dengan 20',
      'Bab 7 · Mengukur Panjang Benda',
      'Bab 8 · Mengenal Diagram',
    ],
  },
  {
    subject: 'Bahasa Indonesia Kelas 1 SD',
    pages: '8 Bab · 133 Halaman',
    officialReference:
      'Buku Siswa "Bahasa Indonesia: Aku Bisa!" untuk SD/MI Kelas I Edisi Revisi (Kemendikbudristek, 2023), Bab 1–8',
    scope:
      'Pengenalan bunyi & suku kata bertahap (ba-bi-bu-be-bo hingga ga-gi-gu-ge-go), tanda baca (! ? .), 4 kata ajaib, pemahaman cerita, arah & letak, serta Jurnal Membacaku.',
    chapters: [
      'Bab 1 · Bunyi Apa?',
      'Bab 2 · Ayo, Bermain!',
      'Bab 3 · Awas Kuman!',
      'Bab 4 · Aku Bisa!',
      'Bab 5 · Teman Baru',
      'Bab 6 · Temanku Berbeda',
      'Bab 7 · Aku Ingin',
      'Bab 8 · Di Sekitar Rumah',
    ],
  },
  {
    subject: 'Pendidikan Pancasila Kelas 1 SD',
    pages: '4 Bab · 76 Halaman',
    officialReference:
      'Buku Siswa Pendidikan Pancasila untuk SD/MI Kelas I (Kemendikbudristek & BPIP, 2023), Bab 1–4',
    scope:
      'Identitas diri & menghargai teman, aturan di rumah dan sekolah, bendera Merah Putih & lagu Indonesia Raya, Garuda Pancasila & 5 sila, gotong royong, dan denah lingkungan.',
    chapters: [
      'Bab 1 · Aku dan Teman-Temanku',
      'Bab 2 · Aku Patuh pada Aturan',
      'Bab 3 · Aku Mengenal Indonesia',
      'Bab 4 · Aku dan Lingkunganku',
    ],
  },
];

export const YEARLY_SCHEDULE: SemesterSchedule[] = [
  {
    semester: 'Semester 1',
    period: 'Juli – Desember',
    plan: [
      'Matematika Bab 1–4',
      'Bahasa Indonesia Bab 1–4',
      'Pendidikan Pancasila Bab 1–2',
    ],
  },
  {
    semester: 'Semester 2',
    period: 'Januari – Juni',
    plan: [
      'Matematika Bab 5–8',
      'Bahasa Indonesia Bab 5–8',
      'Pendidikan Pancasila Bab 3–4',
    ],
  },
];

export const SUBJECT_ORDER: SubjectKey[] = ['mtk', 'bindo', 'pancasila'];

export const SUBJECT_PREVIEWS: Record<SubjectKey, SubjectDetail> = {
  mtk: {
    key: 'mtk',
    tabLabel: 'Matematika (8 Bab)',
    badge: 'Matematika · 8 Bab · 117 Halaman',
    pages: 117,
    chaptersCount: '8 Bab',
    title: 'Berhitung Konkret, Logika Visual & Diagram',
    desc: 'Membantu anak menguasai bilangan 1–20 dengan Bingkai 10, penjumlahan & pengurangan bertahap, bangun datar, pengukuran panjang, hingga membaca diagram sesuai Bab 1–8 Buku Siswa Kemendikbudristek (2022).',
    imageSrc: ASSET_IMAGES.previewMtk,
    imageAlt:
      'Contoh halaman asli Worksheet Matematika Kelas 1 SD edisi revisi 16 pt dengan Bingkai 10 dan rujukan Buku Siswa',
    points: [
      'Penanda rujukan "Buku Siswa hlm. ..." di setiap subbagian kegiatan',
      'Dilengkapi Petunjuk Orang Tua, Bintang Belajarku, dan Tantangan Moci',
      'Halaman Uji Kemampuan Moci (PG, Isian, Uraian) + panduan skor di tiap akhir bab',
      'Kunci Jawaban lengkap teks besar 16 pt (Hal. 336–349) tersinkron otomatis',
    ],
    chapters: [
      'Bab 1: Ayo Membilang sampai dengan 10',
      'Bab 2: Penjumlahan sampai dengan 10',
      'Bab 3: Pengurangan sampai dengan 10',
      'Bab 4: Mengenal Bentuk',
      'Bab 5: Ayo Membilang sampai dengan 20',
      'Bab 6: Penjumlahan & Pengurangan sampai 20',
      'Bab 7: Mengukur Panjang Benda',
      'Bab 8: Mengenal Diagram',
    ],
  },
  bindo: {
    key: 'bindo',
    tabLabel: 'B. Indonesia (8 Bab)',
    badge: 'Bahasa Indonesia · 8 Bab · 133 Halaman',
    pages: 133,
    chaptersCount: '8 Bab',
    title: 'Suku Kata Bertahap, Membaca & Menulis Lancar',
    desc: 'Disusun persis mengikuti alur "Bahasa Indonesia: Aku Bisa!" Edisi Revisi (Kemendikbudristek, 2023) Bab 1–8: mulai dari bunyi & suku kata, tanda baca, 4 kata ajaib, hingga memahami cerita dan denah sekitar rumah.',
    imageSrc: ASSET_IMAGES.previewBindo,
    imageAlt:
      'Contoh halaman asli Worksheet Bahasa Indonesia Kelas 1 SD edisi revisi 16 pt tentang membaca suku kata',
    points: [
      'Latihan suku kata bertahap (ba-bi-bu-be-bo hingga ga-gi-gu-ge-go) & tepuk suku kata',
      'Pojok Bahas Bahasa, aktivitas gunting-tempel Ayo Berkarya, dan Jurnal Membacaku',
      'Uji Kemampuan Moci di setiap akhir bab dengan ruang tulis lapang ramah motorik halus',
      'Kunci Jawaban lengkap teks besar 16 pt (Hal. 350–364) untuk koreksi cepat',
    ],
    chapters: [
      'Bab 1: Bunyi Apa?',
      'Bab 2: Ayo, Bermain!',
      'Bab 3: Awas Kuman!',
      'Bab 4: Aku Bisa!',
      'Bab 5: Teman Baru',
      'Bab 6: Temanku Berbeda',
      'Bab 7: Aku Ingin',
      'Bab 8: Di Sekitar Rumah',
    ],
  },
  pancasila: {
    key: 'pancasila',
    tabLabel: 'Pancasila (4 Bab)',
    badge: 'Pendidikan Pancasila · 4 Bab · 76 Halaman',
    pages: 76,
    chaptersCount: '4 Bab',
    title: 'Karakter, Aturan, Simbol Negara & Gotong Royong',
    desc: 'Mengenalkan identitas diri, aturan rumah dan sekolah, bendera Merah Putih, lagu Indonesia Raya, Garuda Pancasila & 5 sila, serta peduli lingkungan sesuai Bab 1–4 Buku Siswa Kemendikbudristek & BPIP (2023).',
    imageSrc: ASSET_IMAGES.previewPancasila,
    imageAlt:
      'Contoh halaman asli Worksheet Pendidikan Pancasila Kelas 1 SD edisi revisi 16 pt tentang simbol dan sikap sesuai sila',
    points: [
      'Memasangkan simbol sila, menarik garis sikap sesuai sila, dan studi kasus harian',
      'Mengenal bendera Merah Putih, lagu Indonesia Raya, aturan keluarga, dan denah lingkungan',
      'Aktivitas survei keluarga, Ayo Berkarya, Refleksi & Paraf Orang Tua/Guru',
      'Uji Kemampuan Moci per bab + Kunci Jawaban 16 pt (Hal. 365–372)',
    ],
    chapters: [
      'Bab 1: Aku dan Teman-Temanku',
      'Bab 2: Aku Patuh pada Aturan',
      'Bab 3: Aku Mengenal Indonesia',
      'Bab 4: Aku dan Lingkunganku',
    ],
  },
};

export const PEN_COLORS: PenColorOption[] = [
  { hex: '#0F766E', label: 'Warna hijau toska', swatchClass: 'bg-brand-700' },
  { hex: '#EA580C', label: 'Warna oranye', swatchClass: 'bg-warm-600' },
  { hex: '#2563EB', label: 'Warna biru', swatchClass: 'bg-blue-600' },
];

export const MOCIPDF_FEATURES: string[] = [
  '100% gratis, berjalan langsung di browser tanpa login',
  'Mode Tangan untuk gulir halaman tanpa tercoret tidak sengaja',
  'Latihan bisa diulang berkali-kali tanpa membeli buku baru',
];

export const FREE_PACKAGE_POINTS: string[] = [
  '62 halaman siap cetak (Bab 1 utuh untuk 3 mapel): Matematika Bab 1 (13 hal), Bahasa Indonesia Bab 1 (18 hal), dan Pendidikan Pancasila Bab 1 (18 hal)',
  'Dilengkapi Lembar Kunci Jawaban 16 pt tersinkron di tiap akhir bab, Uji Kemampuan Moci, Tantangan Moci, Petunjuk Orang Tua & Bintang Belajarku',
  'Teks besar 16 pt seragam (tanpa header atas), Eco-Print A4 hemat tinta, dan bisa langsung dicoret di MociPDF tanpa printer',
  'Boleh dicetak dan dibagikan gratis (file utuh) ke sesama orang tua, guru, atau siswa',
];

export const FULL_PACKAGE_POINTS: Array<{
  lead?: string;
  text: string;
  emphasis?: string;
}> = [
  {
    lead: '374 halaman penuh (20 Bab Lengkap):',
    text: 'Matematika 8 Bab (117 hal), Bahasa Indonesia 8 Bab (133 hal), Pendidikan Pancasila 4 Bab (76 hal)',
  },
  {
    lead: '37 halaman Kunci Jawaban teks besar 16 pt',
    text: 'dengan nomor halaman tersinkron otomatis + Uji Kemampuan Moci & panduan skor di akhir setiap bab',
  },
  {
    text: 'Penanda "Buku Siswa hlm. ..." di tiap kegiatan selaras buku resmi Kemendikbudristek (2022/2023) & BPIP (2023) + saran jadwal Semester 1 & 2',
  },
  {
    lead: 'Bonus Sertifikat Bintang Kelas 1 SD (3 Mapel)',
    text: '+ bebas cetak ulang untuk rumah/kelas & akses gratis',
    emphasis: 'MociPDF',
  },
];

export const SPEC_ROWS: SpecRow[] = [
  {
    aspect: 'Acuan Kurikulum',
    freeEdition:
      'Kurikulum Merdeka Fase A · Kemendikbudristek (2022/2023) & BPIP (2023)',
    fullBundle:
      'Kurikulum Merdeka Fase A · Kemendikbudristek (2022/2023) & BPIP (2023)',
  },
  {
    aspect: 'Jumlah Halaman',
    freeEdition: '62 halaman siap cetak (Bab 1 utuh · 3 Mapel + Kunci)',
    fullBundle: '374 halaman siap cetak (20 Bab · Semester 1 & 2)',
  },
  {
    aspect: 'Cakupan Mapel',
    freeEdition:
      'Matematika Bab 1 (13), B. Indonesia Bab 1 (18), Pancasila Bab 1 (18)',
    fullBundle:
      'Matematika 8 Bab (117), B. Indonesia 8 Bab (133), Pancasila 4 Bab (76)',
  },
  {
    aspect: 'Kunci Jawaban & Bonus',
    freeEdition: '6 hal Kunci Jawaban 16 pt tersinkron di tiap akhir bab',
    fullBundle:
      '37 hal Kunci Jawaban 16 pt tersinkron + Sertifikat Bintang Kelas 1 SD',
  },
  {
    aspect: 'Tipografi & Cetak',
    freeEdition:
      'Huruf besar 16 pt seragam (tanpa header atas) · Eco-Print A4',
    fullBundle:
      'Huruf besar 16 pt seragam (tanpa header atas) · Eco-Print A4 hemat tinta',
  },
  {
    aspect: 'Mode Tanpa Printer',
    freeEdition: 'Kompatibel 100% dengan MociPDF',
    fullBundle: 'Kompatibel 100% dengan MociPDF',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'printer',
    question: 'Apakah saya wajib punya printer untuk menggunakan worksheet ini?',
    answer:
      'Tidak wajib. Selain bisa dicetak di kertas A4 (format Eco-Print hemat tinta), file PDF ini bisa langsung dibuka dan dicoret di tablet, HP, atau laptop melalui web app gratis mocipdf.isparmo.com tanpa perlu menginstal aplikasi tambahan.',
  },
  {
    id: 'kurikulum',
    question: 'Apakah materinya sesuai dengan Kurikulum Merdeka & buku Diknas?',
    answer:
      'Ya. Edisi lengkap 374 halaman (20 bab) ini disusun mengacu langsung pada Capaian Pembelajaran Fase A Kurikulum Merdeka dan buku resmi Kemendikbudristek (Matematika 2022 Bab 1–8, Bahasa Indonesia: Aku Bisa! Edisi Revisi 2023 Bab 1–8) serta Kemendikbudristek & BPIP (Pendidikan Pancasila 2023 Bab 1–4), lengkap dengan penanda "Buku Siswa hlm. ..." di setiap kegiatan.',
  },
  {
    id: 'lisensi-guru',
    question: 'Apakah guru boleh mencetak ulang untuk siswa di kelas?',
    answer:
      'Ya, guru yang membeli edisi lengkap diperbolehkan mencetak ulang atau menampilkan lembar kerja di kelas untuk keperluan mengajar siswa sendiri (tidak untuk diperjualbelikan kembali).',
  },
  {
    id: 'platform',
    question: 'Apa bedanya membeli di Lynk.id dan Google Play Books?',
    answer:
      'Di Lynk.id Anda langsung menerima file PDF A4 siap cetak dan siap dibuka di MociPDF dengan pembayaran QRIS, e-wallet, atau transfer bank. Di Google Play Books, buku tersedia dalam ekosistem baca Google Play bagi Anda yang terbiasa menyimpan koleksi e-book di akun Google.',
  },
  {
    id: 'font-16pt',
    question: 'Kenapa ukuran hurufnya dibuat 16 pt?',
    answer:
      'Anak Kelas 1 SD masih berada pada fase transisi dari TK dan baru memantapkan kelancaran membaca. Ukuran huruf 16 pt yang seragam tanpa header atas yang mengganggu membuat mata anak tidak cepat lelah dan lebih percaya diri saat membaca soal sendiri.',
  },
  {
    id: 'cara-gratis',
    question: 'Bagaimana cara mencoba Edisi Gratis 62 Halaman dulu?',
    answer:
      'Klik tombol "Unduh Gratis 62 Halaman di Lynk.id" pada bagian atas atau Pilihan Paket (lynk.id/kangmasis/9v3e72j46p2m) untuk mendapatkan Bab 1 utuh + Kunci Jawaban 16 pt untuk 3 mata pelajaran, atau hubungi WhatsApp Admin (0812 108 3060) jika membutuhkan bantuan.',
  },
];
