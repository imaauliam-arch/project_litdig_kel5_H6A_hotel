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
  { file: 'contact.html',   label: 'Kontak'     }
];

/* ---------- KONTAK ---------- */
const CONTACT = {
  address: '(isi alamat hotel)',
  phone:   '(isi nomor)',
  email:   '(isi email)'
};

/* ---------- PROMO (halaman Beranda) ---------- */
const PROMO = [
  { title: 'Family Holiday Package', desc: 'Liburan seru bareng keluarga dengan kamar yang luas dan fasilitas yang lengkap. Diskon 20%. Dari Rp 950.000 jadi Rp 760.000 / malam. Berlaku untuk 2 dewasa dan 1 anak, termasuk makan pagi 2 orang.', photo: 'assets/img/1.jpeg' },
  { title: 'Kids Stay Free', desc: 'Liburan bersama anak semakin menyenangkan dengan penawaran spesial dari Grand Aulia Hotel. Diskon 1 anak gratis. Harga Rp 750.000 / malam. Berlaku untuk 2 dewasa dan 1 anak maks. 6 tahun, 1 kamar. ', photo: 'assets/img/2.jpeg' },
  { title: 'Family Weekend', desc: 'Quality time akhir pekan bareng keluarga dengan pelayanan terbaik. Duskon 15%. Dari Rp 1.2000.000 jadi Rp 1.050.000 / 2 malam. Berlaku Jumat-Minggu, booking minimal 3 hari sebelumya.', photo: 'assets/img/3.jpeg' }
];

/* ---------- TIPE KAMAR ----------
   Kunci (standard, deluxe, ...) dipakai sebagai id/link, jangan sama antar kamar.
   price    = harga per malam (angka saja, tanpa titik)
   units    = jumlah kamar yang tersedia untuk tipe itu
   photo    = foto di halaman Tipe Kamar
   homePhoto= foto kartu di halaman Beranda                         */
const ROOMS = {
  'standard': {
    name: 'Standard Room',
    photo: 'assets/img/kamar-standard.jpg',
    homePhoto: 'assets/img/standard.jpeg',
    capacity: 2,
    price: 0,
    units: 3,
    desc: 'Deskripsi contoh: kamar nyaman untuk 1–2 tamu.',
    facilities: ['AC', 'WiFi', 'TV', 'Kamar mandi dalam']
  },

  'deluxe': {
    name: 'Deluxe Room',
    photo: 'assets/img/kamar-deluxe.jpg',
    homePhoto: 'assets/img/deluxe.jpeg',
    capacity: 3,
    price: 0,
    units: 2,
    desc: 'Deskripsi contoh: kamar lebih luas dengan balkon.',
    facilities: ['AC', 'WiFi', 'Smart TV', 'Balkon', 'Sarapan']
  },

  'family': {
    name: 'Family Suite',
    photo: 'assets/img/kamar-family.jpg',
    homePhoto: 'assets/img/family.jpeg',
    capacity: 5,
    price: 0,
    units: 2,
    desc: 'Deskripsi contoh: suite keluarga dengan 2 tempat tidur.',
    facilities: ['AC', 'WiFi', 'Smart TV', 'Ruang tamu', 'Sarapan']
  },

  'Big family': {
    name: 'Big Family Suite',
    photo: 'assets/img/kamar-Bigfamily.jpg',
    homePhoto: 'assets/img/Big family.jpeg',
    capacity: 10,
    price: 0,
    units: 3,
    desc: 'Deskripsi contoh: suite keluarga dengan 2 tempat tidur.',
    facilities: ['AC', 'WiFi', 'Smart TV', 'Ruang tamu', 'Sarapan']
  }
};

/* ---------- KEUNGGULAN (halaman Tentang) ---------- */
const FEATURES = [
  { name: 'Lokasi Strategis',   description: 'Hotel berada di lokasi yang mudah dijangkau.',        photo: 'assets/img/unggulan1.jpg' },
  { name: 'Pelayanan Terbaik',  description: 'Kami memberikan pelayanan ramah dan profesional.',    photo: 'assets/img/unggulan2.jpg' },
  { name: 'Fasilitas Lengkap',  description: 'Nikmati berbagai fasilitas untuk kenyamanan Anda.',   photo: 'assets/img/unggulan3.jpg' }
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
