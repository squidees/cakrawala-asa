import config from '../toko.config.mjs';
const { nomor, pesan } = config.whatsapp;
export const linkWa = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
