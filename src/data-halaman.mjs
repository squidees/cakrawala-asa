// Teks dan gambar latar untuk halaman depan. Nama kategori harus sama dengan di data produk.
export const kegunaan = [
  { kategori: 'Bubuk poles', latar: '/latar/P017.webp', teks: 'Mengembalikan kilap lantai dan meja batu yang sudah kusam.' },
  { kategori: 'Wax & coating', latar: '/latar/P027.webp', teks: 'Melapisi batu supaya kilapnya awet dan noda tidak cepat meresap.' },
  { kategori: 'Pad & amplas', latar: '/latar/P009.webp', teks: 'Menghaluskan permukaan bertahap, dari grit kasar sampai halus.' },
  { kategori: 'Resin & katalis', latar: '/latar/P036.webp', teks: 'Menambal retak, merekatkan batu, dan membuat kerajinan resin.' },
  { kategori: 'Pisau & gerinda', latar: '/latar/P133.webp', teks: 'Memotong marmer, granit, keramik, dan beton.' },
  { kategori: 'Pembersih', latar: '/latar/P051.webp', teks: 'Mengangkat noda dan kerak sebelum batu dipoles.' },
];

export const manfaat = [
  { judul: 'Kilap kembali', teks: 'Lapisan kusam dan baret halus terkikis, jadi permukaan memantulkan cahaya lagi.' },
  { judul: 'Lebih gampang dibersihkan', teks: 'Permukaan yang halus tidak banyak menahan debu dan kotoran.' },
  { judul: 'Lebih tahan noda', teks: 'Coating membantu menahan air, kopi, dan minyak supaya tidak cepat meresap.' },
  { judul: 'Tidak perlu ganti batu', teks: 'Batu yang kusam atau retak kecil sering masih bisa dipoles atau ditambal.' },
];

export const caraPakai = [
  {
    judul: 'Memoles batu', kategori: 'Bubuk poles', latar: '/latar/P103.webp',
    langkah: ['Bersihkan permukaan dari debu dan pasir.', 'Haluskan dengan diamond pad dan air, mulai dari grit kasar ke halus.', 'Taburkan bubuk poles, beri sedikit air, lalu poles sampai mengilap.', 'Bilas, keringkan, lalu lapisi dengan wax atau coating.'],
    perhatian: 'Coba dulu di bagian yang tidak terlihat. Jauhkan alat listrik dari cipratan air.',
  },
  {
    judul: 'Memakai resin', kategori: 'Resin & katalis', latar: '/latar/P104.webp',
    langkah: ['Siapkan cetakan atau celah yang bersih dan kering.', 'Tuang resin seperlunya, lalu aduk dengan pewarna kalau dipakai.', 'Tambahkan katalis sesuai takaran di kemasan dan aduk pelan.', 'Segera tuang, tunggu keras, lalu amplas dan poles.'],
    perhatian: 'Pakai sarung tangan, kacamata, dan masker di ruang berventilasi. Jangan campur katalis langsung dengan kobal.',
  },
  {
    judul: 'Melapisi batu', kategori: 'Wax & coating', latar: '/latar/P116.webp',
    langkah: ['Bersihkan batu dan tunggu sampai benar-benar kering.', 'Oleskan coating tipis dan rata.', 'Lap sisa cairan yang menggenang.', 'Biarkan kering sesuai petunjuk kemasan sebelum dipakai.'],
    perhatian: 'Kerjakan di ruang berventilasi dan jauh dari api. Lantai bisa licin setelah dilapisi.',
  },
];

export const offline = {
  judul: 'Beli offline, harga bisa ditawar',
  teks: 'Mau ambil banyak atau beli langsung tanpa lewat marketplace? Chat dulu, harganya kita bicarakan.',
  langkah: ['Pilih barangnya di katalog.', 'Kirim nama barang dan jumlahnya lewat WhatsApp.', 'Tawar harganya sampai sama-sama cocok.'],
};
