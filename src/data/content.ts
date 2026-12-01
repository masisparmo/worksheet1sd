import type {
  AudienceRole,
  FaqItem,
  HeroStat,
  NavItem,
  PenColorOption,
  RoleBenefit,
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
    'https://wa.me/628121083060?text=Halo%20Pak%20Isparmo%2C%20saya%20mau%20minta%20Edisi%20Gratis%2033%20Halaman%20Worksheet%20Moci%20Kelas%201%20SD',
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
  coverFull: './images/cover-full.jpg',
  coverFree: './images/cover-free.jpg',
  previewMtk: './images/preview-mtk.jpg',
  previewBindo: './images/preview-bindo.jpg',
  previewPancasila: './images/preview-pancasila.jpg',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Keunggulan', href: '#keunggulan' },
  { label: 'Intip Isi 16 pt', href: '#intip-isi' },
  { label: 'Coba MociPDF', href: '#mocipdf' },
  { label: 'Pilihan Paket', href: '#paket' },
  { label: 'FAQ', href: '#faq' },
];

export const HERO_STATS: HeroStat[] = [
  { value: '133 Hal', label: '3 Mapel Utama + Kunci' },
  { value: '16 pt', label: 'Huruf Besar Ramah Mata' },
  { value: 'Eco-Print', label: 'Hemat Tinta Printer A4' },
  { value: 'MociPDF', label: 'Coret di HP/Tablet Gratis' },
];

export const ROLE_BENEFITS: Record<AudienceRole, RoleBenefit[]> = {
  ortu: [
    {
      id: 'ortu-font',
      icon: 'eye',
      title: 'Huruf Besar 16 pt, Anak Tidak Cepat Lelah',
      desc: 'Teks soal jelas dan lapang sehingga anak kelas 1 yang baru lancar membaca tidak pusing melihat huruf kecil rapat-rapat.',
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
      title: 'Cukup 15 Menit Sehari, Ada Kunci Jawaban',
      desc: 'Materi urut sesuai Kurikulum Merdeka lengkap dengan kunci jawaban sehingga orang tua mudah mendampingi tanpa bingung.',
    },
  ],
  guru: [
    {
      id: 'guru-ecoprint',
      icon: 'printer',
      title: 'Format Eco-Print A4 Hemat Tinta Sekolah',
      desc: 'Desain latar putih bersih dengan garis tegas menghasilkan fotokopi dan cetakan hitam-putih yang tajam tanpa boros toner.',
    },
    {
      id: 'guru-lkpd',
      icon: 'layers',
      title: 'Siap Pakai untuk LKPD, PR & Remedial',
      desc: 'Tersedia 133 halaman mencakup Matematika, Bahasa Indonesia, dan Pendidikan Pancasila lengkap untuk 2 semester.',
    },
    {
      id: 'guru-projector',
      icon: 'monitor',
      title: 'Interaktif di Proyektor Kelas via MociPDF',
      desc: 'Guru bisa menampilkan lembar PDF di layar proyektor lewat mocipdf.isparmo.com lalu membahas dan mencoret soal bersama siswa.',
    },
  ],
};

export const SUBJECT_ORDER: SubjectKey[] = ['mtk', 'bindo', 'pancasila'];

export const SUBJECT_PREVIEWS: Record<SubjectKey, SubjectDetail> = {
  mtk: {
    key: 'mtk',
    tabLabel: 'Matematika (41 hal)',
    badge: 'Matematika · 41 Halaman',
    pages: 41,
    title: 'Berhitung Konkret & Logika Visual',
    desc: 'Membantu anak memahami konsep bilangan hingga 20 dengan bingkai sepuluh, penjumlahan & pengurangan bertahap, bangun datar, hingga pengukuran sederhana.',
    imageSrc: ASSET_IMAGES.previewMtk,
    imageAlt: 'Contoh halaman asli Worksheet Matematika Kelas 1 SD 16 pt',
    points: [
      'Membilang, membandingkan, dan mengurutkan bilangan 1–20',
      'Latihan penjumlahan & pengurangan visual (Bingkai 10)',
      'Mengenal bangun datar, pola gambar, dan pengukuran panjang/waktu',
      'Dilengkapi halaman Kunci Jawaban untuk koreksi cepat',
    ],
  },
  bindo: {
    key: 'bindo',
    tabLabel: 'B. Indonesia (58 hal)',
    badge: 'Bahasa Indonesia · 58 Halaman',
    pages: 58,
    title: 'Membaca Suku Kata, Menulis & Memahami Cerita',
    desc: 'Disusun bertahap mengikuti alur buku teks Kurikulum Merdeka (seperti bunyi & suku kata ba-bi-bu-be-bo, ka-ki-ku-ke-ko, hingga kalimat sederhana).',
    imageSrc: ASSET_IMAGES.previewBindo,
    imageAlt: 'Contoh halaman asli Worksheet Bahasa Indonesia Kelas 1 SD 16 pt',
    points: [
      'Latihan mengenal huruf, suku kata, dan kosakata sehari-hari',
      'Aktivitas memasangkan gambar, melengkapi kata, dan membaca cerita pendek',
      'Ruang tulis lapang yang nyaman untuk motorik halus anak kelas 1 SD',
      'Dilengkapi panduan singkat & Kunci Jawaban',
    ],
  },
  pancasila: {
    key: 'pancasila',
    tabLabel: 'Pancasila (37 hal)',
    badge: 'Pendidikan Pancasila · 37 Halaman',
    pages: 37,
    title: 'Karakter, Aturan & Cinta Tanah Air',
    desc: 'Mengenalkan simbol sila Pancasila, aturan di rumah dan sekolah, keberagaman teman, serta gotong royong lewat aktivitas mencocokkan dan studi kasus ringan.',
    imageSrc: ASSET_IMAGES.previewPancasila,
    imageAlt:
      'Contoh halaman asli Worksheet Pendidikan Pancasila Kelas 1 SD 16 pt',
    points: [
      'Mengenal lambang Garuda Pancasila dan penerapan 5 sila sehari-hari',
      'Latihan membedakan sikap patuh aturan di rumah dan di sekolah',
      'Aktivitas mengenal identitas diri, keluarga, dan keberagaman',
      'Cocok untuk diskusi hangat bersama orang tua atau tugas LKPD guru',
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
  '33 halaman gabungan (10 hal Matematika, 10 hal B. Indonesia, 10 hal Pancasila + pengantar)',
  'Ukuran huruf 16 pt Eco-Print A4 yang sama persis dengan edisi lengkap',
  'Bisa langsung dicoba di aplikasi MociPDF tanpa printer',
  'Boleh dibagikan ke sesama orang tua atau grup sekolah',
];

export const FULL_PACKAGE_POINTS: Array<{
  lead?: string;
  text: string;
  emphasis?: string;
}> = [
  {
    lead: '133 halaman penuh:',
    text: 'Matematika (41 hal), Bahasa Indonesia (58 hal), Pendidikan Pancasila (37 hal)',
  },
  {
    text: 'Dilengkapi',
    emphasis: 'Kunci Jawaban & Panduan Orang Tua/Guru',
  },
  {
    text: 'Selaras buku resmi Kemendikbud Kurikulum Merdeka Kelas 1 SD',
  },
  {
    text: 'Bebas cetak ulang untuk anak di rumah atau siswa di kelas + akses gratis',
    emphasis: 'MociPDF',
  },
];

export const SPEC_ROWS: SpecRow[] = [
  {
    aspect: 'Jumlah Halaman',
    freeEdition: '33 halaman (10 hal/mapel + pengantar)',
    fullBundle: '133 halaman penuh (2 semester)',
  },
  {
    aspect: 'Cakupan Mapel',
    freeEdition: 'Matematika, B. Indonesia, Pancasila',
    fullBundle: 'Matematika (41), B. Indonesia (58), Pancasila (37)',
  },
  {
    aspect: 'Kunci Jawaban',
    freeEdition: 'Sampel latihan untuk uji coba',
    fullBundle: 'Tersedia lengkap untuk orang tua & guru',
  },
  {
    aspect: 'Tipografi & Cetak',
    freeEdition: 'Huruf besar 16 pt · Eco-Print A4',
    fullBundle: 'Huruf besar 16 pt · Eco-Print A4 hemat tinta',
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
    question: 'Apakah materinya sesuai dengan Kurikulum Merdeka terbaru?',
    answer:
      'Ya. Seluruh lembar kerja Matematika, Bahasa Indonesia, dan Pendidikan Pancasila disusun mengacu pada alur pembelajaran Kelas 1 SD Kurikulum Merdeka.',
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
      'Anak Kelas 1 SD masih berada pada fase transisi dari TK dan baru memantapkan kelancaran membaca. Ukuran huruf 16 pt membuat mata anak tidak cepat lelah dan lebih percaya diri saat membaca soal sendiri.',
  },
  {
    id: 'cara-gratis',
    question: 'Bagaimana cara mencoba Edisi Gratis 33 Halaman dulu?',
    answer:
      'Klik tombol "Unduh Gratis 33 Halaman di Lynk.id" pada bagian atas atau Pilihan Paket (lynk.id/kangmasis/9v3e72j46p2m), atau hubungi WhatsApp Admin (0812 108 3060) jika membutuhkan bantuan.',
  },
];
