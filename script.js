/* =========================================================
   DATA DEFAULT (Ronanda & Niken)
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
  alamat_acara: 'Kp. Pasir Haur, RT/RW 002/001, Des. Malingping Utara, Kec. Malingping, Kab. Lebak, Banten',
  maps_link: 'https://maps.google.com/?q=Malingping+Utara+Lebak+Banten',

  story_teks: 'Berawal dari pertemuan sederhana hingga akhirnya kami sepakat untuk melangkah bersama menuju ikatan suci pernikahan.',
  bank_nama: 'BCA',
  bank_norek: '1234567890',
  bank_an: 'Ronanda Apriyandi',

  live_tanggal: 'Jumat, 08 Januari 2027',
  live_jam: '09.00 WIB - Selesai',
  live_url: '',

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

function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  return params.get('to') || 'Tamu Undangan';
}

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

  // Cover & Hero
  setText('c_nama_tamu', getGuestName());
  setText('c_cover_names', `${appData.nama_pria_pendek} & ${appData.nama_wanita_pendek}`);
  setHTML('c_hero_names', `${appData.nama_pria_pendek}<br>&amp; ${appData.nama_wanita_pendek}`);
  setText('c_footer_names', `${appData.nama_pria_pendek} & ${appData.nama_wanita_pendek}`);
  setText('c_tanggal_teks', appData.tanggal_teks);

  const coverEl = document.getElementById('cover');
  if (coverEl && appData.foto_cover) {
    coverEl.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url('${appData.foto_cover}')`;
    coverEl.style.backgroundSize = 'cover';
    coverEl.style.backgroundPosition = 'center';
  }

  // Ayat
  setImg('c_foto_ayat', appData.foto_ayat);
  setText('c_ayat_teks', appData.ayat_teks);
  setText('c_ayat_sumber', appData.ayat_sumber);

  // Mempelai
  setImg('c_foto_pria', appData.foto_pria);
  setText('c_nama_pria', appData.nama_pria_lengkap);
  setText('c_ortu_pria', appData.ortu_pria);
  const igPria = document.getElementById('c_ig_pria');
  if (igPria) igPria.href = appData.ig_pria || '#';
  setText('c_ig_pria_user', appData.ig_pria_user || '@ronanda');

  setImg('c_foto_wanita', appData.foto_wanita);
  setText('c_nama_wanita', appData.nama_wanita_lengkap);
  setText('c_ortu_wanita', appData.ortu_wanita);
  const igWanita = document.getElementById('c_ig_wanita');
  if (igWanita) igWanita.href = appData.ig_wanita || '#';
  setText('c_ig_wanita_user', appData.ig_wanita_user || '@niken');

  // Countdown & Penutup
  setImg('c_foto_countdown', appData.foto_countdown);
  setImg('c_foto_penutup', appData.foto_penutup);

  // Rundown Acara
  const rdWrap = document.getElementById('rundown_container');
  if (rdWrap) {
    rdWrap.innerHTML = `
      <div class="event-card">
        <h2 class="font-script section-title">Akad Nikah</h2>
        <p class="section-desc">${appData.akad_waktu || ''}</p>
        <p class="section-desc">${appData.alamat_acara || ''}</p>
        <a href="${appData.maps_link || '#'}" target="_blank" class="btn-pill btn-gold btn-sm">Lihat Lokasi</a>
      </div>
      <div class="event-card" style="margin-top:16px;">
        <h2 class="font-script section-title">Resepsi / Syukuran</h2>
        <p class="section-desc">${appData.resepsi_waktu || ''}</p>
        <p class="section-desc">${appData.alamat_acara || ''}</p>
        <a href="${appData.maps_link || '#'}" target="_blank" class="btn-pill btn-gold btn-sm">Lihat Lokasi</a>
      </div>
    `;
  }

  // Love Story
  setImg('c_foto_story', appData.foto_story);
  const storyWrap = document.getElementById('story_container');
  if (storyWrap) {
    storyWrap.innerHTML = `<p class="section-desc">${appData.story_teks || ''}</p>`;
  }

  // Galeri Foto
  const galWrap = document.getElementById('galeri_container');
  if (galWrap && Array.isArray(appData.galeri)) {
    galWrap.innerHTML = appData.galeri
      .filter(Boolean)
      .map((src) => `<div class="photo-rounded" style="margin-bottom:12px;"><img src="${src}" alt="Galeri"></div>`)
      .join('');
  }

  // Live Streaming
  const liveSec = document.getElementById('sec_live');
  if (liveSec) {
    if (appData.live_url) {
      liveSec.style.display = '';
      setText('c_live_tanggal', appData.live_tanggal);
      setText('c_live_jam', appData.live_jam);
      const liveLink = document.getElementById('c_live_url');
      if (liveLink) {
        liveLink.href = appData.live_url;
        liveLink.textContent = 'Tonton Live';
      }
    } else {
      liveSec.style.display = 'none';
    }
  }

  // Amplop Digital
  setText('c_bank_nama', appData.bank_nama);
  setText('c_bank_norek', appData.bank_norek);
  setText('c_bank_an', appData.bank_an);

  // Musik
  const audio = document.getElementById('bgMusic');
  if (audio && appData.musik_url && audio.getAttribute('src') !== appData.musik_url) {
    audio.src = appData.musik_url;
  }
}

// Countdown Timer
let cdTimer;
function startCountdown() {
  if (cdTimer) clearInterval(cdTimer);
  const target = new Date(appData.tanggal_iso).getTime();
  const update = () => {
    const now = new Date().getTime();
    const diff = Math.max(0, target - now);
    const set = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(v).padStart(2, '0');
    };
    set('days', Math.floor(diff / (1000 * 60 * 60 * 24)));
    set('hours', Math.floor((diff / (1000 * 60 * 60)) % 24));
    set('minutes', Math.floor((diff / (1000 * 60)) % 60));
    set('seconds', Math.floor((diff / 1000) % 60));
  };
  update();
  cdTimer = setInterval(update, 1000);
}

// Event Listener Tombol-Tombol & Form
document.addEventListener('DOMContentLoaded', async () => {
  // 1. Tombol Buka Undangan
  const btnBuka = document.getElementById('btnBuka');
  const cover = document.getElementById('cover');
  const audio = document.getElementById('bgMusic');
  const btnMusic = document.getElementById('btnMusic');

  if (btnBuka && cover) {
    btnBuka.addEventListener('click', () => {
      cover.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      cover.style.opacity = '0';
      cover.style.transform = 'translateY(-100%)';
      setTimeout(() => { cover.style.display = 'none'; }, 600);
      if (audio) audio.play().catch(() => {});
    });
  }

  // 2. Tombol Musik
  if (btnMusic && audio) {
    btnMusic.addEventListener('click', () => {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    });
  }

  // 3. Tombol Amplop Digital
  const btnToggleRek = document.getElementById('btnToggleRek');
  const rekBox = document.getElementById('rekeningBox');
  if (btnToggleRek && rekBox) {
    rekBox.style.display = 'none';
    btnToggleRek.addEventListener('click', () => {
      rekBox.style.display = rekBox.style.display === 'none' ? 'block' : 'none';
    });
  }

  const btnCopyRek = document.getElementById('btnCopyRek');
  if (btnCopyRek) {
    btnCopyRek.addEventListener('click', () => {
      navigator.clipboard.writeText(appData.bank_norek || '');
      alert('Nomor rekening berhasil disalin!');
    });
  }

  // 4. Pilihan Kehadiran RSVP
  let statusHadir = 'Hadir';
  const btnHadir = document.getElementById('btnHadir');
  const btnTidak = document.getElementById('btnTidak');
  if (btnHadir && btnTidak) {
    btnHadir.addEventListener('click', () => {
      statusHadir = 'Hadir';
      btnHadir.classList.add('active-hadir');
      btnTidak.classList.remove('active-hadir');
    });
    btnTidak.addEventListener('click', () => {
      statusHadir = 'Tidak Hadir';
      btnTidak.classList.add('active-hadir');
      btnHadir.classList.remove('active-hadir');
    });
  }

  // 5. Form Ucapan RSVP
  const rsvpForm = document.getElementById('rsvpForm');
  const wishList = document.getElementById('wishList');
  if (rsvpForm && wishList) {
    const renderWishes = () => {
      const wishes = JSON.parse(localStorage.getItem('wishes_ronanda_niken') || '[]');
      wishList.innerHTML = wishes
        .map((w) => `
          <div class="wish-item" style="background:#fff;padding:10px;border-radius:8px;margin-top:8px;text-align:left;color:#333;">
            <strong>${w.nama}</strong> <small style="color:#4a6b8a;">(${w.hadir})</small>
            <p style="margin:4px 0 0;font-size:13px;">${w.ucapan}</p>
          </div>
        `)
        .join('');
    };
    renderWishes();
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('rsvp_nama').value.trim();
      const ucapan = document.getElementById('rsvp_ucapan').value.trim();
      if (!nama || !ucapan) return;
      const wishes = JSON.parse(localStorage.getItem('wishes_ronanda_niken') || '[]');
      wishes.unshift({ nama, ucapan, hadir: statusHadir });
      localStorage.setItem('wishes_ronanda_niken', JSON.stringify(wishes));
      rsvpForm.reset();
      renderWishes();
    });
  }

  // 6. Tampilkan data cache/default dulu, lalu ambil terbaru dari Supabase
  const cached = localStorage.getItem('undangan_ronanda_niken');
  if (cached) {
    try { appData = { ...DEFAULT_DATA, ...JSON.parse(cached) }; } catch {}
  }
  renderInvitation();
  startCountdown();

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
tnToggleRek.addEventListener('click', () => {
      rekBox.style.display = rekBox.style.display === 'none' ? 'block' : 'none';
    });
  }

  const btnCopyRek = document.getElementById('btnCopyRek');
  if (btnCopyRek) {
    btnCopyRek.addEventListener('click', () => {
      navigator.clipboard.writeText(appData.bank_norek || '');
      alert('Nomor rekening berhasil disalin!');
    });
  }

  // 4. Pilihan Kehadiran RSVP
  let statusHadir = 'Hadir';
  const btnHadir = document.getElementById('btnHadir');
  const btnTidak = document.getElementById('btnTidak');
  if (btnHadir && btnTidak) {
    btnHadir.addEventListener('click', () => {
      statusHadir = 'Hadir';
      btnHadir.classList.add('active-hadir');
      btnTidak.classList.remove('active-hadir');
    });
    btnTidak.addEventListener('click', () => {
      statusHadir = 'Tidak Hadir';
      btnTidak.classList.add('active-hadir');
      btnHadir.classList.remove('active-hadir');
    });
  }

  // 5. Form Ucapan RSVP
  const rsvpForm = document.getElementById('rsvpForm');
  const wishList = document.getElementById('wishList');
  if (rsvpForm && wishList) {
    const renderWishes = () => {
      const wishes = JSON.parse(localStorage.getItem('wishes_ronanda_niken') || '[]');
      wishList.innerHTML = wishes.map((w) => `
        <div class="wish-item" style="background:#fff;padding:10px;border-radius:8px;margin-top:8px;text-align:left;color:#333;">
          <strong>${w.nama}</strong> <small style="color:#4a6b8a;">(${w.hadir})</small>
          <p style="margin:4px 0 0;font-size:13px;">${w.ucapan}</p>
        </div>
      `).join('');
    };
    renderWishes();
    rsvpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nama = document.getElementById('rsvp_nama').value.trim();
      const ucapan = document.getElementById('rsvp_ucapan').value.trim();
      if (!nama || !ucapan) return;
      const wishes = JSON.parse(localStorage.getItem('wishes_ronanda_niken') || '[]');
      wishes.unshift({ nama, ucapan, hadir: statusHadir });
      localStorage.setItem('wishes_ronanda_niken', JSON.stringify(wishes));
      rsvpForm.reset();
      renderWishes();
    });
  }

  // 6. Tampilkan data cache/default dulu, lalu sinkron dari Supabase
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try { appData = { ...DEFAULT_DATA, ...JSON.parse(cached) }; } catch (e) {}
  }
  renderInvitation();
  startCountdown();

  if (typeof loadInvitationFromCloud === 'function') {
    const cloudData = await loadInvitationFromCloud();
    if (cloudData) {
      appData = { ...DEFAULT_DATA, ...cloudData };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
      renderInvitation();
      startCountdown();
    }
  }
});
