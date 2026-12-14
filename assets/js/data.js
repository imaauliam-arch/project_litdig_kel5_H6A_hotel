/* =========================================================
   DATA & ISI WEBSITE HOTEL  (FILE YANG PALING SERING DIEDIT)
   Semua teks, foto, harga, kamar, tim, dan kontak ada di sini.
   Cukup ubah nilai di file ini, tidak perlu menyentuh main.js.
   Setelah disimpan, refresh halaman di browser.
========================================================= */

/* ---------- IDENTITAS HOTEL ---------- */
const HOTEL         = 'GRAND AURELIA HOTEL';
const LOGO          = 'assets/img/logo.png';              // foto logo di navbar
const PROFILE_PHOTO = 'assets/img/profile.jpg';   // foto di halaman profil
const CONTACT_PHOTO = 'assets/img/kontak.jpeg';   // foto lokasi di halaman kontak
const FOOTER_TEXT   = 'Dibuat untuk tugas mata kuliah Literasi Digital - kelompok 5';

/* ---------- MENU NAVIGASI ---------- */
const NAV = [
  { file: 'index.html',     label: 'Beranda'    },
  { file: 'tentang.html',   label: 'Tentang'    },
  { file: 'rooms.html',     label: 'Tipe Kamar' },
  { file: 'reservasi.html', label: 'Reservasi'  },
  { file: 'contact.html',   label: 'Kontak'     },
  { file: 'bantuan.html',   label: 'Panduan'}
];

/* ---------- KONTAK ---------- */
const CONTACT = {
  address: 'Jl. Raya Darmo No. 88, Surabaya, Jawa Timur.',
  phone:   '(031) 567-8900',
  email:   'info@grandaureliahotel'
};

/* ---------- PROMO (halaman Beranda) ---------- */
const PROMO = [
  { title: 'Family Holiday Package', 
    desc: 'Liburan seru bareng keluarga dengan kamar yang luas dan fasilitas yang lengkap. Diskon 20%. Dari Rp 950.000 jadi Rp 760.000 / malam. Berlaku untuk 2 dewasa dan 1 anak, termasuk makan pagi 2 orang.', 
    photo: 'assets/img/promo1.png' },

  { title: 'Kids Stay Free', 
    desc: 'Liburan bersama anak semakin menyenangkan dengan penawaran spesial dari Grand Aulia Hotel. Diskon 1 anak gratis. Harga Rp 750.000 / malam. Berlaku untuk 2 dewasa dan 1 anak maks. 6 tahun, 1 kamar. ', 
    photo: 'assets/img/promo2.png' },

  { title: 'Family Weekend', 
    desc: 'Quality time akhir pekan bareng keluarga dengan pelayanan terbaik. Duskon 15%. Dari Rp 1.2000.000 jadi Rp 1.050.000 / 2 malam. Berlaku Jumat-Minggu, booking minimal 3 hari sebelumya.', 
    photo: 'assets/img/promo3.png' },
  
  {title:'Weekday Escape',
   desc:'Liburan hemat di hari kerja dengan suasana hotel yang lebih tenang dan nyaman. Diskon 25%. Dari Rp 950.000 jadi Rp 712.500 / malam. Berlaku untuk 2 dewasa, termasuk makan pagi 2 orang. Berlaku senin-kamis, booking minimal 2 hari sebelumnya.',
   photo: 'assets/img/promo4.png' },
];

/* ---------- TIPE KAMAR ---------- */
const ROOMS = {
  'standard': {
    name: 'Standard Room',
    photo: 'assets/img/kamarstandar.jpeg',
    homePhoto: 'assets/img/kamarstandar.jpeg',
    capacity: 2,
    price: 350000,
    units: 3,
    desc: 'Standard Room merupakan tipe kamar yang nyaman dan elegan dengan desain modern minimalis. Kamar ini dilengkapi dengan tempat tidur yang nyaman, AC, TV LED, Wi-Fi gratis, kamar mandi pribadi, perlengkapan mandi, meja kerja, serta lemari pakaian. Cocok untuk tamu yang menginginkan kenyamanan selama menginap dengan harga terjangkau.',
    facilities: ['AC', 'WiFi', 'TV', 'Kamar mandi dalam']
  },

  'deluxe': {
    name: 'Deluxe Room',
    photo: 'assets/img/kamardeluxe.jpeg',
    homePhoto: 'assets/img/kamardeluxe.jpeg',
    capacity: 3,
    price: 650000,
    units: 2,
    desc: 'Deluxe Room merupakan kamar dengan desain modern dan elegan yang menawarkan ruangan lebih luas serta kenyamanan maksimal. Dilengkapi dengan tempat tidur King Size dan satu tempat tidur tambahan (Extra Bed), AC, Smart TV, Wi-Fi gratis, kamar mandi pribadi, sofa santai, minibar, dan perlengkapan mandi premium. Cocok untuk keluarga kecil maupun rombongan yang terdiri dari tiga orang.',
    facilities: ['AC', 'WiFi', 'Smart TV', 'Balkon', 'Sarapan']
  },

  'family': {
    name: 'Family Suite',
    photo: 'assets/img/kamarfamilly.jpeg',
    homePhoto: 'assets/img/kamarfamilly.jpeg',
    capacity: 5,
    price: 1400000,
    units: 2,
    desc: 'Family Suite merupakan tipe kamar yang dirancang khusus untuk keluarga dengan ruangan luas dan fasilitas lengkap. Kamar ini memiliki desain modern dan nyaman, dilengkapi dengan dua tempat tidur besar, ruang keluarga, sofa santai, AC, Smart TV, Wi-Fi gratis, kamar mandi pribadi, minibar, lemari pakaian, serta perlengkapan mandi. Cocok untuk keluarga maupun rombongan yang ingin menikmati waktu bersama dengan nyaman.',
    facilities: ['AC', 'WiFi', 'Smart TV', 'Ruang tamu', 'Sarapan']
  },

  'Big family': {
    name: 'Big Family Suite',
    photo: 'assets/img/kamarbig.jpg',
    homePhoto: 'assets/img/kamarbig.jpg',
    capacity: 10,
    price: 2500000,
    units: 3,
    desc: 'Big Family Suite merupakan tipe kamar eksklusif dengan ruangan sangat luas yang dirancang khusus untuk keluarga besar atau rombongan hingga 10 orang. Kamar ini memiliki desain modern, elegan, dan nyaman, dilengkapi dengan beberapa tempat tidur, ruang keluarga yang luas, sofa santai, AC, Smart TV, Wi-Fi gratis, kamar mandi pribadi, minibar, lemari pakaian, serta perlengkapan mandi lengkap. Sangat cocok untuk liburan bersama keluarga besar agar tetap nyaman dan menyenangkan.',
    facilities: ['AC', 'WiFi', 'Smart TV', 'Ruang tamu', 'Sarapan']
  }
};

/* ---------- KEUNGGULAN (halaman Tentang) ---------- */
const FEATURES = [
  { name: 'Lokasi Strategis',   description: 'Grand Aurelia Hotel memiliki lokasi yang strategis dan mudah dijangkau, dekat dengan pusat perbelanjaan, tempat wisata, pusat kuliner, serta berbagai fasilitas umum. Lokasi ini memudahkan para tamu untuk melakukan berbagai aktivitas tanpa harus menempuh perjalanan jauh.',        photo: 'assets/img/lokasi.jpg' },
  { name: 'Pelayanan Terbaik',  description: 'Grand Aurelia Hotel selalu mengutamakan kepuasan dan kenyamanan setiap tamu melalui pelayanan yang ramah, profesional, dan berkualitas. Staf kami siap membantu memenuhi kebutuhan tamu selama menginap, mulai dari proses check-in hingga check-out, sehingga setiap pengalaman menginap terasa menyenangkan dan berkesan.',    photo: 'assets/img/pelayanan.jpg' },
  { name: 'Fasilitas Lengkap',  description: 'Grand Aurelia Hotel menyediakan berbagai fasilitas lengkap dan modern untuk menunjang kenyamanan serta kebutuhan para tamu selama menginap. Setiap fasilitas dirancang agar tamu dapat menikmati pengalaman menginap yang praktis, nyaman, dan menyenangkan, baik untuk liburan keluarga maupun perjalanan bisnis.',   photo: 'assets/img/fasilitas.jpg' }
];

/* ---------- TIM (halaman Tentang) ---------- */
const TEAM = [
  { name: 'Ima Aulia M.', position: 'Front End Developer', photo: 'assets/img/tim1.jpeg' },
  { name: 'Intan Nur Aini',   position: 'UI Designer',         photo: 'assets/img/tim2.jpeg' },
  { name: 'Aisyah Imamatus S.',  position: 'Content Researcher',  photo: 'assets/img/tim3.jpeg' },
  { name: 'M. Nabil Tsabitul Azmi', position: 'Copy Writter',        photo: 'assets/img/tim4.jpeg' }
];

/* ---------- DATA AWAL RESERVASI (opsional) ----------
   Dipakai hanya saat browser belum punya data reservasi.
   Format: { id:'1', email:'a@b.com', room:'standard', in:'2026-12-05',
             out:'2026-12-08', guests:2, total:0 }                  */
const BOOKINGS_AWAL = [];
