const STORAGE_KEY = 'undangan_ronanda_niken_v1';
const WISHES_KEY = 'ucapan_ronanda_niken_v1';
const MUSIC_DB_NAME = 'undangan_music_db';
const MUSIC_STORE = 'audio_store';
const MUSIC_KEY = 'bg_music';


const DEFAULT_DATA = {
  // Data Mempelai
  nama_pria_pendek: 'Ronanda',
  nama_pria_lengkap: 'Ronanda Apriyandi, S.IP.',
  ortu_pria: 'Putra Ke-2 dari Bapak Hendi & Ibu Heni Hendrawati',
  ig_pria: 'https://www.instagram.com/_r.apriyandi?hvrq=b3U2MWkxNnp4OWNz',
  ig_pria_user: '@_r.apriyandi',

  nama_wanita_pendek: 'Niken',
  nama_wanita_lengkap: 'Niken Deliana Salsa',
  ortu_wanita: 'Putri Ke-1 dari Bapak Ade Sudirman & Ibu Siti Nurhaetunah',
  ig_wanita: 'https://instagram.com/nidelia_',
  ig_wanita_user: '@nidelia_',

  // Waktu & Tanggal Acara
  tanggal_teks: '08 . 01 . 2027',
  tanggal_iso: '2027-01-08T09:00:00',

  // Lokasi Acara
  alamat_acara: 'Kp. Pasir Haur, Des. Malingping Utara, Kec. Malingping, Kab. Lebak, Banten',

  // File Foto (Tinggal ganti nama file di folder)
  foto_cover: 'cover.jpg',
  foto_countdown: 'countdown.jpg',
  foto_ayat: 'ayat.jpg',
  foto_pria: 'pria.jpg',
  foto_wanita: 'wanita.jpg',
  foto_story: 'story.jpg',
  foto_penutup: 'penutup.jpg',
  galeri: [
    'galeri1.jpg',
    'galeri2.jpg',
    'galeri3.jpg',
    'galeri4.jpg',
    'galeri5.jpg',
    'galeri6.jpg',
    'galeri7.jpg',
    'galeri8.jpg',
    'galeri9.jpg',
    'galeri10.jpg',
    'galeri11.jpg',
    
    
  ]
};

  

let appData = loadData();
let statusHadir = 'Hadir';
let countdownTimer = null;

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return Object.assign({}, structuredClone(DEFAULT_DATA), JSON.parse(saved));
  } catch (e) {}
  return structuredClone(DEFAULT_DATA);
}

function getGuestName() {
  const params = new URLSearchParams(window.location.search);
  return params.get('to') || 'Tamu Undangan';
}

function renderInvitation() {
  const guest = getGuestName();
  document.getElementById('c_nama_tamu').textContent = guest;
  const rsvpNama = document.getElementById('rsvp_nama');
  if (guest !== 'Tamu Undangan' && !rsvpNama.value) rsvpNama.value = guest;

  document.title = `The Wedding of ${appData.panggilan_pria} & ${appData.panggilan_wanita}`;
  document.getElementById('c_judul_cover').textContent = appData.judul_cover;
  document.getElementById('c_cover_names').textContent = `${appData.panggilan_pria} & ${appData.panggilan_wanita}`;
  document.getElementById('c_hero_names').innerHTML = `${appData.panggilan_pria}<br>&amp; ${appData.panggilan_wanita}`;
  document.getElementById('c_footer_names').textContent = `${appData.panggilan_pria} & ${appData.panggilan_wanita}`;
  document.getElementById('c_tanggal_teks').textContent = appData.tanggal_teks;

  document.getElementById('cover').style.backgroundImage =
    `linear-gradient(to bottom, rgba(40,52,64,0.28), rgba(30,40,52,0.62)), url('${appData.bg_cover}')`;
  document.getElementById('hero_section').style.backgroundImage =
    `linear-gradient(rgba(235,241,247,0.78), rgba(235,241,247,0.92)), url('${appData.bg_cover}')`;

  document.getElementById('c_foto_ayat').src = appData.foto_ayat;
  document.getElementById('c_foto_story').src = appData.foto_ayat;
  document.getElementById('c_foto_countdown').src = appData.foto_countdown;
  document.getElementById('c_foto_penutup').src = appData.foto_penutup;

  document.getElementById('c_ayat_teks').textContent = `"${appData.ayat_teks}"`;
  document.getElementById('c_ayat_sumber').textContent = appData.ayat_sumber;

  document.getElementById('c_foto_pria').src = appData.foto_pria;
  document.getElementById('c_nama_pria').textContent = appData.nama_pria;
  document.getElementById('c_ortu_pria').textContent = appData.ortu_pria;
  document.getElementById('c_ig_pria').href = appData.ig_pria || '#';
  document.getElementById('c_ig_pria').style.display = appData.ig_pria ? 'inline-flex' : 'none';

  document.getElementById('c_foto_wanita').src = appData.foto_wanita;
  document.getElementById('c_nama_wanita').textContent = appData.nama_wanita;
  document.getElementById('c_ortu_wanita').textContent = appData.ortu_wanita;
  document.getElementById('c_ig_wanita').href = appData.ig_wanita || '#';
  document.getElementById('c_ig_wanita').style.display = appData.ig_wanita ? 'inline-flex' : 'none';

  document.getElementById('sec_gunungan').style.display = appData.show_gunungan ? 'flex' : 'none';
  document.getElementById('sec_ayat').style.display = appData.show_ayat ? 'block' : 'none';
  document.getElementById('sec_countdown').style.display = appData.show_countdown ? 'block' : 'none';
  document.getElementById('sec_rundown').style.display = (appData.show_rundown && appData.rundown.length) ? 'block' : 'none';
  document.getElementById('sec_story').style.display = (appData.show_story && appData.stories.length) ? 'block' : 'none';
  document.getElementById('sec_galeri').style.display = appData.show_galeri ? 'block' : 'none';
  document.getElementById('sec_live').style.display = appData.show_live ? 'block' : 'none';
  document.getElementById('sec_amplop').style.display = appData.show_amplop ? 'block' : 'none';
  document.getElementById('sec_rsvp').style.display = appData.show_rsvp ? 'block' : 'none';

  // Rundown
  const rWrap = document.getElementById('rundown_container');
  rWrap.innerHTML = '';
  appData.rundown.forEach((ac) => {
    const card = document.createElement('div');
    card.className = 'event-card';
    card.innerHTML = `
      <h2 class="font-script section-title">${ac.judul || ''}</h2>
      <p class="font-serif event-date">${ac.tanggal || ''}</p>
      <p class="event-jam">Pukul : ${ac.jam || ''}</p>
      <svg class="pin-icon" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>
      <p class="event-place">${ac.tempat_label || ''}</p>
      <p class="event-address">${ac.alamat || ''}</p>
      ${ac.maps ? `<a href="${ac.maps}" target="_blank" class="btn-pill btn-gold btn-sm">Lihat Lokasi</a>` : ''}
    `;
    rWrap.appendChild(card);
  });

  // Stories
  const sWrap = document.getElementById('story_container');
  sWrap.innerHTML = '';
  appData.stories.forEach((st) => {
    const item = document.createElement('div');
    item.className = 'story-item';
    item.innerHTML = `<h4 class="font-script">${st.judul || ''}</h4><p>${st.isi || ''}</p>`;
    sWrap.appendChild(item);
  });

  // Galeri (pemisah baris baru agar Base64 aman)
  const urls = (appData.galeri_urls || '').split(/\n/).map((s) => s.trim()).filter(Boolean);
  const gWrap = document.getElementById('galeri_container');
  gWrap.innerHTML = '';
  if (urls.length > 0) {
    const main = document.createElement('div');
    main.className = 'gal-main';
    main.innerHTML = `<img src="${urls[0]}" alt="Galeri Utama">`;
    gWrap.appendChild(main);
  }
  if (urls.length > 1) {
    const grid = document.createElement('div');
    grid.className = 'gal-grid';
    urls.slice(1).forEach((u, i) => {
      const img = document.createElement('img');
      img.src = u;
      img.alt = `Galeri ${i + 2}`;
      grid.appendChild(img);
    });
    gWrap.appendChild(grid);
  }

  // Live & Amplop
  document.getElementById('c_live_tanggal').textContent = appData.live_tanggal;
  document.getElementById('c_live_jam').textContent = `Pukul : ${appData.live_jam}`;
  document.getElementById('c_live_url').textContent = appData.live_label;
  document.getElementById('c_live_url').href = appData.live_url || '#';

  document.getElementById('c_bank_nama').textContent = appData.bank_nama;
  document.getElementById('c_bank_norek').textContent = appData.bank_norek;
  document.getElementById('c_bank_an').textContent = `a.n. ${appData.bank_an}`;

  startCountdown();
}

function startCountdown() {
  if (countdownTimer) clearInterval(countdownTimer);
  const target = new Date(appData.tanggal_countdown).getTime();
  const update = () => {
    const diff = target - Date.now();
    if (diff > 0) {
      document.getElementById('days').textContent = Math.floor(diff / 86400000);
      document.getElementById('hours').textContent = Math.floor((diff % 86400000) / 3600000);
      document.getElementById('minutes').textContent = Math.floor((diff % 3600000) / 60000);
      document.getElementById('seconds').textContent = Math.floor((diff % 60000) / 1000);
    }
  };
  update();
  countdownTimer = setInterval(update, 1000);
}

// RSVP (localStorage)
function loadWishes() {
  try { return JSON.parse(localStorage.getItem(WISHES_KEY) || '[]'); } catch (e) { return []; }
}
function renderWishes() {
  const list = loadWishes();
  const box = document.getElementById('wishList');
  if (!list.length) {
    box.innerHTML = '<p style="text-align:center;font-size:0.8rem;color:#888;">Belum ada ucapan.</p>';
    return;
  }
  box.innerHTML = list.map((item) => {
    const init = (item.nama || 'T').charAt(0).toUpperCase();
    const color = item.kehadiran === 'Hadir' ? '#16a34a' : '#dc2626';
    return `
      <div class="wish-item">
        <div class="wish-avatar">${init}</div>
        <div>
          <strong>${item.nama}</strong>
          <span style="color:${color};font-size:0.75rem;font-weight:600;">• ${item.kehadiran}</span>
          <div style="font-size:0.7rem;color:#888;margin:2px 0;">${item.waktu}</div>
          <p>${item.ucapan}</p>
        </div>
      </div>`;
  }).join('');
}

// MUSIK LATAR (IndexedDB)
const bgMusic = document.getElementById('bgMusic');
const btnMusic = document.getElementById('btnMusic');
const musicIcon = document.getElementById('musicIcon');
let isPlaying = false;
let currentMusicUrl = null;

function openMusicDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(MUSIC_DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(MUSIC_STORE)) {
        req.result.createObjectStore(MUSIC_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function loadMusicBlob() {
  const db = await openMusicDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(MUSIC_STORE, 'readonly');
    const req = tx.objectStore(MUSIC_STORE).get(MUSIC_KEY);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  });
}

async function initSavedMusic() {
  try {
    const saved = await loadMusicBlob();
    if (saved && saved.blob && bgMusic) {
      if (currentMusicUrl) URL.revokeObjectURL(currentMusicUrl);
      currentMusicUrl = URL.createObjectURL(saved.blob);
      bgMusic.src = currentMusicUrl;
      bgMusic.load();
    }
  } catch (e) {
    console.log('Gagal memuat musik:', e);
  }
}

function playMusic() {
  if (!bgMusic || !bgMusic.src) return;
  bgMusic.play().then(() => {
    isPlaying = true;
    btnMusic.classList.add('playing');
    btnMusic.classList.remove('paused');
    musicIcon.textContent = '♪';
  }).catch(() => {});
}

function pauseMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  isPlaying = false;
  btnMusic.classList.remove('playing');
  btnMusic.classList.add('paused');
  musicIcon.textContent = '✕';
}

// ANIMASI SCROLL
function initScrollAnimations() {
  const targets = document.querySelectorAll(
    '.gunungan-wrap, section .event-card, section .photo-rounded, section .photo-oval, ' +
    '.ayat-text, .ayat-sumber, .countdown, .countdown-photo, .title-white, ' +
    '.section-title, .story-item, .gal-main, .gal-grid img, .arch-footer'
  );
  targets.forEach((el) => {
    el.classList.add('reveal');
    if (el.classList.contains('photo-oval') || el.classList.contains('photo-rounded') || el.classList.contains('gunungan-wrap')) {
      el.classList.add('reveal-zoom');
    }
  });
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -30px 0px' });
  targets.forEach((el) => observer.observe(el));
}

// EVENTS
document.getElementById('btnBuka').addEventListener('click', () => {
  document.getElementById('cover').classList.add('hide');
  const hero = document.getElementById('hero_section');
  if (hero) {
    hero.classList.remove('is-opened');
    void hero.offsetWidth;
    hero.classList.add('is-opened');
  }
  playMusic();
});

if (btnMusic) {
  btnMusic.addEventListener('click', () => {
    if (isPlaying) pauseMusic();
    else playMusic();
  });
}

document.getElementById('btnToggleRek').addEventListener('click', () => {
  const box = document.getElementById('rekeningBox');
  box.style.display = box.style.display === 'block' ? 'none' : 'block';
});

document.getElementById('btnCopyRek').addEventListener('click', () => {
  navigator.clipboard.writeText(appData.bank_norek).then(() => {
    alert(`Nomor rekening disalin: ${appData.bank_norek}`);
  });
});

document.getElementById('btnHadir').addEventListener('click', () => {
  statusHadir = 'Hadir';
  document.getElementById('btnHadir').className = 'hadir-btn active-hadir';
  document.getElementById('btnTidak').className = 'hadir-btn';
});

document.getElementById('btnTidak').addEventListener('click', () => {
  statusHadir = 'Tidak Hadir';
  document.getElementById('btnHadir').className = 'hadir-btn';
  document.getElementById('btnTidak').className = 'hadir-btn active-tidak';
});

document.getElementById('rsvpForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = document.getElementById('rsvp_nama').value.trim();
  const ucapan = document.getElementById('rsvp_ucapan').value.trim();
  const waktu = new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' });
  const list = loadWishes();
  list.unshift({ nama, ucapan, kehadiran: statusHadir, waktu });
  localStorage.setItem(WISHES_KEY, JSON.stringify(list));
  document.getElementById('rsvp_ucapan').value = '';
  renderWishes();
  alert('Terima kasih atas ucapan dan doanya!');
});

renderInvitation();
renderWishes();
initSavedMusic();
initScrollAnimations();
