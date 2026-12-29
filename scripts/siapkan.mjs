// Ambil produk (Supabase, atau data/produk.json kalau Supabase belum diisi),
// lalu unduh dan kecilkan fotonya ke public/foto.
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import config from '../toko.config.mjs';

if (existsSync('.env')) process.loadEnvFile('.env');
// .env (opsional) menimpa isi toko.config.mjs. SUPABASE_URL= yang dikosongkan berarti pakai data/produk.json.
const SUPABASE_URL = process.env.SUPABASE_URL ?? config.supabase.url;
const SUPABASE_KEY = process.env.SUPABASE_KEY ?? config.supabase.key;
const ulang = process.argv.includes('--ulang');

async function ambilProduk() {
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.log('Supabase belum diisi, pakai data/produk.json');
    return JSON.parse(await readFile('data/produk.json', 'utf8'));
  }
  const url = new URL('/rest/v1/products', SUPABASE_URL);
  url.search = new URLSearchParams({ select: '*', aktif: 'eq.true', order: 'urutan.asc,id.asc' });
  const res = await fetch(url, { headers: { apikey: SUPABASE_KEY } });
  if (!res.ok) {
    throw new Error(`Supabase menolak (${res.status}): ${await res.text()}\nCek bagian supabase di toko.config.mjs, dan pastikan project-nya tidak sedang paused.`);
  }
  const data = await res.json();
  if (!data.length) throw new Error('Tabel products kosong. Jalankan supabase/2_isi_produk.sql dulu.');
  console.log(`${data.length} produk dari Supabase`);
  return data;
}

async function siapkanFoto(foto) {
  const nama = createHash('sha1').update(foto).digest('hex').slice(0, 12) + '.webp';
  const tujuan = `public/foto/${nama}`;
  if (ulang || !existsSync(tujuan)) {
    const sumber = foto.startsWith('https://') ? foto : config.folderFoto + encodeURIComponent(foto);
    const res = await fetch(sumber);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    // Pinggiran putih polos dibuang supaya fotonya memenuhi kotak.
    const rapi = await sharp(Buffer.from(await res.arrayBuffer()))
      .rotate().trim({ background: '#ffffff', threshold: 12 }).toBuffer();
    await sharp(rapi).resize({ width: 720, height: 720, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 74 }).toFile(tujuan);
  }
  const { width, height } = await sharp(tujuan).metadata();
  return { src: `/foto/${nama}`, lebar: width, tinggi: height };
}

const produk = (await ambilProduk()).filter((p) => p.aktif);
await mkdir('public/foto', { recursive: true });
await mkdir('src/data', { recursive: true });

const hasil = [];
for (let i = 0; i < produk.length; i += 8) {
  const grup = await Promise.all(produk.slice(i, i + 8).map(async (p) => {
    try {
      return { ...p, gambar: await siapkanFoto(p.foto) };
    } catch (e) {
      console.warn(`Dilewati: ${p.nama} (${p.foto}) - ${e.message}`);
      return null;
    }
  }));
  hasil.push(...grup.filter(Boolean));
}
if (!hasil.length) throw new Error('Tidak ada foto yang berhasil diambil. Cek koneksi dan folderFoto di toko.config.mjs.');
await writeFile('src/data/katalog.json', JSON.stringify(hasil));
console.log(`${hasil.length} dari ${produk.length} produk siap tampil`);
