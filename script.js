const STORAGE_KEY = 'undangan_ronanda_niken_v1';

const DEFAULT_DATA = {
  show_gunungan: true,
  show_ayat: true,
  show_countdown: true,
  show_rundown: true,
  show_story: true,
  show_galeri: true,
  show_live: true,
  show_amplop: true,
  show_rsvp: true,

  judul_cover: 'THE WEDDING OF',
  panggilan_pria: 'Ronanda',
  panggilan_wanita: 'Niken',
  tanggal_teks: '08 . 01 . 2027',
  tanggal_countdown: '2027-01-08T08:00',

  bg_cover: 'cover.jpg',
  foto_ayat: 'ayat.jpg',
  foto_countdown: 'countdown.jpg',
  foto_penutup: 'penutup.jpg',
  foto_story: 'story.jpg',

  ayat_teks: 'Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.',
  ayat_sumber: '(Qs. Ar-Rum : 21)',

  foto_pria: 'pria.jpg',
  nama_pria: 'Ronanda Apriyandi, S.IP.',
  ortu_pria: 'Putra Ke-2 dari Bapak Hendi\n& Ibu Heni Hendrawati',
  ig_pria: 'https://instagram.com',
  ig_pria_user: '@ronanda',

  foto_wanita: 'wanita.jpg',
  nama_wanita: 'Niken Deliana Salsa',
  ortu_wanita: 'Putri Ke-1 dari Bapak Ade Sudirman\n& Ibu Siti Nurhaetunah',
  ig_wanita: 'https://instagram.com',
  ig_wanita_user: '@niken',

  rundown: [
    { judul: 'Akad Nikah', tanggal: 'Jumat, 8 Januari 2027', jam: '08.00 - 10.00 WIB', tempat_label: 'KEDIAMAN MEMPELAI', alamat: 'Kp. Pasir Haur, RT/RW 002/001,\nDes. Malingping Utara, Kec. Malingping, Kab. Lebak - Banten', maps: 'https://maps.google.com' },
    { judul: 'Resepsi', tanggal: 'Jumat, 8 Januari 2027', jam: '10.00 WIB - Selesai', tempat_label: 'KEDIAMAN MEMPELAI', alamat: 'Kp. Pasir Haur, RT/RW 002/001,\nDes. Malingping Utara, Kec. Malingping, Kab. Lebak - Banten', maps: 'https://maps.google.com' }
  ],
  stories: [
    { judul: 'Awal Cerita', isi: 'Berawal dari pertemuan sederhana, kami saling mengenal dan berbagi cerita hingga tumbuh rasa nyaman.' },
    { judul: 'Lamaran', isi: 'Dengan niat tulus dan restu keluarga, kami melangkah ke tahap yang lebih serius.' },
    { judul: 'Pernikahan', isi: 'Kini kami menanti hari istimewa untuk dipersatukan dalam ikatan suci pernikahan.' }
  ],
  galeri_urls: 'galeri1.jpg\ngaleri2.jpg\ngaleri3.jpg\ngaleri4.jpg\ngaleri5.jpg\ngaleri6.jpg\ngaleri7.jpg',
  live_tanggal: 'Jumat, 8 Januari 2027',
  live_jam: '08.00 WIB',
  live_label: '@ronanda.niken',
  live_url: 'https://instagram.com',
  bank_nama: 'Bank BCA',
  bank_norek: '1234567890',
  bank_an: 'Ronanda Apriyandi',
  musik_url: 'musik.mp3'
};

let appData = { ...DEFAULT_DATA };
let cdTimer = null;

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

  // 1. SAKLAR ON/OFF 9 BAGIAN
  const toggleSec = (id, key) => {
    const el = document.getElementById(id);
    if (el) el.style.display = appData[key] === false ? 'none' : '';
  };
  toggleSec('sec_gunungan', 'show_gunungan');
  toggleSec('sec_ayat', 'show_ayat');
  toggleSec('sec_countdown', 'show_countdown');
  toggleSec('sec_rundown', 'show_rundown');
  toggleSec('sec_story', 'show_story');
  toggleSec('sec_galeri', 'show_galeri');
  toggleSec('sec_live', 'show_live');
  toggleSec('sec_amplop', 'show_amplop');
  toggleSec('sec_rsvp', 'show_rsvp');

  // 2. COVER & HERO
  const pPria = appData.panggilan_pria || 'Ronanda';
  const pWanita = appData.panggilan_wanita || 'Niken';
  setText('c_judul_cover', appData.judul_cover || 'THE WEDDING OF');
  setText('c_cover_names', `${pPria} & ${pWanita}`);
  setHTML('c_hero_names', `${pPria}<br>&amp; ${pWanita}`);
  setText('c_footer_names', `${pPria} & ${pWanita}`);
  setText('c_nama_tamu', getGuestName());
  setText('c_tanggal_teks', appData.tanggal_teks || '08 . 01 . 2027');

  const coverEl = document.getElementById('cover');
  if (coverEl && appData.bg_cover) {
    coverEl.style.backgroundImage = `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url('${appData.bg_cover}')`;
    coverEl.style.backgroundSize = 'cover';
    coverEl.style.backgroundPosition = 'center';
  }

  // 3. AYAT
  setImg('c_foto_ayat', appData.foto_ayat);
  setText('c_ayat_teks', appData.ayat_teks);
  setText('c_ayat_sumber', appData.ayat_sumber);

  // 4. MEMPELAI
  setImg('c_foto_pria', appData.foto_pria);
  setText('c_nama_pria', appData.nama_pria);
  setHTML('c_ortu_pria', (appData.ortu_pria || '').replace(/\n/g, '<br>'));
  const igPria = document.getElementById('c_ig_pria');
  if (igPria) igPria.href = appData.ig_pria || '#';
  setText('c_ig_pria_user', appData.ig_pria_user || '@ronanda');

  setImg('c_foto_wanita', appData.foto_wanita);
  setText('c_nama_wanita', appData.nama_wanita);
  setHTML('c_ortu_wanita', (appData.ortu_wanita || '').replace(/\n/g, '<br>'));
  const igWanita = document.getElementById('c_ig_wanita');
  if (igWanita) igWanita.href = appData.ig_wanita || '#';
  setText('c_ig_wanita_user', appData.ig_wanita_user || '@niken');

  // 5. COUNTDOWN & PENUTUP
  setImg('c_foto_countdown', appData.foto_countdown);
  setImg('c_foto_penutup', appData.foto_penutup);

  // 6. RUNDOWN ACARA (DINAMIS DARI ADMIN)
  const rdWrap = document.getElementById('rundown_container');
  if (rdWrap && Array.isArray(appData.rundown)) {
    rdWrap.innerHTML = appData.rundown.map((item) => `
      <div class="event-card" style="margin-bottom:16px;">
        <h2 class="font-script section-title">${item.judul || ''}</h2>
        <p class="section-desc"><strong>${item.tanggal || ''}</strong><br>${item.jam || ''}</p>
        <p class="section-desc"><strong>${item.tempat_label || ''}</strong><br>${(item.alamat || '').replace(/\n/g, '<br>')}</p>
        ${item.maps ? `<a href="${item.maps}" target="_blank" class="btn-pill btn-gold btn-sm">Lihat Lokasi</a>` : ''}
      </div>
    `).join('');
  }

  // 7. LOVE STORY (DINAMIS DARI ADMIN)
  setImg('c_foto_story', appData.foto_story || appData.foto_ayat);
  const storyWrap = document.getElementById('story_container');
  if (storyWrap && Array.isArray(appData.stories)) {
    storyWrap.innerHTML = appData.stories.map((s) => `
      <div class="event-card" style="margin-top:12px;">
        <h3 class="font-serif" style="margin:0 0 6px;">${s.judul || ''}</h3>
        <p class="section-desc" style="margin:0;">${s.isi || ''}</p>
      </div>
    `).join('');
  }

  // 8. GALERI FOTO (mendukung format array "galeri" & teks "galeri_urls")
  const galWrap = document.getElementById('galeri_container');
  if (galWrap) {
    let urls = [];
    if (Array.isArray(appData.galeri) && appData.galeri.length > 0) {
      urls = appData.galeri;
    } else if (typeof appData.galeri_urls === 'string' && appData.galeri_urls.trim() !== '') {
      urls = appData.galeri_urls.split(/\n/).map((s) => s.trim()).filter(Boolean);
    }
    galWrap.innerHTML = urls.map((src) => `
      <div class="photo-rounded" style="margin-bottom:12px;">
        <img src="${src}" alt="Galeri">
      </div>
    `).join('');
  }

  // 9. LIVE STREAMING
  setText('c_live_tanggal', appData.live_tanggal);
  setText('c_live_jam', appData.live_jam);
  const liveLink = document.getElementById('c_live_url');
  if (liveLink) {
    liveLink.href = appData.live_url || '#';
    liveLink.textContent = appData.live_label || 'Tonton Live';
  }

  // 10. AMPLOP DIGITAL
  setText('c_bank_nama', appData.bank_nama);
  setText('c_bank_norek', appData.bank_norek);
  setText('c_bank_an', appData.bank_an);

  // 11. MUSIK
  const audio = document.getElementById('bgMusic');
  if (audio && appData.musik_url && audio.getAttribute('src') !== appData.musik_url) {
    audio.src = appData.musik_url;
  }
}

function startCountdown() {
  if (cdTimer) clearInterval(cdTimer);
  const target = new Date(appData.tanggal_countdown || '2027-01-08T08:00').getTime();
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

document.addEventListener('DOMContentLoaded', async () => {
  // 1. Definisikan elemen terlebih dahulu
  const btnBuka = document.getElementById('btnBuka');
  const cover = document.getElementById('cover');
  const audio = document.getElementById('bgMusic');
  const btnMusic = document.getElementById('btnMusic');

  // 2. Kunci scroll saat awal load
  document.body.classList.add('locked');

  // 3. Tombol Buka Undangan (buka kunci scroll + putar musik)
  if (btnBuka && cover) {
    btnBuka.addEventListener('click', () => {
      document.body.classList.remove('locked');
      cover.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      cover.style.opacity = '0';
      cover.style.transform = 'translateY(-100%)';
      setTimeout(() => { cover.style.display = 'none'; }, 600);
      if (audio) audio.play().catch(() => {});
    });
  }

  // 4. Tombol Musik
  if (btnMusic && audio) {
    btnMusic.addEventListener('click', () => {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
    });
  }

  // 5. Tombol Amplop Digital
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

  // 6. Pilihan Kehadiran RSVP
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

  // 7. Form Ucapan RSVP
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

  // 8. Animasi reveal saat di-scroll
  const revealTargets = document.querySelectorAll(
    'section > *, .event-card, .photo-oval, .photo-rounded, .countdown, .arch-footer'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    },
    { threshold: 0.12 }
  );
  revealTargets.forEach((el) => revealObserver.observe(el));

  // 9. Tampilkan data cache/default dulu, lalu sinkron dari Supabase
  const cached = localStorage.getItem(STORAGE_KEY);
  if (cached) {
    try { appData = { ...DEFAULT_DATA, ...JSON.parse(cached) }; } catch (e) {}
  }
  renderInvitation();
  startCountdown();

  if (typeof loadInvitationFromCloud === 'function') {
    try {
      console.log('Mencoba mengambil data dari Supabase...');
      const cloudData = await loadInvitationFromCloud();
      if (cloudData) {
        console.log('Data cloud diterima:', cloudData);
        const cleanCloud = Object.fromEntries(
          Object.entries(cloudData).filter(([_, v]) => v !== '' && v !== null && v !== undefined)
        );
        appData = { ...DEFAULT_DATA, ...cleanCloud };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
        renderInvitation();
        startCountdown();
        console.log('Tampilan berhasil diperbarui dengan data cloud.');
      } else {
        console.log('Data cloud kosong, menggunakan default.');
      }
    } catch (err) {
      console.error('Gagal memuat data dari Supabase:', err);
    }
  } else {
    console.log('Fungsi loadInvitationFromCloud tidak ditemukan.');
  }
});
