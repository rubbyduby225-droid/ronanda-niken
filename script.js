/* =========================================================
   DATA DEFAULT (Tampil sebelum admin menyimpan ke Supabase)
   ========================================================= */
const DEFAULT_DATA = {
  nama_pria_pendek: 'Ronanda',
  nama_pria_lengkap: 'Ronanda Apriyandi, S.IP.',
  ortu_pria: 'Putra Ke-2 dari Bapak Hendi & Ibu Heni Hendrawati',
  ig_pria: 'https://instagram.com/ronanda',
  ig_pria_user: '@ronanda',

  nama_wanita_pendek: 'Niken',
  nama_wanita_lengkap: 'Niken Deliana Salsa',
  ortu_wanita: 'Putri Ke-1 dari Bapak Ade Sudirman & Ibu Siti Nurhaetunah',
  ig_wanita: 'https://instagram.com/niken',
  ig_wanita_user: '@niken',

  tanggal_teks: '08 . 01 . 2027',
  tanggal_iso: '2027-01-08T09:00:00',
  ayat_teks: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya.',
  ayat_sumber: 'QS. Ar-Rum : 21',

  akad_waktu: 'Jumat, 08 Januari 2027 | Pukul 08.00 WIB',
  resepsi_waktu: 'Jumat, 08 Januari 2027 | Pukul 10.00 WIB - Selesai',
  alamat_acara: 'Kp. Pasir Haur, Des. Malingping Utara, Kec. Malingping, Kab. Lebak, Banten',
  maps_link: 'https://maps.google.com/?q=Malingping+Utara+Lebak+Banten',

  story_teks: 'Berawal dari pertemuan sederhana hingga akhirnya kami sepakat untuk melangkah bersama menuju ikatan suci pernikahan.',
  bank_nama: 'BCA',
  bank_norek: '1234567890',
  bank_an: 'Ronanda Apriyandi',

  // Media (URL dari Supabase Storage atau file lokal)
  foto_cover: 'cover.jpg',
  foto_countdown: 'countdown.jpg',
  foto_ayat: 'ayat.jpg',
  foto_pria: 'pria.jpg',
  foto_wanita: 'wanita.jpg',
  foto_story: 'story.jpg',
  foto_penutup: 'penutup.jpg',
  galeri: ['galeri1.jpg', 'galeri2.jpg', 'galeri3.jpg'],
  musik_url: 'musik.mp3'
};

let appData = { ...DEFAULT_DATA };

// Ambil nama tamu dari URL ?to=Nama+Tamu
function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  return params.get('to') || 'Tamu Undangan';
}

// Render semua teks, foto, dan musik ke halaman index.html
function renderInvitation() {
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.textContent = val;
  };
  const setHTML = (id, val) => {
    const el = document.getElementById(id);
    if (el && val !== undefined) el.innerHTML = val;
  };
  const setImg = (id, src) => {
    const el = document.getElementById(id);
    if (el && src) el.src = src;
  };
  const setBg = (id, src) => {
    const el = document.getElementById(id);
    if (el && src) el.style.backgroundImage = `url('${src}')`;
  };

  setText('guest_name', getGuestName());
  setHTML('c_hero_names', `${appData.nama_pria_pendek}<br>&amp; ${appData.nama_wanita_pendek}`);
  setText('c_cover_names', `${appData.nama_pria_pendek} & ${appData.nama_wanita_pendek}`);
  setText('c_tanggal_teks', appData.tanggal_teks);

  setText('c_ayat_teks', appData.ayat_teks);
  setText('c_ayat_sumber', appData.ayat_sumber);

  setText('c_pria_lengkap', appData.nama_pria_lengkap);
  setText('c_pria_ortu', appData.ortu_pria);
  const igPria = document.getElementById('c_pria_ig');
  if (igPria) { igPria.href = appData.ig_pria; igPria.textContent = appData.ig_pria_user; }

  setText('c_wanita_lengkap', appData.nama_wanita_lengkap);
  setText('c_wanita_ortu', appData.ortu_wanita);
  const igWanita = document.getElementById('c_wanita_ig');
  if (igWanita) { igWanita.href = appData.ig_wanita; igWanita.textContent = appData.ig_wanita_user; }

  setText('c_akad_waktu', appData.akad_waktu);
  setText('c_resepsi_waktu', appData.resepsi_waktu);
  setText('c_alamat_acara', appData.alamat_acara);
  const mapsEl = document.getElementById('c_maps_link');
  if (mapsEl) mapsEl.href = appData.maps_link;

  setText('c_story_teks', appData.story_teks);
  setText('c_bank_nama', appData.bank_nama);
  setText('c_bank_norek', appData.bank_norek);
  setText('c_bank_an', appData.bank_an);

  // Gambar
  setBg('cover_section', appData.foto_cover);
  setBg('sec_countdown', appData.foto_countdown);
  setBg('sec_ayat', appData.foto_ayat);
  setImg('img_pria', appData.foto_pria);
  setImg('img_wanita', appData.foto_wanita);
  setImg('img_story', appData.foto_story);
  setBg('sec_penutup', appData.foto_penutup);

  // Galeri Foto
  const galeriWrap = document.getElementById('galeri_container');
  if (galeriWrap && Array.isArray(appData.galeri)) {
    galeriWrap.innerHTML = appData.galeri
      .filter(Boolean)
      .map((url) => `<img src="${url}" alt="Galeri" class="galeri-item">`)
      .join('');
  }

  // Musik
  const audio = document.getElementById('bgMusic');
  if (audio && appData.musik_url) {
    audio.src = appData.musik_url;
  }
}

// Countdown Timer
function startCountdown() {
  const target = new Date(appData.tanggal_iso).getTime();
  const update = () => {
    const now = new Date().getTime();
    const diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, '0'); };
    set('cd_hari', d); set('cd_jam', h); set('cd_menit', m); set('cd_detik', s);
  };
  update();
  setInterval(update, 1000);
}

// Buka Undangan & Play Musik
function bukaUndangan() {
  const cover = document.getElementById('cover_section');
  const main = document.getElementById('main_content');
  if (cover) cover.style.display = 'none';
  if (main) main.style.display = 'block';
  const audio = document.getElementById('bgMusic');
  if (audio) audio.play().catch(() => {});
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleMusic() {
  const audio = document.getElementById('bgMusic');
  if (!audio) return;
  if (audio.paused) audio.play();
  else audio.pause();
}

function salinRekening() {
  navigator.clipboard.writeText(appData.bank_norek || '');
  alert('Nomor rekening berhasil disalin!');
}

// Load data dari Supabase saat halaman dibuka
window.addEventListener('DOMContentLoaded', async () => {
  // 1. Tampilkan cache lokal atau default dulu agar cepat
  const cached = localStorage.getItem('undangan_ronanda_niken');
  if (cached) {
    try { appData = { ...DEFAULT_DATA, ...JSON.parse(cached) }; } catch {}
  }
  renderInvitation();
  startCountdown();

  // 2. Ambil data terbaru dari Supabase Cloud
  if (typeof loadInvitationFromCloud === 'function') {
    const cloudData = await loadInvitationFromCloud();
    if (cloudData) {
      appData = { ...DEFAULT_DATA, ...cloudData };
      localStorage.setItem('undangan_ronanda_niken', JSON.stringify(appData));
      renderInvitation();
      startCountdown();
    }
  }
});
