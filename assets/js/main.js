/* =========================================================
   LOGIKA WEBSITE (full JavaScript, tanpa PHP / database)
   - Data akun, sesi login, dan reservasi disimpan di localStorage browser.
   - Isi konten (teks, foto, harga, kamar) ada di assets/js/data.js
========================================================= */
const $ = s => document.querySelector(s);

/* ---------- Fungsi bantu ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' }[c]));
const rupiah = n => 'Rp ' + String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const query = new URLSearchParams(location.search);

/* ---------- Penyimpanan (pengganti file JSON + session PHP) ---------- */
const KEY_USERS = 'hotel_users', KEY_BOOKINGS = 'hotel_bookings', KEY_SESSION = 'hotel_session';
function load(key, fallback) { try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch (_) { return fallback; } }
function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) { } }
const loadUsers = () => load(KEY_USERS, {});
const loadBookings = () => { const b = load(KEY_BOOKINGS, null); return Array.isArray(b) ? b : BOOKINGS_AWAL.slice(); };
const saveBookings = b => save(KEY_BOOKINGS, b);
const user = () => load(KEY_SESSION, null);

/* Hash password (SHA-256 murni JS). Catatan: ini untuk demo tugas, bukan keamanan sungguhan. */
const sha256 = (() => {
  const frac = x => ((x - Math.floor(x)) * 4294967296) | 0, K = [], H0 = [];
  for (let n = 2; K.length < 64; n++) {
    let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; }
    if (p) { if (H0.length < 8) H0.push(frac(Math.pow(n, 1 / 2))); K.push(frac(Math.pow(n, 1 / 3))); }
  }
  const ror = (x, n) => (x >>> n) | (x << (32 - n));
  return str => {
    const bytes = Array.from(new TextEncoder().encode(str)), bits = bytes.length * 8;
    bytes.push(0x80); while (bytes.length % 64 !== 56) bytes.push(0);
    const hi = Math.floor(bits / 4294967296), lo = bits >>> 0;
    bytes.push(hi >>> 24 & 255, hi >>> 16 & 255, hi >>> 8 & 255, hi & 255, lo >>> 24 & 255, lo >>> 16 & 255, lo >>> 8 & 255, lo & 255);
    let h = H0.slice();
    for (let o = 0; o < bytes.length; o += 64) {
      const w = new Array(64);
      for (let i = 0; i < 16; i++) w[i] = (bytes[o + 4 * i] << 24) | (bytes[o + 4 * i + 1] << 16) | (bytes[o + 4 * i + 2] << 8) | bytes[o + 4 * i + 3];
      for (let i = 16; i < 64; i++) {
        const a = w[i - 15], b = w[i - 2];
        w[i] = (w[i - 16] + (ror(a, 7) ^ ror(a, 18) ^ (a >>> 3)) + w[i - 7] + (ror(b, 17) ^ ror(b, 19) ^ (b >>> 10))) | 0;
      }
      let [a, b, c, d, e, f, g, hh] = h;
      for (let i = 0; i < 64; i++) {
        const t1 = (hh + (ror(e, 6) ^ ror(e, 11) ^ ror(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
        const t2 = ((ror(a, 2) ^ ror(a, 13) ^ ror(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
        hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      h = h.map((v, i) => (v + [a, b, c, d, e, f, g, hh][i]) | 0);
    }
    return h.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  };
})();

/* Cek ketersediaan kamar (sama seperti is_available di versi PHP) */

function isAvailable(room, a, b, bookings, units) {
  const n = bookings.filter(x =>
    x.room === room &&
    x.status !== 'cancelled' &&
    a < x.out &&
    b > x.in
  ).length;

  return n < units;
}

/* ---------- Header & footer (dipakai semua halaman) ---------- */
function renderLayout() {
  const cur = location.pathname.split('/').pop() || 'index.html';
  const links = NAV.map(n => `<a href="${esc(n.file)}" class="${cur === n.file ? 'on' : ''}">${esc(n.label)}</a>`).join('');
  const auth = user()
    ? `<a href="profile.html" class="${cur === 'profile.html' ? 'on' : ''}"> Profil</a><a href="#" data-logout class="btn sm">Keluar</a>`
    : `<a href="login.html" class="btn sm">Masuk / Daftar</a>`;
  const header = `<header class="nav"><div class="wrap nav-in">
    <a class="brand" href="index.html">
      <img src="${esc(LOGO)}" alt="Logo ${esc(HOTEL)}" class="brand-logo">
      <span class="brand-name">${esc(HOTEL)}</span>
    </a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">☰</button>
    <nav id="menu">${links}${auth}</nav>
  </div></header>`;
  const main = $('main');
  main.insertAdjacentHTML('beforebegin', header);
  main.insertAdjacentHTML('afterend', `<footer><div class="wrap">${esc(FOOTER_TEXT)}</div></footer>`);
  document.title = document.title + ' | ' + HOTEL;
  document.querySelectorAll('[data-hotel]').forEach(el => el.textContent = HOTEL);

  // Menu mobile
  const burger = $('#burger'), menu = $('#menu');
  burger.addEventListener('click', () => { const o = menu.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  // Keluar
  document.querySelectorAll('[data-logout]').forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault(); try { localStorage.removeItem(KEY_SESSION); } catch (_) { } location.href = 'index.html';
  }));
}

/* ---------- Beranda ---------- */
function initIndex() {
  $('#promo-grid').innerHTML = PROMO.map((p, i) => `<article class="card">
    <img src="${esc(p.photo)}" alt="Promo ${i + 1}" class="photo">
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.desc)}</p>
  </article>`).join('');
  $('#room-grid').innerHTML = Object.entries(ROOMS).map(([k, r]) => `<article class="card">
    <img src="${esc(r.homePhoto)}" alt="${esc(r.name)}" class="photo">
    <h3>${esc(r.name)}</h3>
    <p>Mulai <b>${rupiah(r.price)}</b> / malam</p>
    <a class="btn sm" href="rooms.html#${esc(k)}">Lihat detail</a>
  </article>`).join('');
}

/* ---------- Tipe Kamar ---------- */
function initRooms() {
  $('#room-list').insertAdjacentHTML('beforeend', '<div class="room-track">' + Object.entries(ROOMS).map(([k, r]) => `<article class="room split" id="${esc(k)}">
    <img src="${esc(r.photo)}" alt="Foto ${esc(r.name)}" class="photo">
    <div>
      <h2>${esc(r.name)}</h2>
      <p>${esc(r.desc)}</p>
      <p>Kapasitas maks. <b>${+r.capacity} orang</b></p>
      <ul class="chips">${r.facilities.map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <p class="price">${rupiah(r.price)} <small>/ malam</small></p>
      <a class="btn" href="reservasi.html?room=${encodeURIComponent(k)}">Reservasi</a>
    </div>
  </article>`).join('') + '</div>');
  // buka kamar sesuai #id setelah kartu dibuat
  if (location.hash) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
}

/* ---------- Tentang ---------- */
function initTentang() {
  $('#feature-grid').innerHTML = FEATURES.map(f => `<article class="card">
    <img src="${esc(f.photo)}" alt="${esc(f.name)} " class="photo">
    <h3>${esc(f.name)}</h3>
    <p>${esc(f.description)}</p>
  </article>`).join('');
  $('#team-grid').innerHTML = TEAM.map(m => `<article class="card center">
    <img src="${esc(m.photo)}" alt="${esc(m.name)}" class="avatar">
    <h3>${esc(m.name)}</h3>
    <p>${esc(m.position)}</p>
  </article>`).join('');
}

/* ---------- Kontak ---------- */
function initContact() {
  document.querySelectorAll('[data-contact]').forEach(el => el.textContent = CONTACT[el.dataset.contact]);
  $('#contact-photo').src = CONTACT_PHOTO;
  const f = $('#contact-form'), ok = $('#contact-ok'), u = user();
  const fill = () => { f.elements['name'].value = u?.name ?? ''; f.elements['email'].value = u?.email ?? ''; };
  fill();
  f.addEventListener('submit', ev => {
    ev.preventDefault();
    if (f.elements['msg'].value.trim() === '') return;
    f.reset(); fill(); ok.hidden = false; // demo: pesan tidak disimpan
  });
}

/* ---------- Masuk / Daftar ---------- */
function initLogin(next) {
  const err = $('#login-err'), fLogin = $('#f-login'), fReg = $('#f-register');
  if (query.has('next')) $('#next-note').hidden = false;
  // Tab login/daftar
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.tabs button').forEach(x => x.classList.toggle('on', x === b));
    fLogin.hidden = b.dataset.tab !== 'login'; fReg.hidden = b.dataset.tab !== 'register';
  }));
  const fail = msg => { err.textContent = msg; err.hidden = false; };
  const done = (name, email) => { save(KEY_SESSION, { name, email }); location.href = next; };

  fLogin.addEventListener('submit', ev => {
    ev.preventDefault();
    const email = fLogin.elements['email'].value.trim().toLowerCase(), pw = fLogin.elements['password'].value, users = loadUsers();
    if (users[email] && sha256(pw) === users[email].hash) return done(users[email].name, email);
    fail('Email atau password salah.');
  });
  fReg.addEventListener('submit', ev => {
    ev.preventDefault();
    const name = fReg.elements['name'].value.trim(), email = fReg.elements['email'].value.trim().toLowerCase(),
      pw = fReg.elements['password'].value, pw2 = fReg.elements['password2'].value, users = loadUsers();
    if (name === '' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail('Nama dan email wajib valid.');
    if (pw.length < 6) return fail('Password minimal 6 karakter.');
    if (pw !== pw2) return fail('Konfirmasi password tidak sama.');
    if (users[email]) return fail('Email sudah terdaftar.');
    users[email] = { name, email, hash: sha256(pw) }; save(KEY_USERS, users);
    done(name, email);
  });
}

/* ---------- Profil ---------- */

/* ---------- Profil ---------- */
function initProfile() {
  const u = user();

  if (!u) return;

  $('#profile-photo').src = PROFILE_PHOTO;

  const nameEl = $('#p-name');
  const emailEl = $('#p-email');
  const box = $('#booking-list');

  const editBtn = $('#edit-profile');
  const view = $('#profile-view');
  const editForm = $('#profile-edit-form');
  const input = $('#new-username');
  const error = $('#profile-error');

  const activeCount = $('#active-count');
  const cancelledCount = $('#cancelled-count');

  let currentTab = 'active';

  // Tampilkan informasi akun
  function renderProfile() {
    nameEl.textContent = u.name;
    emailEl.textContent = u.email;
  }

  // Edit username
  editBtn.addEventListener('click', () => {
    input.value = u.name;
    error.hidden = true;

    view.hidden = true;
    editForm.hidden = false;

    input.focus();
  });

  // Batal edit
  $('#cancel-edit').addEventListener('click', () => {
    editForm.hidden = true;
    view.hidden = false;
    error.hidden = true;
  });

  // Simpan username
  editForm.addEventListener('submit', ev => {
    ev.preventDefault();

    const newName = input.value.trim();

    if (!newName) {
      error.textContent = 'Username tidak boleh kosong.';
      error.hidden = false;
      return;
    }

    // Perbarui data akun
    const users = loadUsers();

    if (users[u.email]) {
      users[u.email].name = newName;
      save(KEY_USERS, users);
    }

    // Perbarui sesi login
    u.name = newName;
    save(KEY_SESSION, u);

    renderProfile();

    editForm.hidden = true;
    view.hidden = false;
    error.hidden = true;
  });

  // Render daftar reservasi
  function render() {
    const mine = loadBookings().filter(
      b => b.email === u.email
    );

    const active = mine.filter(
      b => b.status !== 'cancelled'
    );

    const cancelled = mine.filter(
      b => b.status === 'cancelled'
    );

    activeCount.textContent = active.length;
    cancelledCount.textContent = cancelled.length;

    const selected = currentTab === 'active'
      ? active
      : cancelled;

    if (!selected.length) {
      box.innerHTML = currentTab === 'active'
        ? `<div class="booking-empty">
             <div class="empty-icon">⌂</div>
             <h3>Belum Ada Reservasi</h3>
             <p>Anda belum memiliki reservasi aktif.</p>
             <a href="rooms.html" class="btn sm">
               Lihat Kamar
             </a>
           </div>`
        : `<div class="booking-empty">
             <div class="empty-icon">✓</div>
             <h3>Belum Ada Pembatalan</h3>
             <p>Riwayat pembatalan Anda akan muncul di sini.</p>
           </div>`;

      return;
    }

    box.innerHTML = selected.map(b => `
      <article class="booking-card">

        <div class="booking-card-header">
          <div>
            <span class="booking-label">
              ${currentTab === 'active'
                ? 'RESERVASI AKTIF'
                : 'RIWAYAT PEMBATALAN'}
            </span>

            <h3>${esc(ROOMS[b.room]?.name ?? b.room)}</h3>
          </div>

          <span class="booking-status ${
            currentTab === 'active'
              ? 'status-active'
              : 'status-cancelled'
          }">
            ${currentTab === 'active'
              ? 'Aktif'
              : 'Dibatalkan'}
          </span>
        </div>

        <div class="booking-details">

          <div class="booking-detail">
            <span>Check-in</span>
            <b>${esc(b.in)}</b>
          </div>

          <div class="booking-detail">
            <span>Check-out</span>
            <b>${esc(b.out)}</b>
          </div>

          <div class="booking-detail">
            <span>Jumlah Tamu</span>
            <b>${+b.guests} Orang</b>
          </div>

        </div>

        <div class="booking-card-footer">

          <div>
            <span>Total Pembayaran</span>
            <strong>${rupiah(b.total)}</strong>
          </div>

          ${currentTab === 'active'
            ? `<button type="button"
                 class="btn sm cancel-booking-btn"
                 data-cancel="${esc(b.id)}">
                 Batalkan Reservasi
               </button>`
            : `<span class="cancelled-note">
                 Reservasi telah dibatalkan
               </span>`
          }

        </div>

      </article>
    `).join('');
  }

  // Ganti tab reservasi
  document.querySelectorAll('[data-booking-tab]')
    .forEach(tab => {
      tab.addEventListener('click', () => {

        currentTab = tab.dataset.bookingTab;

        document.querySelectorAll('[data-booking-tab]')
          .forEach(t => t.classList.toggle(
            'active', t === tab
          ));

        render();
      });
    });

  // Batalkan reservasi tanpa menghapus riwayat
  box.addEventListener('click', ev => {
    const button = ev.target.closest('[data-cancel]');

    if (!button) return;

    const id = button.dataset.cancel;

    if (!confirm('Apakah Anda yakin ingin membatalkan reservasi ini?')) {
      return;
    }

    const bookings = loadBookings();

    const booking = bookings.find(
      b => b.id === id && b.email === u.email
        && b.status !== 'cancelled'
    );

    if (!booking) return;

    booking.status = 'cancelled';

    saveBookings(bookings);

    render();
  });

  renderProfile();
  render();
}


/* ---------- Reservasi ---------- */
function initReservasi() {
  const room = $('#room'), gi = $('#in'), go = $('#out'), g = $('#guests'), st = $('#status'), tot = $('#total'), btn = $('#submit'), msg = $('#resv-msg');
  const q = query.get('room'), sel = ROOMS[q] ? q : (ROOMS.standard ? 'standard' : Object.keys(ROOMS)[0]);
  room.innerHTML = Object.entries(ROOMS).map(([k, r]) => `<option value="${esc(k)}"${k === sel ? ' selected' : ''}>${esc(r.name)} – ${rupiah(r.price)}</option>`).join('');
  const today = todayStr(); gi.min = today; go.min = today;

  function fillGuests() {
    const c = ROOMS[room.value].capacity, old = +g.value || 1; g.innerHTML = '';
    for (let i = 1; i <= c; i++) g.add(new Option(i + ' orang', i)); g.value = Math.min(old, c);
  }
  function check() {
    const r = ROOMS[room.value], a = gi.value, b = go.value; tot.textContent = ''; btn.disabled = false; st.className = 'note';
    if (a) go.min = a;
    if (!a || !b) { st.textContent = 'Pilih tanggal untuk cek ketersediaan.'; return; }
    if (b <= a) { st.textContent = 'Check-out harus setelah check-in.'; st.className = 'bad'; btn.disabled = true; return; }
    const used = loadBookings().filter(x =>
      x.room === room.value &&
      x.status !== 'cancelled' &&
      a < x.out &&
      b > x.in
    ).length;
    if (used >= r.units) { st.textContent = '⛔ Tidak tersedia pada tanggal tersebut. Coba tanggal lain atau tipe kamar lain.'; st.className = 'bad'; btn.disabled = true; return; }
    const n = Math.round((new Date(b) - new Date(a)) / 864e5);
    st.textContent = '✔ Tersedia (sisa ' + (r.units - used) + ' kamar)'; st.className = 'ok';
    tot.textContent = 'Total: ' + rupiah(n * r.price) + ' (' + n + ' malam)';
  }
  const show = (text, good) => { msg.textContent = text; msg.className = good ? 'ok' : 'bad'; msg.hidden = false; };

  room.addEventListener('change', () => { fillGuests(); check(); });
  [gi, go].forEach(el => el.addEventListener('change', check));

  $('#resv').addEventListener('submit', ev => {
    ev.preventDefault();
    const key = room.value, r = ROOMS[key], a = gi.value, b = go.value, n = +g.value, bookings = loadBookings();
    const valid = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d));
    if (!valid(a) || !valid(b)) return show('Tanggal tidak valid.', false);
    if (a < todayStr()) return show('Check-in tidak boleh di masa lalu.', false);
    if (b <= a) return show('Check-out harus setelah check-in.', false);
    if (n < 1 || n > r.capacity) return show('Jumlah tamu melebihi kapasitas kamar (maks. ' + r.capacity + ').', false);
    if (!isAvailable(key, a, b, bookings, r.units)) return show('Maaf, kamar tidak tersedia pada tanggal tersebut.', false);
    const nights = Math.round((new Date(b) - new Date(a)) / 864e5), total = nights * r.price;
    bookings.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), email: user().email, room: key, in: a, out: b, guests: n, total });
    saveBookings(bookings);
    gi.value = ''; go.value = ''; go.min = today; fillGuests(); check();
    show('Reservasi berhasil! Total ' + rupiah(total) + ' untuk ' + nights + ' malam.', true);
  });

  fillGuests(); check();
}

/* ---------- Mulai ---------- */
(function start() {
  const page = document.body.dataset.page;
  const nextOk = /^[a-z]+\.html(\?[\w=&%-]*)?$/i;

  // Halaman yang wajib login
  if (page === 'profile' || page === 'reservasi') {
    if (!user()) {
      const dest = page === 'profile' ? 'profile.html' : 'reservasi.html' + (query.has('room') ? '?room=' + encodeURIComponent(query.get('room')) : '');
      location.replace('login.html?next=' + encodeURIComponent(dest)); return;
    }
  }
  let next = query.get('next') || 'index.html';
  if (!nextOk.test(next)) next = 'index.html';
  if (page === 'login' && user()) { location.replace(next); return; }

  renderLayout();
  ({ index: initIndex, rooms: initRooms, tentang: initTentang, contact: initContact, profile: initProfile, reservasi: initReservasi }[page] || (() => { }))();
  if (page === 'login') initLogin(next);
})();
