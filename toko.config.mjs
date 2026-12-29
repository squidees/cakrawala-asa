// Pengaturan toko. Ubah di sini kalau link toko atau lokasi foto berganti.
export default {
  nama: 'Cakrawala Asa',
  toko: {
    tokopedia: 'https://www.tokopedia.com/cakrawala-asa-store',
    shopee: 'https://s.shopee.co.id/2qWruWagPl',
    tiktok: 'https://vt.tiktok.com/ZSt1775TJ/?page=Mall',
  },
  // Bubble WhatsApp untuk pesanan offline dan grosir. Nomor diawali 62, tanpa 0 dan tanpa +.
  whatsapp: {
    nomor: '6285777051031',
    pesan: 'Halo Cakrawala Asa, saya mau beli offline / grosir. Harganya bisa ditawar?\nProduk: \nJumlah: ',
  },
  // Kunci publishable memang boleh publik: cuma bisa membaca produk yang aktif.
  // Jangan pernah menaruh secret key atau service_role di sini.
  supabase: {
    url: 'https://knftklxenhdfyjsaziko.supabase.co',
    key: 'sb_publishable_daN2VEc3YTI1HOldr5C9hg_2A7Bs-6d',
  },
  folderFoto: 'https://raw.githubusercontent.com/squidees/alfa-polish-foto/main/foto/',
};
