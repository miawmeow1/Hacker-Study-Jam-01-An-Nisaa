/**
 * SJ01_Hacker_An Nisaa — Core Application Logic
 * - Auth berbasis LocalStorage (Register, Login, Session Guard, Logout)
 * - Inisialisasi Plugin JS Modern:
 *   1. Lucide Icons (ikon SVG ringan & tajam)
 *   2. Notyf (notifikasi toast modern)
 *   3. Chart.js v4 (visualisasi data palet Google)
 *   4. Day.js (format tanggal & waktu real-time)
 */

const STORAGE_USERS_KEY = 'sj01_users_v1';
const STORAGE_SESSION_KEY = 'sj01_session_v1';
const STORAGE_NOTES_KEY = 'sj01_notes_v1';
const STORAGE_THEME_KEY = 'sj01_theme_v1';
const STORAGE_TARGETS_KEY = 'sj01_targets_v1';

// 1. Inisialisasi Plugin Notyf (Toast Notification)
const notifier = typeof Notyf !== 'undefined'
  ? new Notyf({
      duration: 3200,
      position: { x: 'right', y: 'top' },
      dismissible: true,
      types: [
        { type: 'success', background: '#1E8E3E' },
        { type: 'error', background: '#D93025' }
      ]
    })
  : {
      success: (msg) => alert(msg),
      error: (msg) => alert(msg)
    };

// Helper: Ambil & simpan daftar user di LocalStorage
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_USERS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users));
}

function getSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_SESSION_KEY));
  } catch {
    return null;
  }
}

function setSession(user) {
  const sessionData = {
    id: user.id,
    name: user.name,
    email: user.email,
    loginAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(sessionData));
}

function clearSession() {
  localStorage.removeItem(STORAGE_SESSION_KEY);
}

// Seed 1 akun demo default jika belum ada user sama sekali
function ensureDemoAccount() {
  const users = getUsers();
  if (users.length === 0) {
    users.push({
      id: 'usr_demo_01',
      name: 'An Nisaa',
      email: 'admin@sj01.local',
      password: 'password123',
      createdAt: new Date().toISOString()
    });
    saveUsers(users);
  }
}

// 2. Inisialisasi Lucide Icons
function initIcons() {
  if (typeof lucide !== 'undefined' && lucide.createIcons) {
    lucide.createIcons();
  }
}

// 3. Logika Halaman Login
function initLoginPage() {
  ensureDemoAccount();
  if (getSession()) {
    window.location.replace('dashboard.html');
    return;
  }

  const form = document.getElementById('loginForm');
  if (!form) return;

  const fillDemoBtn = document.getElementById('fillDemoBtn');
  if (fillDemoBtn) {
    fillDemoBtn.addEventListener('click', () => {
      document.getElementById('email').value = 'admin@sj01.local';
      document.getElementById('password').value = 'password123';
      notifier.success('Akun demo diisi. Silakan klik Masuk.');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    const users = getUsers();
    const matched = users.find((u) => u.email === email && u.password === password);

    if (!matched) {
      notifier.error('Email atau kata sandi tidak cocok.');
      return;
    }

    setSession(matched);
    notifier.success(`Selamat datang kembali, ${matched.name}!`);
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 650);
  });
}

// 4. Logika Halaman Register
function initRegisterPage() {
  ensureDemoAccount();
  if (getSession()) {
    window.location.replace('dashboard.html');
    return;
  }

  const form = document.getElementById('registerForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim().toLowerCase();
    const password = document.getElementById('password').value;

    if (name.length < 2) {
      notifier.error('Nama minimal 2 karakter.');
      return;
    }
    if (password.length < 6) {
      notifier.error('Kata sandi minimal 6 karakter.');
      return;
    }

    const users = getUsers();
    if (users.some((u) => u.email === email)) {
      notifier.error('Email sudah terdaftar. Silakan masuk.');
      return;
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      name,
      email,
      password,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);
    setSession(newUser);

    notifier.success('Akun berhasil dibuat!');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 700);
  });
}

// 5. Logika Halaman Dashboard (Dilindungi Sesi Login)
function initDashboardPage() {
  const session = getSession();
  if (!session) {
    window.location.replace('login.html');
    return;
  }

  // Tampilkan identitas user
  const userNameEl = document.getElementById('userName');
  const userAvatarEl = document.getElementById('userAvatar');
  const welcomeNameEl = document.getElementById('welcomeName');

  if (userNameEl) userNameEl.textContent = session.name;
  if (welcomeNameEl) welcomeNameEl.textContent = session.name;
  if (userAvatarEl) userAvatarEl.textContent = session.name.charAt(0).toUpperCase();

  // Tombol Logout
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      clearSession();
      notifier.success('Sesi diakhiri.');
      setTimeout(() => {
        window.location.href = 'login.html';
      }, 500);
    });
  }

  // Plugin Day.js: Jam & Tanggal Real-time
  const clockEl = document.getElementById('liveClock');
  const updateClock = () => {
    if (!clockEl) return;
    if (typeof dayjs !== 'undefined') {
      clockEl.textContent = dayjs().format('DD MMM YYYY • HH:mm:ss');
    } else {
      clockEl.textContent = new Date().toLocaleString('id-ID');
    }
  };
  updateClock();
  setInterval(updateClock, 1000);

  // Plugin Chart.js v4: Grafik Aktivitas dengan Palet Google
  const chartCanvas = document.getElementById('activityChart');
  if (chartCanvas && typeof Chart !== 'undefined') {
    new Chart(chartCanvas, {
      type: 'bar',
      data: {
        labels: ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'],
        datasets: [
          {
            label: 'Sesi Aktif',
            data: [18, 26, 22, 34, 29, 15, 24],
            backgroundColor: '#1A73E8',
            borderRadius: 6,
            maxBarThickness: 28
          },
          {
            label: 'Tugas Selesai',
            data: [12, 19, 17, 28, 25, 11, 20],
            backgroundColor: '#1E8E3E',
            borderRadius: 6,
            maxBarThickness: 28
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'top',
            align: 'end',
            labels: {
              boxWidth: 10,
              boxHeight: 10,
              usePointStyle: true,
              pointStyle: 'circle',
              color: '#5F6368',
              font: { family: 'Inter', size: 12 }
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#5F6368', font: { family: 'Inter', size: 12 } }
          },
          y: {
            beginAtZero: true,
            border: { display: false },
            grid: { color: '#F1F3F4' },
            ticks: { color: '#5F6368', font: { family: 'Inter', size: 12 } }
          }
        }
      }
    });
  }

  // Manajemen Catatan Cepat (LocalStorage)
  initQuickNotes();
}

function initQuickNotes() {
  const form = document.getElementById('noteForm');
  const input = document.getElementById('noteInput');
  const listEl = document.getElementById('noteList');
  const countEl = document.getElementById('noteCount');
  if (!form || !input || !listEl) return;

  const loadNotes = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_NOTES_KEY)) || [
        { id: 1, text: 'Audit keamanan endpoint login' },
        { id: 2, text: 'Sinkronisasi palet warna Google UI' }
      ];
    } catch {
      return [];
    }
  };

  const saveNotes = (notes) => {
    localStorage.setItem(STORAGE_NOTES_KEY, JSON.stringify(notes));
  };

  const render = () => {
    const notes = loadNotes();
    if (countEl) countEl.textContent = `${notes.length} item`;
    listEl.innerHTML = '';

    if (notes.length === 0) {
      listEl.innerHTML = '<li class="task-item" style="color: var(--text-muted); justify-content: center;">Belum ada catatan.</li>';
      return;
    }

    notes.forEach((note) => {
      const li = document.createElement('li');
      li.className = 'task-item';
      li.innerHTML = `
        <div class="task-item-left">
          <span class="task-dot"></span>
          <span class="task-item-text"></span>
        </div>
        <button type="button" class="icon-btn" title="Hapus" aria-label="Hapus catatan">
          <i data-lucide="trash-2" style="width:15px;height:15px;"></i>
        </button>
      `;
      li.querySelector('.task-item-text').textContent = note.text;
      li.querySelector('button').addEventListener('click', () => {
        const updated = loadNotes().filter((n) => n.id !== note.id);
        saveNotes(updated);
        render();
        notifier.success('Catatan dihapus.');
      });
      listEl.appendChild(li);
    });
    initIcons();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const notes = loadNotes();
    notes.unshift({ id: Date.now(), text });
    saveNotes(notes);
    input.value = '';
    render();
    notifier.success('Catatan ditambahkan.');
  });

  render();
}

// 6. Toggle Mode Gelap (body.dark) dengan persistensi LocalStorage
function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.classList.toggle('dark', isDark);

  const btnTheme = document.getElementById('btnTheme');
  if (btnTheme) {
    btnTheme.setAttribute('aria-pressed', String(isDark));
    const label = btnTheme.querySelector('[data-theme-label]');
    const icon = btnTheme.querySelector('i');
    if (label) label.textContent = isDark ? 'Terang' : 'Gelap';
    if (icon) icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    initIcons();
  }
}

function initThemeToggle() {
  const savedTheme = localStorage.getItem(STORAGE_THEME_KEY) || 'light';
  applyTheme(savedTheme);

  const btnTheme = document.getElementById('btnTheme');
  if (!btnTheme) return;

  btnTheme.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
    localStorage.setItem(STORAGE_THEME_KEY, nextTheme);
    applyTheme(nextTheme);
    notifier.success(nextTheme === 'dark' ? 'Mode Gelap aktif.' : 'Mode Terang aktif.');
  });
}

// 7. Logika Halaman Profil (Starter Kit Study Jam 1 + Taskbar Interaktif)
function initProfilePage() {
  const judul = document.getElementById('judul');
  const btnSapa = document.getElementById('btnSapa');
  const pesan = document.getElementById('pesan');
  const btnCopyEmail = document.getElementById('btnCopyEmail');
  const portalLink = document.getElementById('portalLink');
  const targetProgress = document.getElementById('targetProgress');
  const targetCards = Array.from(document.querySelectorAll('.target-card'));
  const navLinks = Array.from(document.querySelectorAll('.taskbar-nav .nav-link'));

  // Perbarui tautan portal pada taskbar sesuai status sesi Login
  if (portalLink && getSession()) {
    const textEl = portalLink.querySelector('span');
    if (textEl) textEl.textContent = 'Dashboard';
    portalLink.setAttribute('href', 'pages/dashboard.html');
  }

  // Highlight tautan taskbar saat diklik
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // Interaksi tombol "Sapa Saya"
  if (btnSapa && pesan && judul) {
    let jumlahKlik = 0;
    btnSapa.addEventListener('click', () => {
      jumlahKlik += 1;
      if (jumlahKlik === 1) {
        pesan.textContent = 'Halo! Terima kasih sudah berkunjung ke profil ' + judul.textContent + '.';
        notifier.success('Salam terkirim ke ' + judul.textContent + '!');
      } else if (jumlahKlik === 3) {
        pesan.textContent = 'Keren! Sudah ' + jumlahKlik + ' kali menyapa. Semangat Study Jam 1!';
      } else {
        pesan.textContent = 'Tombol sapa sudah diklik sebanyak ' + jumlahKlik + ' kali.';
      }
      console.log('Tombol Sapa diklik:', jumlahKlik);
    });
  }

  // Interaksi mandiri: Salin email kontak
  if (btnCopyEmail) {
    btnCopyEmail.addEventListener('click', () => {
      const email = btnCopyEmail.dataset.email || 'admin@sj01.local';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).catch(() => {});
      }
      if (pesan) {
        pesan.textContent = 'Email kontak disalin: ' + email;
      }
      notifier.success('Email disalin: ' + email);
    });
  }

  // Interaksi mandiri: Checklist 3 Target Belajar Study Jam 1
  if (targetCards.length > 0) {
    let savedTargets = {};
    try {
      savedTargets = JSON.parse(localStorage.getItem(STORAGE_TARGETS_KEY)) || {};
    } catch {
      savedTargets = {};
    }

    const updateProgress = () => {
      const doneCount = targetCards.filter((card) => card.classList.contains('is-done')).length;
      if (targetProgress) {
        targetProgress.textContent = `${doneCount} / ${targetCards.length} selesai`;
      }
    };

    targetCards.forEach((card) => {
      const key = card.dataset.targetId;
      const statusEl = card.querySelector('.target-status');
      if (key && savedTargets[key]) {
        card.classList.add('is-done');
        card.setAttribute('aria-pressed', 'true');
        if (statusEl) statusEl.textContent = 'Selesai';
      }

      card.addEventListener('click', () => {
        const isDone = card.classList.toggle('is-done');
        card.setAttribute('aria-pressed', String(isDone));
        if (statusEl) statusEl.textContent = isDone ? 'Selesai' : 'Berjalan';
        if (key) {
          savedTargets[key] = isDone;
          localStorage.setItem(STORAGE_TARGETS_KEY, JSON.stringify(savedTargets));
        }
        updateProgress();
        if (pesan) {
          const title = card.querySelector('.target-title')?.textContent || 'Target';
          pesan.textContent = isDone
            ? `Target ditandai selesai: ${title}.`
            : `Target dikembalikan ke berjalan: ${title}.`;
        }
      });
    });

    updateProgress();
  }
}

// Entry Router berdasarkan atribut data-page pada <body>
document.addEventListener('DOMContentLoaded', () => {
  initIcons();
  initThemeToggle();
  const page = document.body.dataset.page;
  if (page === 'profile') initProfilePage();
  else if (page === 'login') initLoginPage();
  else if (page === 'register') initRegisterPage();
  else if (page === 'dashboard') initDashboardPage();
});
