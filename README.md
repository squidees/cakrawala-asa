# Cakrawala Asa

Landing page katalog. Data produk dari Supabase, foto dari Supabase Storage (bucket `produk`, disalin dari toko Tokopedia), hosting di Cloudflare.

`preview.html` bisa langsung diklik dua kali buat lihat tampilannya tanpa install apa pun.

## 1. Jalankan di laptop (opsional)

Butuh Node.js versi 22.23.4 ke atas (nodejs.org). Buka terminal di folder ini:

    npm install
    npm run dev

Buka http://localhost:4321.
Peringatan `npm audit` berasal dari alat build Astro. Jangan jalankan `npm audit fix --force`, karena itu menurunkan versi Astro.

## 2. Supabase

Sudah jadi: project `cakrawala-asa`, tabel `products`. Alamat dan publishable key-nya ada di `toko.config.mjs`.
File di folder `supabase` hanya cadangan kalau suatu saat perlu bikin ulang dari nol.
Jangan pernah menaruh secret key atau service_role key di folder ini.

## 3. GitHub dan Cloudflare

1. Kode ada di repo GitHub `cakrawala-asa`.
2. Di Cloudflare buka Workers & Pages > Create application > GitHub, lalu pilih repo itu.
3. Project name: `cakrawala-asa`. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. Klik deploy. Alamat gratisnya berakhiran `.workers.dev`.

## Mengubah produk

1. Edit tabel `products` di Supabase (Table Editor). Isi `link_tokopedia`, `link_shopee`, dan `link_tiktok` dengan link produk, diawali `https://`.
2. Jalankan ulang deploy di Cloudflare. Perubahan baru muncul setelah deploy.

- Tombol jadi "Beli di ..." kalau link produknya ada. Kalau kosong, tombol membuka halaman toko.
- `kegunaan`, `manfaat`, `cara_pakai`, dan `perhatian` tampil di rincian produk. Untuk `manfaat` dan `cara_pakai`, tulis satu poin per baris.
- `aktif` = false menyembunyikan produk.
- `foto` diisi link gambar `https://` lengkap. Ganti foto: upload ke bucket `produk` di Supabase Storage, lalu tempel link publiknya di sini. Nama file seperti `P001.jpg` juga masih bisa, diambil dari repo `squidees/alfa-polish-foto`.
- Foto diganti dengan nama file yang sama? Di laptop jalankan `npm run foto:ulang`.
- Supabase gratis dijeda setelah seminggu tidak aktif. Web tetap hidup, tapi aktifkan lagi project-nya sebelum deploy ulang.

Halaman depan ada di `src/pages/index.astro`, katalog di `src/pages/katalog.astro`. Nomor dan pesan WhatsApp ada di `toko.config.mjs`.

Teks bagian Kegunaan, Manfaat, Cara pakai, dan Beli offline di halaman depan ada di `src/data-halaman.mjs`. Gambar latarnya di `public/latar` dan `public/batu-*.webp`.

Link toko dan lokasi foto diatur di `toko.config.mjs`.
