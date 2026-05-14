/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║                    HotelPro — app.js                            ║
 * ║  Logika utama aplikasi: routing, semua halaman per-peran        ║
 * ║  MIT License · Free & Open Source                               ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */
'use strict';

// ════════════════════════════════════════════════════════════════
//  NAVIGASI PER PERAN
// ════════════════════════════════════════════════════════════════
const NAV_CONFIG = {
  owner: [
    { id: 'dashboard',    label: 'Dashboard Eksekutif', icon: 'chart' },
    { id: 'rooms',        label: 'Status Kamar',        icon: 'grid'  },
    { id: 'reservations', label: 'Semua Reservasi',     icon: 'book'  },
    { id: 'reports',      label: 'Laporan Keuangan',    icon: 'report'},
    { id: 'users',        label: 'Kelola Pengguna',     icon: 'users' },
  ],
  manager: [
    { id: 'dashboard',    label: 'Dashboard',           icon: 'chart' },
    { id: 'rooms',        label: 'Status Kamar',        icon: 'grid'  },
    { id: 'reservations', label: 'Semua Reservasi',     icon: 'book'  },
    { id: 'discounts',    label: 'Otorisasi Diskon',    icon: 'tag'   },
    { id: 'reports',      label: 'Laporan',             icon: 'report'},
    { id: 'users',        label: 'Kelola Pengguna',     icon: 'users' },
  ],
  admin: [
    { id: 'dashboard',    label: 'Dashboard',           icon: 'chart' },
    { id: 'rooms',        label: 'Status Kamar',        icon: 'grid'  },
    { id: 'reservations', label: 'Semua Reservasi',     icon: 'book'  },
    { id: 'users',        label: 'Kelola Pengguna',     icon: 'users' },
  ],
  cashier: [
    { id: 'cashier_rooms',label: 'Kamar Siap Dijual',  icon: 'grid'  },
    { id: 'checkin',      label: 'Check-in & Checkout', icon: 'key'  },
    { id: 'my_res',       label: 'Reservasi Saya',      icon: 'book' },
  ],
  housekeeping: [
    { id: 'hk_rooms',     label: 'Status Kamar',        icon: 'grid' },
  ],
  finance: [
    { id: 'fin_dash',     label: 'Ringkasan Keuangan',  icon: 'chart'   },
    { id: 'fin_income',   label: 'Pendapatan',          icon: 'income'  },
    { id: 'fin_expense',  label: 'Pengeluaran',         icon: 'expense' },
    { id: 'fin_laba',     label: 'Laporan Laba Rugi',   icon: 'report'  },
  ],
};

// ════════════════════════════════════════════════════════════════
//  ICON SVG HELPER
// ════════════════════════════════════════════════════════════════
const ICONS = {
  chart:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  grid:    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
  book:    `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  report:  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  users:   `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  key:     `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>`,
  tag:     `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  income:  `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
  expense: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></svg>`,
};

function icon(name) { return ICONS[name] || ''; }

// ════════════════════════════════════════════════════════════════
//  ROLE LABEL
// ════════════════════════════════════════════════════════════════
const ROLE_LABELS = {
  owner: 'Pemilik', manager: 'Manajer', admin: 'Admin',
  cashier: 'Kasir', housekeeping: 'Housekeeping', finance: 'Keuangan',
};
function roleLabel(r) { return ROLE_LABELS[r] || r; }

const ROLE_BADGE = {
  owner: 'badge-gold', manager: 'badge-info', admin: 'badge-info',
  cashier: 'badge-success', housekeeping: 'badge-warning', finance: 'badge-purple',
};

// ════════════════════════════════════════════════════════════════
//  ROUTER
// ════════════════════════════════════════════════════════════════
const PAGE_MAP = {
  dashboard:    pageDashboard,
  rooms:        pageRooms,
  reservations: pageReservations,
  reports:      pageOwnerReports,
  users:        pageUsers,
  discounts:    pageDiscounts,
  cashier_rooms:pageCashierRooms,
  checkin:      pageCheckin,
  my_res:       pageMyRes,
  hk_rooms:     pageHKRooms,
  fin_dash:     pageFinDash,
  fin_income:   pageFinIncome,
  fin_expense:  pageFinExpense,
  fin_laba:     pageFinLaba,
};

let _currentPage = '';

function navigate(pageId) {
  _currentPage = pageId;
  document.querySelectorAll('.nav-item').forEach(el =>
    el.classList.toggle('active', el.dataset.page === pageId)
  );
  const fn = PAGE_MAP[pageId];
  if (fn) {
    document.getElementById('main-content').innerHTML = fn();
    if (typeof window['_bind_' + pageId] === 'function') window['_bind_' + pageId]();
  }
}

// ════════════════════════════════════════════════════════════════
//  LOGIN / LOGOUT
// ════════════════════════════════════════════════════════════════
function doLogin() {
  const sel = document.getElementById('login-user-select');
  const pw  = document.getElementById('login-password').value;
  const err = document.getElementById('login-error');
  const uid = parseInt(sel.value);
  if (!uid) { showErr(err, 'Pilih pengguna terlebih dahulu.'); return; }
  const user = DB.users.find(u => u.id === uid);
  if (!Session.login(user.username, pw)) { showErr(err, 'Password salah. Coba lagi.'); return; }
  err.classList.add('hidden');
  document.getElementById('login-screen').classList.remove('active');
  document.getElementById('main-app').classList.add('active');
  initApp();
}

function showErr(el, msg) { el.textContent = msg; el.classList.remove('hidden'); }

function doLogout() {
  Session.logout();
  document.getElementById('main-app').classList.remove('active');
  document.getElementById('login-screen').classList.add('active');
  document.getElementById('login-password').value = '';
}

function initApp() {
  const u = Session.user;
  document.getElementById('sidebar-user-badge').innerHTML =
    `<div class="ub-name">${u.name}</div><div class="ub-role">${roleLabel(u.role)}</div>`;
  const items = NAV_CONFIG[u.role] || [];
  document.getElementById('sidebar-nav').innerHTML = items.map(item =>
    `<div class="nav-item" data-page="${item.id}" onclick="navigate('${item.id}')">
      ${icon(item.icon)}${item.label}
    </div>`
  ).join('');
  navigate(items[0].id);
}

// ════════════════════════════════════════════════════════════════
//  PAGE: DASHBOARD (Owner / Manager / Admin)
// ════════════════════════════════════════════════════════════════
function pageDashboard() {
  const rooms    = DB.rooms;
  const res      = DB.reservations;
  const active   = DB.getActiveReservations();
  const occupied = rooms.filter(r => r.status === 'occupied').length;
  const occRate  = Math.round(occupied / rooms.length * 100);
  const totalRev = DB.totalRoomIncome() + DB.totalExtraIncome();
  const totalDisc= DB.totalDiscount();
  const pending  = DB.getPendingDiscounts().length;
  const isOwner  = Session.is('owner');

  return `
  <div class="page-header">
    <div>
      <div class="page-title">Selamat Datang, ${Session.user.name} 👋</div>
      <div class="page-subtitle">${DB.formatDate(DB.today())} · Ringkasan operasional hotel</div>
    </div>
  </div>
  <div class="page-body">
    <div class="stats-grid">
      <div class="stat-card" style="--sc-accent:rgba(201,168,76,0.08);--sc-icon-bg:#FEF3C7;">
        <div class="stat-icon">${icon('grid')}</div>
        <div class="stat-value">${occupied}<span style="font-size:14px;color:var(--gray-400)">/${rooms.length}</span></div>
        <div class="stat-label">Kamar Terisi</div>
        <div class="stat-change up">Hunian ${occRate}%</div>
      </div>
      <div class="stat-card" style="--sc-accent:rgba(22,101,52,0.08);--sc-icon-bg:#DCFCE7;">
        <div class="stat-icon" style="--sc-icon-bg:#DCFCE7;">${icon('income')}</div>
        <div class="stat-value">${DB.formatShort(totalRev)}</div>
        <div class="stat-label">Total Pendapatan</div>
        <div class="stat-change up">${res.length} transaksi</div>
      </div>
      <div class="stat-card" style="--sc-accent:rgba(30,58,138,0.08);--sc-icon-bg:#DBEAFE;">
        <div class="stat-icon">${icon('book')}</div>
        <div class="stat-value">${active.length}</div>
        <div class="stat-label">Tamu Aktif</div>
        <div class="stat-change">${DB.getCheckoutReservations().length} checkout</div>
      </div>
      ${isOwner
        ? `<div class="stat-card" style="--sc-accent:rgba(153,27,27,0.07);--sc-icon-bg:#FEE2E2;">
            <div class="stat-icon">${icon('tag')}</div>
            <div class="stat-value">${DB.formatShort(totalDisc)}</div>
            <div class="stat-label">Total Diskon Diberikan</div>
            <div class="stat-change down">${res.filter(r=>r.discount>0).length} transaksi</div>
          </div>`
        : `<div class="stat-card" style="--sc-accent:rgba(91,33,182,0.07);--sc-icon-bg:#EDE9FE;">
            <div class="stat-icon">${icon('tag')}</div>
            <div class="stat-value">${pending}</div>
            <div class="stat-label">Permintaan Diskon</div>
            <div class="stat-change ${pending>0?'down':'up'}">${pending>0?'Menunggu persetujuan':'Semua diproses'}</div>
          </div>`
      }
    </div>

    <div class="two-col">
      <div class="card">
        <div class="card-header"><span class="card-title">Status Kamar</span></div>
        <div class="card-body">
          ${[['ready','Siap Dijual','badge-warning'],['occupied','Terisi','badge-info'],
             ['clean','Bersih','badge-success'],['dirty','Kotor','badge-danger']].map(([s,l,b]) => {
            const count = rooms.filter(r=>r.status===s).length;
            const pct   = Math.round(count/rooms.length*100);
            return `<div style="margin-bottom:14px;">
              <div class="flex-between mb-12">
                <span class="badge ${b}">${l}</span>
                <strong>${count} kamar (${pct}%)</strong>
              </div>
              <div class="prog-wrap"><div class="prog-bar" style="width:${pct}%;background:${s==='ready'?'#C9A84C':s==='occupied'?'#3B82F6':s==='clean'?'#22C55E':'#F87171'};"></div></div>
            </div>`;
          }).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><span class="card-title">Reservasi Terbaru</span></div>
        <div style="overflow:hidden;">
          <table><tbody>
          ${[...DB.reservations].reverse().slice(0,6).map(r => {
            const room = DB.getRoom(r.roomId);
            return `<tr>
              <td><strong>${r.guestName}</strong><br><span class="text-muted">Kamar ${room?.number} · ${r.nights} malam</span></td>
              <td style="text-align:right;"><strong>${DB.formatCurrency(r.total)}</strong><br>
              <span class="badge ${r.status==='active'?'badge-success':'badge-gold'}">${r.status==='active'?'Aktif':'Checkout'}</span></td>
            </tr>`;
          }).join('')}
          </tbody></table>
        </div>
      </div>
    </div>
  </div>`;
}

// ════════════════════════════════════════════════════════════════
//  PAGE: ROOMS (Owner/Manager/Admin)
// ════════════════════════════════════════════════════════════════
function pageRooms() {
  return `
  <div class="page-header">
    <div><div class="page-title">Status Kamar</div><div class="page-subtitle">Semua kamar hotel</div></div>
  </div>
  <div class="page-body">
    <div class="filter-bar">
      ${['all','ready','occupied','clean','dirty'].map(s =>
        `<button class="filter-btn${s==='all'?' active':''}" data-f="${s}" onclick="filterRooms('${s}')">
          ${{all:'Semua',ready:'Siap Dijual',occupied:'Terisi',clean:'Bersih',dirty:'Kotor'}[s]}
        </button>`
      ).join('')}
    </div>
    <div class="room-grid" id="room-grid-main">${_renderRoomCards(DB.rooms)}</div>
  </div>`;
}

function _renderRoomCards(rooms) {
  const lbl = {ready:'Siap Dijual',occupied:'Terisi',clean:'Bersih',dirty:'Kotor'};
  return rooms.map(r => `
    <div class="room-card ${r.status}" onclick="openRoomDetail(${r.id})">
      <div class="room-number">${r.number}</div>
      <div class="room-type">${r.type} · Lt.${r.floor}</div>
      <div class="room-price">${DB.formatCurrency(r.price)}/malam</div>
      <div class="room-status-badge status-${r.status}">${lbl[r.status]}</div>
    </div>`).join('');
}

function filterRooms(status) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.f === status));
  const list = status === 'all' ? DB.rooms : DB.rooms.filter(r => r.status === status);
  document.getElementById('room-grid-main').innerHTML = _renderRoomCards(list);
}

function openRoomDetail(roomId) {
  const r   = DB.getRoom(roomId);
  if (!r) return;
  const res = DB.reservations.find(x => x.roomId === roomId && x.status === 'active');
  const lbl = {ready:'Siap Dijual',occupied:'Terisi',clean:'Bersih',dirty:'Kotor'};
  showModal(`Kamar ${r.number} — ${r.type}`,
    `<div class="two-col" style="gap:12px;margin-bottom:14px;">
      <div><div class="text-muted mb-12">Lantai</div><strong>${r.floor}</strong></div>
      <div><div class="text-muted mb-12">Harga</div><strong>${DB.formatCurrency(r.price)}/malam</strong></div>
      <div class="full-col"><div class="text-muted mb-12">Status</div>
        <span class="room-status-badge status-${r.status}">${lbl[r.status]}</span>
      </div>
      <div class="full-col"><div class="text-muted mb-12">Deskripsi</div><span>${r.description}</span></div>
    </div>
    ${res ? `<div class="info-box"><strong>Tamu saat ini:</strong> ${res.guestName}<br>
    Check-in: ${DB.formatDate(res.checkIn)} · Check-out: ${DB.formatDate(res.checkOut)}</div>` : ''}`,
    `<button class="btn-secondary" onclick="closeModal()">Tutup</button>`
  );
}

// ════════════════════════════════════════════════════════════════
//  PAGE: RESERVATIONS (Owner/Manager/Admin)
// ════════════════════════════════════════════════════════════════
function pageReservations() {
  return `
  <div class="page-header">
    <div><div class="page-title">Semua Reservasi</div></div>
  </div>
  <div class="page-body">
    <div class="card">
      <div class="table-wrap">
        <table><thead><tr><th>ID</th><th>Tamu</th><th>Kamar</th><th>Check-in</th><th>Check-out</th><th>Malam</th><th>Diskon</th><th>Total</th><th>Kasir</th><th>Status</th></tr></thead>
        <tbody>
        ${DB.reservations.map(r => {
          const room   = DB.getRoom(r.roomId);
          const cashier= DB.getUser(r.cashierId);
          return `<tr>
            <td><span class="text-muted">#${r.id}</span></td>
            <td><strong>${r.guestName}</strong></td>
            <td>Kamar ${room?.number} <span class="text-muted">· ${room?.type}</span></td>
            <td>${DB.formatDate(r.checkIn)}</td>
            <td>${DB.formatDate(r.checkOut)}</td>
            <td>${r.nights}</td>
            <td>${r.discount>0?`<span class="badge badge-warning">${r.discount}% — ${r.discountNote}</span>`:'-'}</td>
            <td><strong>${DB.formatCurrency(r.total)}</strong></td>
            <td>${cashier?.name||'-'}</td>
            <td><span class="badge ${r.status==='active'?'badge-success':'badge-gold'}">${r.status==='active'?'Aktif':'Checkout'}</span></td>
          </tr>`;
        }).join('')}
        </tbody></table>
      </div>
    </div>
  </div>`;
}

// ════════════════════════════════════════════════════════════════
//  PAGE: REPORTS (Owner)
// ════════════════════════════════════════════════════════════════
function pageOwnerReports() {
  const res       = DB.reservations;
  const totalNet  = DB.totalRoomIncome();
  const totalDisc = DB.totalDiscount();
  const discRes   = res.filter(r => r.discount > 0);

  return `
  <div class="page-header">
    <div><div class="page-title">Laporan Keuangan</div><div class="page-subtitle">Ringkasan pendapatan & diskon kamar</div></div>
    <button class="btn-secondary btn-sm" onclick="window.print()">🖨 Cetak</button>
  </div>
  <div class="page-body">
    <div class="report-banner">
      <div class="rb-label">Total Pendapatan Bersih (Kamar)</div>
      <div class="rb-value">${DB.formatCurrency(totalNet)}</div>
      <div class="rb-sub">${res.length} reservasi · ${DB.formatDate(DB.today())}</div>
    </div>
    <div class="stats-grid mb-22">
      <div class="stat-card" style="--sc-icon-bg:#DCFCE7;">
        <div class="stat-value">${DB.formatShort(totalNet)}</div>
        <div class="stat-label">Pendapatan Bersih</div>
        <div class="stat-change up">${res.filter(r=>r.status==='active').length} aktif</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#FEE2E2;">
        <div class="stat-value">${DB.formatShort(totalDisc)}</div>
        <div class="stat-label">Total Potongan Diskon</div>
        <div class="stat-change down">${discRes.length} transaksi</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#DBEAFE;">
        <div class="stat-value">${res.length}</div>
        <div class="stat-label">Total Reservasi</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#EDE9FE;">
        <div class="stat-value">${DB.formatShort(totalNet + totalDisc)}</div>
        <div class="stat-label">Pendapatan Bruto</div>
      </div>
    </div>

    <div class="card mb-22">
      <div class="card-header">
        <span class="card-title">Rincian Diskon yang Diberikan</span>
        <span style="font-size:12px;color:var(--danger);font-weight:600;">-${DB.formatCurrency(totalDisc)}</span>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>ID</th><th>Tamu</th><th>Kamar</th><th>Malam</th><th>Bruto</th><th>Diskon</th><th>Potongan</th><th>Bersih</th><th>Catatan</th></tr></thead>
        <tbody>
        ${discRes.length===0
          ? `<tr><td colspan="9"><div class="empty-state"><p>Tidak ada transaksi diskon</p></div></td></tr>`
          : discRes.map(r => {
              const room  = DB.getRoom(r.roomId);
              const bruto = r.basePrice * r.nights;
              const pot   = bruto - r.total;
              return `<tr>
                <td>#${r.id}</td><td>${r.guestName}</td>
                <td>Kamar ${room?.number}</td><td>${r.nights}</td>
                <td>${DB.formatCurrency(bruto)}</td>
                <td><span class="badge badge-warning">${r.discount}%</span></td>
                <td style="color:var(--danger);font-weight:600;">-${DB.formatCurrency(pot)}</td>
                <td><strong>${DB.formatCurrency(r.total)}</strong></td>
                <td>${r.discountNote||'-'}</td>
              </tr>`;
            }).join('') +
            `<tr style="background:var(--gray-50);">
              <td colspan="6" style="text-align:right;font-weight:700;">Total Potongan Diskon</td>
              <td style="color:var(--danger);font-weight:800;">-${DB.formatCurrency(totalDisc)}</td>
              <td colspan="2"></td>
            </tr>`
        }
        </tbody></table>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Semua Transaksi Reservasi</span></div>
      <div class="table-wrap">
        <table><thead><tr><th>ID</th><th>Tamu</th><th>Kamar</th><th>Check-in</th><th>Check-out</th><th>Malam</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>
        ${res.map(r => {
          const room = DB.getRoom(r.roomId);
          return `<tr>
            <td>#${r.id}</td><td>${r.guestName}</td>
            <td>Kamar ${room?.number} · ${room?.type}</td>
            <td>${DB.formatDate(r.checkIn)}</td><td>${DB.formatDate(r.checkOut)}</td>
            <td>${r.nights}</td>
            <td><strong>${DB.formatCurrency(r.total)}</strong></td>
            <td><span class="badge ${r.status==='active'?'badge-success':'badge-gold'}">${r.status==='active'?'Aktif':'Checkout'}</span></td>
          </tr>`;
        }).join('')}
        </tbody></table>
      </div>
    </div>
  </div>`;
}

// ════════════════════════════════════════════════════════════════
//  PAGE: USERS (Owner/Manager/Admin)
// ════════════════════════════════════════════════════════════════
function pageUsers() {
  return `
  <div class="page-header">
    <div><div class="page-title">Kelola Pengguna</div><div class="page-subtitle">${DB.users.length} pengguna terdaftar</div></div>
    <button class="btn-primary btn-sm" onclick="openAddUser()">+ Tambah Pengguna</button>
  </div>
  <div class="page-body">
    <div class="card">
      <div class="table-wrap">
        <table><thead><tr><th>Nama</th><th>Username</th><th>Peran</th><th>Terdaftar</th><th>Aksi</th></tr></thead>
        <tbody id="users-tbody">${_renderUsersRows()}</tbody></table>
      </div>
    </div>
  </div>`;
}

function _renderUsersRows() {
  return DB.users.map(u => `
    <tr>
      <td><strong>${u.name}</strong></td>
      <td><code style="background:var(--gray-100);padding:2px 7px;border-radius:5px;font-size:12px;">${u.username}</code></td>
      <td><span class="badge ${ROLE_BADGE[u.role]||'badge-info'}">${roleLabel(u.role)}</span></td>
      <td><span class="text-muted">${DB.formatDate(u.createdAt)}</span></td>
      <td>${u.id !== Session.user.id
        ? `<button class="btn-danger btn-xs" onclick="deleteUser(${u.id})">Hapus</button>`
        : `<span class="text-muted">Akun Anda</span>`}
      </td>
    </tr>`).join('');
}

function openAddUser() {
  showModal('Tambah Pengguna Baru', `
    <div class="form-group"><label>Nama Lengkap</label><input type="text" id="nu-name" placeholder="Nama lengkap pengguna"></div>
    <div class="two-col">
      <div class="form-group"><label>Username</label><input type="text" id="nu-uname" placeholder="tanpa spasi"></div>
      <div class="form-group"><label>Password</label><input type="password" id="nu-pw" value="1234"></div>
    </div>
    <div class="form-group"><label>Peran</label>
      <select id="nu-role">
        <option value="cashier">Kasir</option>
        <option value="housekeeping">Housekeeping</option>
        <option value="finance">Keuangan</option>
        <option value="admin">Admin</option>
        <option value="manager">Manajer</option>
        ${Session.is('owner') ? '<option value="owner">Pemilik</option>' : ''}
      </select>
    </div>`,
    `<button class="btn-secondary" onclick="closeModal()">Batal</button>
     <button class="btn-primary" onclick="doAddUser()">Simpan Pengguna</button>`
  );
}

function doAddUser() {
  const name  = document.getElementById('nu-name').value.trim();
  const uname = document.getElementById('nu-uname').value.trim();
  const pw    = document.getElementById('nu-pw').value;
  const role  = document.getElementById('nu-role').value;
  if (!name || !uname || !pw) { alert('Lengkapi semua field.'); return; }
  if (DB.users.find(u => u.username === uname)) { alert('Username sudah digunakan.'); return; }
  DB.addUser({ name, username: uname, role, password: pw });
  closeModal();
  navigate('users');
  _populateLoginSelect();
}

function deleteUser(id) {
  if (!confirm('Hapus pengguna ini? Tindakan tidak dapat dibatalkan.')) return;
  const idx = DB.users.findIndex(u => u.id === id);
  if (idx !== -1) DB.users.splice(idx, 1);
  document.getElementById('users-tbody').innerHTML = _renderUsersRows();
  _populateLoginSelect();
}

// ════════════════════════════════════════════════════════════════
//  PAGE: DISCOUNTS (Manager)
// ════════════════════════════════════════════════════════════════
function pageDiscounts() {
  const pending   = DB.discountRequests.filter(d => d.status === 'pending');
  const processed = DB.discountRequests.filter(d => d.status !== 'pending');
  return `
  <div class="page-header">
    <div>
      <div class="page-title">Otorisasi Diskon</div>
      <div class="page-subtitle">${pending.length} menunggu persetujuan Anda</div>
    </div>
  </div>
  <div class="page-body">
    ${pending.length > 0
      ? `<div class="warn-box">${pending.length} permintaan diskon dari kasir menunggu otorisasi Anda.</div>` : ''}
    <div class="card mb-22">
      <div class="card-header">
        <span class="card-title">Menunggu Persetujuan</span>
        <span class="badge badge-warning">${pending.length}</span>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>Tamu</th><th>Kamar</th><th>Malam</th><th>Harga Bruto</th><th>Diskon Diminta</th><th>Total Setelah Diskon</th><th>Catatan Kasir</th><th>Aksi</th></tr></thead>
        <tbody>
        ${pending.length === 0
          ? `<tr><td colspan="8"><div class="empty-state"><p>Tidak ada permintaan diskon</p></div></td></tr>`
          : pending.map(d => {
              const room  = DB.getRoom(d.roomId);
              const bruto = d.basePrice * d.nights;
              const after = Math.round(bruto * (1 - d.requestedDiscount / 100));
              return `<tr>
                <td><strong>${d.guestName}</strong></td>
                <td>Kamar ${room?.number} · ${room?.type}</td>
                <td>${d.nights}</td>
                <td>${DB.formatCurrency(bruto)}</td>
                <td><span class="badge badge-warning">${d.requestedDiscount}%</span></td>
                <td><strong>${DB.formatCurrency(after)}</strong></td>
                <td>${d.requestNote}</td>
                <td>
                  <div style="display:flex;gap:6px;">
                    <button class="btn-success btn-xs" onclick="approveDiscount(${d.id})">✓ Setujui</button>
                    <button class="btn-danger btn-xs" onclick="rejectDiscount(${d.id})">✗ Tolak</button>
                  </div>
                </td>
              </tr>`;
            }).join('')
        }
        </tbody></table>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><span class="card-title">Riwayat Keputusan</span></div>
      <div class="table-wrap">
        <table><thead><tr><th>Tamu</th><th>Diskon</th><th>Catatan</th><th>Tanggal</th><th>Keputusan</th></tr></thead>
        <tbody>
        ${processed.length === 0
          ? `<tr><td colspan="5"><div class="empty-state"><p>Belum ada riwayat</p></div></td></tr>`
          : processed.map(d => `<tr>
              <td>${d.guestName}</td>
              <td><span class="badge badge-warning">${d.requestedDiscount}%</span></td>
              <td>${d.requestNote}</td>
              <td>${DB.formatDate(d.date)}</td>
              <td><span class="badge ${d.status==='approved'?'badge-success':'badge-danger'}">${d.status==='approved'?'Disetujui':'Ditolak'}</span></td>
            </tr>`).join('')
        }
        </tbody></table>
      </div>
    </div>
  </div>`;
}

function approveDiscount(id) {
  const d = DB.discountRequests.find(x => x.id === id);
  if (!d) return;
  d.status = 'approved';
  const bruto = d.basePrice * d.nights;
  const total = Math.round(bruto * (1 - d.requestedDiscount / 100));
  const room  = DB.getRoom(d.roomId);
  DB.addReservation({
    roomId: d.roomId, guestName: d.guestName,
    checkIn: d.checkIn || DB.today(),
    checkOut: d.checkOut || DB.addDays(DB.today(), d.nights),
    nights: d.nights, basePrice: d.basePrice,
    discount: d.requestedDiscount, discountNote: d.requestNote,
    total, status: 'active', cashierId: d.cashierId, date: d.date
  });
  if (room) room.status = 'occupied';
  navigate('discounts');
}

function rejectDiscount(id) {
  const d = DB.discountRequests.find(x => x.id === id);
  if (d) { d.status = 'rejected'; navigate('discounts'); }
}

// ════════════════════════════════════════════════════════════════
//  PAGE: CASHIER — Kamar Tersedia
// ════════════════════════════════════════════════════════════════
function pageCashierRooms() {
  const ready = DB.getReadyRooms();
  return `
  <div class="page-header">
    <div><div class="page-title">Kamar Siap Dijual</div><div class="page-subtitle">${ready.length} kamar tersedia</div></div>
  </div>
  <div class="page-body">
    ${ready.length === 0
      ? `<div class="empty-state">${icon('grid')}<p>Tidak ada kamar siap dijual saat ini</p></div>`
      : `<div class="room-grid">${ready.map(r => `
          <div class="room-card ready" onclick="navigate('checkin')">
            <div class="room-number">${r.number}</div>
            <div class="room-type">${r.type} · Lt.${r.floor}</div>
            <div class="room-price">${DB.formatCurrency(r.price)}/malam</div>
            <div class="room-status-badge status-ready">Siap Dijual</div>
            <div style="margin-top:10px;"><button class="btn-primary btn-xs">Proses Check-in</button></div>
          </div>`).join('')}
        </div>`
    }
  </div>`;
}

// ════════════════════════════════════════════════════════════════
//  PAGE: CASHIER — Check-in & Checkout
// ════════════════════════════════════════════════════════════════
function pageCheckin() {
  const ready  = DB.getReadyRooms();
  const active = DB.getActiveReservations();
  return `
  <div class="page-header">
    <div><div class="page-title">Check-in & Check-out</div><div class="page-subtitle">Proses kedatangan dan kepulangan tamu</div></div>
  </div>
  <div class="page-body">
    <div class="two-col">

      <!-- CHECK-IN FORM -->
      <div class="card">
        <div class="card-header"><span class="card-title">Proses Check-in</span></div>
        <div class="card-body">
          <div class="form-group"><label>Nama Tamu</label>
            <input type="text" id="ci-name" placeholder="Nama lengkap tamu">
          </div>
          <div class="form-group"><label>Pilih Kamar (Siap Dijual)</label>
            <select id="ci-room" onchange="calcCI()">
              <option value="">-- Pilih Kamar --</option>
              ${ready.map(r => `<option value="${r.id}">Kamar ${r.number} — ${r.type} — ${DB.formatCurrency(r.price)}/malam</option>`).join('')}
            </select>
          </div>
          <div class="two-col">
            <div class="form-group"><label>Tanggal Check-in</label>
              <input type="date" id="ci-date" value="${DB.today()}" onchange="calcCI()">
            </div>
            <div class="form-group"><label>Jumlah Malam</label>
              <input type="number" id="ci-nights" value="1" min="1" oninput="calcCI()">
            </div>
          </div>

          <!-- KALKULATOR OTOMATIS -->
          <div class="calc-box" id="ci-calc" style="display:none;">
            <div class="calc-label">💰 Kalkulasi Biaya</div>
            <div class="calc-row"><span>Harga per malam</span><span id="cc-price">-</span></div>
            <div class="calc-row"><span>Jumlah malam</span><span id="cc-nights">-</span></div>
            <div class="calc-row" id="cc-disc-row" style="display:none;"><span>Diskon</span><span id="cc-disc" class="discount">-</span></div>
            <div class="calc-row total"><span>Total Bayar</span><span id="cc-total">-</span></div>
          </div>

          <!-- DISKON -->
          <div style="margin-top:12px;" id="disc-section" style="display:none;">
            <div class="form-group"><label>Catatan / Alasan Diskon</label>
              <input type="text" id="ci-disc-note" placeholder="cth: Member Gold, Early Bird, dll">
            </div>
            <div class="form-group"><label>Persen Diskon (0–50%)</label>
              <input type="number" id="ci-disc-pct" value="0" min="0" max="50" oninput="calcCI()">
            </div>
            <div class="warn-box" id="disc-warn" style="display:none;">
              Diskon memerlukan otorisasi Manajer. Reservasi akan dikirim sebagai permintaan.
            </div>
          </div>

          <div style="display:flex;gap:8px;margin-top:14px;">
            <button class="btn-secondary btn-sm" onclick="toggleDiscSection()">+ Tambah Diskon</button>
            <button class="btn-primary" onclick="doCheckin()">Konfirmasi Check-in</button>
          </div>
        </div>
      </div>

      <!-- CHECKOUT TABLE -->
      <div class="card">
        <div class="card-header">
          <span class="card-title">Tamu Aktif — Checkout</span>
          <span class="badge badge-success">${active.length} tamu</span>
        </div>
        <div style="overflow:hidden;">
          ${active.length === 0
            ? `<div class="empty-state"><p>Tidak ada tamu aktif saat ini</p></div>`
            : `<table><thead><tr><th>Tamu</th><th>Kamar</th><th>Total</th><th></th></tr></thead>
               <tbody>
               ${active.map(r => {
                 const room = DB.getRoom(r.roomId);
                 return `<tr>
                   <td><strong>${r.guestName}</strong><br>
                   <span class="text-muted">${DB.formatDate(r.checkIn)} → ${DB.formatDate(r.checkOut)}</span></td>
                   <td>${room?.number}<br><span class="text-muted">${room?.type}</span></td>
                   <td><strong>${DB.formatCurrency(r.total)}</strong>
                   ${r.discount>0?`<br><span class="badge badge-warning">-${r.discount}%</span>`:''}
                   </td>
                   <td><button class="btn-danger btn-xs" onclick="doCheckout(${r.id})">Checkout</button></td>
                 </tr>`;
               }).join('')}
               </tbody></table>`
          }
        </div>
      </div>
    </div>
  </div>`;
}

window._bind_checkin = function() {
  // Auto show discount section placeholder
  document.getElementById('disc-section').style.display = 'none';
};

let _discVisible = false;
function toggleDiscSection() {
  _discVisible = !_discVisible;
  document.getElementById('disc-section').style.display = _discVisible ? 'block' : 'none';
  calcCI();
}

function calcCI() {
  const roomId = parseInt(document.getElementById('ci-room')?.value);
  const nights = parseInt(document.getElementById('ci-nights')?.value) || 1;
  const discPct= _discVisible ? (parseInt(document.getElementById('ci-disc-pct')?.value)||0) : 0;
  const room   = DB.getRoom(roomId);
  if (!room) { document.getElementById('ci-calc').style.display = 'none'; return; }
  const bruto = room.price * nights;
  const disc  = Math.round(bruto * discPct / 100);
  const total = bruto - disc;
  document.getElementById('ci-calc').style.display = 'block';
  document.getElementById('cc-price').textContent  = DB.formatCurrency(room.price);
  document.getElementById('cc-nights').textContent = nights + ' malam';
  document.getElementById('cc-total').textContent  = DB.formatCurrency(total);
  const discRow = document.getElementById('cc-disc-row');
  const discWarn= document.getElementById('disc-warn');
  if (discPct > 0) {
    discRow.style.display  = 'flex';
    document.getElementById('cc-disc').textContent = `-${DB.formatCurrency(disc)} (${discPct}%)`;
    if (discWarn) discWarn.style.display = 'block';
  } else {
    discRow.style.display = 'none';
    if (discWarn) discWarn.style.display = 'none';
  }
}

function doCheckin() {
  const name   = document.getElementById('ci-name')?.value.trim();
  const roomId = parseInt(document.getElementById('ci-room')?.value);
  const date   = document.getElementById('ci-date')?.value;
  const nights = parseInt(document.getElementById('ci-nights')?.value) || 1;
  const discPct= _discVisible ? (parseInt(document.getElementById('ci-disc-pct')?.value)||0) : 0;
  const discNote= _discVisible ? (document.getElementById('ci-disc-note')?.value.trim()||'') : '';
  if (!name || !roomId || !date) { alert('Lengkapi semua data terlebih dahulu.'); return; }
  const room     = DB.getRoom(roomId);
  const checkOut = DB.addDays(date, nights);
  const bruto    = room.price * nights;
  const total    = Math.round(bruto * (1 - discPct/100));
  if (discPct > 0) {
    DB.addDiscountRequest({
      roomId, guestName: name, checkIn: date, checkOut, nights,
      basePrice: room.price, requestedDiscount: discPct, requestNote: discNote||'Permintaan diskon kasir',
      status: 'pending', cashierId: Session.user.id, date: DB.today()
    });
    alert(`Permintaan diskon ${discPct}% untuk ${name} telah dikirim ke Manajer untuk otorisasi.`);
    _discVisible = false;
    navigate('checkin');
    return;
  }
  DB.addReservation({
    roomId, guestName: name, checkIn: date, checkOut,
    nights, basePrice: room.price, discount: 0, discountNote: '', total,
    status: 'active', cashierId: Session.user.id, date: DB.today()
  });
  room.status = 'occupied';
  alert(`✓ Check-in berhasil!\nTamu: ${name}\nKamar: ${room.number}\nTotal: ${DB.formatCurrency(total)}`);
  _discVisible = false;
  navigate('checkin');
}

function doCheckout(resId) {
  if (!confirm('Konfirmasi checkout tamu ini?')) return;
  const res = DB.reservations.find(r => r.id === resId);
  if (!res) return;
  res.status = 'checkout';
  const room = DB.getRoom(res.roomId);
  if (room) room.status = 'dirty';
  navigate('checkin');
}

// ════════════════════════════════════════════════════════════════
//  PAGE: CASHIER — Reservasi Saya
// ════════════════════════════════════════════════════════════════
function pageMyRes() {
  const mine = DB.reservations.filter(r => r.cashierId === Session.user.id);
  const totalBilled = mine.reduce((s,r) => s+r.total, 0);
  return `
  <div class="page-header">
    <div><div class="page-title">Reservasi Saya</div><div class="page-subtitle">Transaksi yang diproses oleh ${Session.user.name}</div></div>
  </div>
  <div class="page-body">
    <div class="stats-grid mb-22">
      <div class="stat-card" style="--sc-icon-bg:#DCFCE7;">
        <div class="stat-value">${mine.filter(r=>r.status==='active').length}</div>
        <div class="stat-label">Reservasi Aktif</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#FEF3C7;">
        <div class="stat-value">${mine.filter(r=>r.status==='checkout').length}</div>
        <div class="stat-label">Sudah Checkout</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#DBEAFE;">
        <div class="stat-value">${DB.formatShort(totalBilled)}</div>
        <div class="stat-label">Total Ditagihkan</div>
      </div>
    </div>
    <div class="card">
      <div class="table-wrap">
        <table><thead><tr><th>ID</th><th>Tamu</th><th>Kamar</th><th>Periode</th><th>Malam</th><th>Diskon</th><th>Total</th><th>Status</th></tr></thead>
        <tbody>
        ${mine.length === 0
          ? `<tr><td colspan="8"><div class="empty-state"><p>Belum ada reservasi</p></div></td></tr>`
          : mine.map(r => {
              const room = DB.getRoom(r.roomId);
              return `<tr>
                <td>#${r.id}</td>
                <td><strong>${r.guestName}</strong></td>
                <td>Kamar ${room?.number} · ${room?.type}</td>
                <td>${DB.formatDate(r.checkIn)} – ${DB.formatDate(r.checkOut)}</td>
                <td>${r.nights}</td>
                <td>${r.discount>0?`<span class="badge badge-warning">${r.discount}%</span>`:'-'}</td>
                <td><strong>${DB.formatCurrency(r.total)}</strong></td>
                <td><span class="badge ${r.status==='active'?'badge-success':'badge-gold'}">${r.status==='active'?'Aktif':'Checkout'}</span></td>
              </tr>`;
            }).join('')
        }
        </tbody></table>
      </div>
    </div>
  </div>`;
}

// ════════════════════════════════════════════════════════════════
//  PAGE: HOUSEKEEPING
// ════════════════════════════════════════════════════════════════
function pageHKRooms() {
  const lbl = {ready:'Siap Dijual',occupied:'Terisi',clean:'Bersih',dirty:'Kotor'};
  return `
  <div class="page-header">
    <div><div class="page-title">Status Kamar</div><div class="page-subtitle">Perbarui status kebersihan kamar</div></div>
  </div>
  <div class="page-body">
    <div class="info-box">Kamar hanya bisa diset <strong>Siap Dijual</strong> setelah statusnya <strong>Bersih</strong> terlebih dahulu.</div>
    <div class="room-grid">
      ${DB.rooms.map(r => `
        <div class="room-card ${r.status}">
          <div class="room-number">${r.number}</div>
          <div class="room-type">${r.type} · Lt.${r.floor}</div>
          <div class="room-status-badge status-${r.status}" style="margin-bottom:12px;">${lbl[r.status]}</div>
          <div style="display:flex;flex-direction:column;gap:6px;">
            ${r.status === 'dirty'    ? `<button class="btn-success btn-xs" onclick="hkSet(${r.id},'clean')">✓ Set Bersih</button>` : ''}
            ${r.status === 'clean'    ? `<button class="btn-primary btn-xs" onclick="hkSet(${r.id},'ready')">⬆ Set Siap Dijual</button>` : ''}
            ${r.status === 'ready' || r.status === 'clean'
              ? `<button class="btn-danger btn-xs" onclick="hkSet(${r.id},'dirty')">Set Kotor</button>` : ''}
            ${r.status === 'occupied' ? `<span style="font-size:11px;color:var(--gray-400);">Sedang dihuni</span>` : ''}
          </div>
        </div>`).join('')}
    </div>
  </div>`;
}

function hkSet(roomId, status) {
  const r = DB.getRoom(roomId);
  if (!r) return;
  if (status === 'ready' && r.status !== 'clean') {
    alert('Kamar harus berstatus Bersih sebelum dapat diset Siap Dijual.'); return;
  }
  r.status = status;
  navigate('hk_rooms');
}

// ════════════════════════════════════════════════════════════════
//  PAGE: FINANCE DASHBOARD
// ════════════════════════════════════════════════════════════════
function pageFinDash() {
  const income  = DB.totalIncome();
  const expense = DB.totalExpenses();
  const net     = DB.netProfit();
  const roomInc = DB.totalRoomIncome();
  const extraInc= DB.totalExtraIncome();
  const isProfit= net >= 0;
  const margin  = income > 0 ? (net/income*100).toFixed(1) : 0;

  // Expense by category
  const byCat = {};
  DB.expenses.forEach(e => { byCat[e.category] = (byCat[e.category]||0) + e.amount; });
  const topExp = Object.entries(byCat).sort((a,b)=>b[1]-a[1]).slice(0,5);

  return `
  <div class="page-header">
    <div><div class="page-title">Ringkasan Keuangan</div><div class="page-subtitle">${DB.formatDate(DB.today())}</div></div>
  </div>
  <div class="page-body">
    <div class="stats-grid">
      <div class="stat-card" style="--sc-accent:rgba(22,101,52,0.08);--sc-icon-bg:#DCFCE7;">
        <div class="stat-icon">${icon('income')}</div>
        <div class="stat-value">${DB.formatShort(income)}</div>
        <div class="stat-label">Total Pendapatan</div>
        <div class="stat-change up">Kamar + Non-Kamar</div>
      </div>
      <div class="stat-card" style="--sc-accent:rgba(153,27,27,0.07);--sc-icon-bg:#FEE2E2;">
        <div class="stat-icon">${icon('expense')}</div>
        <div class="stat-value">${DB.formatShort(expense)}</div>
        <div class="stat-label">Total Pengeluaran</div>
        <div class="stat-change down">${DB.expenses.length} pos</div>
      </div>
      <div class="stat-card" style="--sc-accent:${isProfit?'rgba(22,101,52,0.08)':'rgba(153,27,27,0.07)'};--sc-icon-bg:${isProfit?'#DCFCE7':'#FEE2E2'};">
        <div class="stat-icon">${icon('chart')}</div>
        <div class="stat-value" style="color:${isProfit?'var(--success)':'var(--danger)'};">${DB.formatShort(Math.abs(net))}</div>
        <div class="stat-label">Laba Bersih</div>
        <div class="stat-change ${isProfit?'up':'down'}">${isProfit?'↑ Profit':'↓ Rugi'} · Margin ${margin}%</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#FEF3C7;">
        <div class="stat-icon">${icon('grid')}</div>
        <div class="stat-value">${DB.formatShort(roomInc)}</div>
        <div class="stat-label">Pendapatan Kamar</div>
        <div class="stat-change">${income>0?Math.round(roomInc/income*100):0}% dari total</div>
      </div>
    </div>

    <div class="two-col">
      <div class="card">
        <div class="card-header"><span class="card-title">Komposisi Pendapatan</span></div>
        <div class="card-body">
          ${[['Pendapatan Kamar', roomInc, '#0F1B2D'],['Pendapatan Non-Kamar', extraInc, '#C9A84C']].map(([lbl,val,col]) => `
            <div style="margin-bottom:16px;">
              <div class="flex-between mb-12">
                <span style="font-size:13px;">${lbl}</span>
                <strong>${DB.formatCurrency(val)}</strong>
              </div>
              <div class="prog-wrap"><div class="prog-bar" style="width:${income>0?Math.round(val/income*100):0}%;background:${col};"></div></div>
            </div>`).join('')}
          <div class="divider"></div>
          <div class="flex-between">
            <strong>Total</strong>
            <strong style="color:var(--success);">${DB.formatCurrency(income)}</strong>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><span class="card-title">5 Pengeluaran Terbesar</span></div>
        <div class="card-body">
          ${topExp.map(([cat,amt]) => `
            <div style="margin-bottom:13px;">
              <div class="flex-between mb-12">
                <span style="font-size:12.5px;">${cat}</span>
                <span style="font-size:12.5px;font-weight:600;color:var(--danger);">-${DB.formatCurrency(amt)}</span>
              </div>
              <div class="prog-wrap"><div class="prog-bar" style="width:${Math.round(amt/expense*100)}%;background:#F87171;"></div></div>
            </div>`).join('')}
        </div>
      </div>
    </div>

    <div class="card" style="margin-top:18px;">
      <div class="card-body" style="background:${isProfit?'#F0FDF4':'#FFF5F5'};border-radius:var(--radius-lg);">
        <div class="flex-between">
          <div>
            <div style="font-size:12px;color:var(--gray-500);margin-bottom:4px;font-weight:600;text-transform:uppercase;letter-spacing:0.7px;">Laba / Rugi Bersih Periode Ini</div>
            <div style="font-size:34px;font-weight:800;color:${isProfit?'var(--success)':'var(--danger)'};">
              ${isProfit?'+':''}${DB.formatCurrency(net)}
            </div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:11px;color:var(--gray-400);text-transform:uppercase;letter-spacing:0.5px;">Margin Laba</div>
            <div style="font-size:32px;font-weight:800;color:${isProfit?'var(--success)':'var(--danger)'};">${margin}%</div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

// ════════════════════════════════════════════════════════════════
//  PAGE: FINANCE — PENDAPATAN
// ════════════════════════════════════════════════════════════════
function pageFinIncome() {
  const roomInc = DB.totalRoomIncome();
  const extraInc= DB.totalExtraIncome();
  return `
  <div class="page-header">
    <div><div class="page-title">Pendapatan</div><div class="page-subtitle">Semua sumber pendapatan hotel</div></div>
    <button class="btn-primary btn-sm" onclick="openAddIncome()">+ Catat Pendapatan</button>
  </div>
  <div class="page-body">
    <div class="stats-grid mb-22">
      <div class="stat-card" style="--sc-icon-bg:#DCFCE7;">
        <div class="stat-value">${DB.formatShort(roomInc)}</div>
        <div class="stat-label">Pendapatan Kamar</div>
        <div class="stat-change up">${DB.reservations.length} reservasi</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#FEF3C7;">
        <div class="stat-value">${DB.formatShort(extraInc)}</div>
        <div class="stat-label">Pendapatan Non-Kamar</div>
        <div class="stat-change up">${DB.extraIncome.length} entri</div>
      </div>
      <div class="stat-card" style="--sc-icon-bg:#DBEAFE;">
        <div class="stat-value">${DB.formatShort(roomInc+extraInc)}</div>
        <div class="stat-label">Total Pendapatan</div>
      </div>
    </div>

    <div class="card mb-22">
      <div class="card-header">
        <span class="card-title">Pendapatan Kamar (dari Reservasi)</span>
        <span style="font-size:12px;color:var(--success);font-weight:600;">+${DB.formatCurrency(roomInc)}</span>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>Tanggal</th><th>Tamu</th><th>Kamar</th><th>Malam</th><th>Diskon</th><th>Jumlah</th></tr></thead>
        <tbody>
        ${DB.reservations.map(r => {
          const room = DB.getRoom(r.roomId);
          return `<tr>
            <td>${DB.formatDate(r.date)}</td>
            <td>${r.guestName}</td>
            <td>Kamar ${room?.number} · ${room?.type}</td>
            <td>${r.nights}</td>
            <td>${r.discount>0?`<span class="badge badge-warning">${r.discount}%</span>`:'-'}</td>
            <td><strong style="color:var(--success);">+${DB.formatCurrency(r.total)}</strong></td>
          </tr>`;
        }).join('')}
        <tr style="background:var(--gray-50);">
          <td colspan="5" style="text-align:right;font-weight:700;">Subtotal Kamar</td>
          <td><strong style="color:var(--success);">+${DB.formatCurrency(roomInc)}</strong></td>
        </tr>
        </tbody></table>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <span class="card-title">Pendapatan Non-Kamar</span>
        <span style="font-size:12px;color:var(--success);font-weight:600;">+${DB.formatCurrency(extraInc)}</span>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th>Jumlah</th><th>Dicatat Oleh</th><th>Aksi</th></tr></thead>
        <tbody id="extra-income-rows">${_renderExtraIncomeRows()}</tbody></table>
      </div>
    </div>
  </div>`;
}

function _renderExtraIncomeRows() {
  const rows = DB.extraIncome.map(i => {
    const fin = DB.getUser(i.financeId);
    return `<tr>
      <td>${DB.formatDate(i.date)}</td>
      <td><span class="badge badge-success">${i.category}</span></td>
      <td>${i.description}</td>
      <td><strong style="color:var(--success);">+${DB.formatCurrency(i.amount)}</strong></td>
      <td>${fin?.name||'-'}</td>
      <td><button class="btn-danger btn-xs" onclick="deleteIncome(${i.id})">Hapus</button></td>
    </tr>`;
  }).join('');
  const total = DB.totalExtraIncome();
  return rows + `<tr style="background:var(--gray-50);">
    <td colspan="3" style="text-align:right;font-weight:700;">Subtotal Non-Kamar</td>
    <td><strong style="color:var(--success);">+${DB.formatCurrency(total)}</strong></td>
    <td colspan="2"></td>
  </tr>`;
}

function window_bind_fin_income() {}

function openAddIncome() {
  showModal('Catat Pendapatan Non-Kamar', `
    <div class="form-group"><label>Tanggal</label><input type="date" id="ni-date" value="${DB.today()}"></div>
    <div class="form-group"><label>Kategori</label>
      <select id="ni-cat">${DB.incomeCategories.map(c=>`<option>${c}</option>`).join('')}</select>
    </div>
    <div class="form-group"><label>Keterangan</label>
      <input type="text" id="ni-desc" placeholder="Deskripsi pendapatan">
    </div>
    <div class="form-group"><label>Jumlah (Rp)</label>
      <input type="number" id="ni-amt" placeholder="Contoh: 500000" min="1">
    </div>`,
    `<button class="btn-secondary" onclick="closeModal()">Batal</button>
     <button class="btn-primary" onclick="doAddIncome()">Simpan</button>`
  );
}

function doAddIncome() {
  const date   = document.getElementById('ni-date').value;
  const cat    = document.getElementById('ni-cat').value;
  const desc   = document.getElementById('ni-desc').value.trim();
  const amount = parseInt(document.getElementById('ni-amt').value) || 0;
  if (!date || !desc || amount <= 0) { alert('Lengkapi semua data dengan benar.'); return; }
  DB.addExtraIncome({ date, category: cat, description: desc, amount, financeId: Session.user.id });
  closeModal();
  navigate('fin_income');
}

function deleteIncome(id) {
  if (!confirm('Hapus entri pendapatan ini?')) return;
  const idx = DB.extraIncome.findIndex(i => i.id === id);
  if (idx !== -1) DB.extraIncome.splice(idx, 1);
  const el = document.getElementById('extra-income-rows');
  if (el) el.innerHTML = _renderExtraIncomeRows();
}

function bindFinIncome() {}

// ════════════════════════════════════════════════════════════════
//  PAGE: FINANCE — PENGELUARAN
// ════════════════════════════════════════════════════════════════
function pageFinExpense() {
  const total = DB.totalExpenses();
  const byCat = {};
  DB.expenses.forEach(e => { byCat[e.category] = (byCat[e.category]||0) + e.amount; });
  const topCats = Object.entries(byCat).sort((a,b)=>b[1]-a[1]).slice(0,4);

  return `
  <div class="page-header">
    <div><div class="page-title">Pengeluaran</div><div class="page-subtitle">Semua biaya operasional hotel</div></div>
    <button class="btn-primary btn-sm" onclick="openAddExpense()">+ Catat Pengeluaran</button>
  </div>
  <div class="page-body">
    <div class="stats-grid mb-22">
      ${topCats.map(([cat,amt]) => `
        <div class="stat-card" style="--sc-icon-bg:#FEE2E2;">
          <div class="stat-value">${DB.formatShort(amt)}</div>
          <div class="stat-label">${cat}</div>
          <div class="stat-change down">${Math.round(amt/total*100)}% dari total</div>
        </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-header">
        <span class="card-title">Daftar Pengeluaran</span>
        <span style="font-size:12px;color:var(--danger);font-weight:600;">Total: -${DB.formatCurrency(total)}</span>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>Tanggal</th><th>Kategori</th><th>Keterangan</th><th>Jumlah</th><th>Dicatat Oleh</th><th>Aksi</th></tr></thead>
        <tbody id="expense-rows">${_renderExpenseRows()}</tbody></table>
      </div>
    </div>
  </div>`;
}

function _renderExpenseRows() {
  const rows = DB.expenses.map(e => {
    const fin = DB.getUser(e.financeId);
    return `<tr>
      <td>${DB.formatDate(e.date)}</td>
      <td><span class="badge badge-danger">${e.category}</span></td>
      <td>${e.description}</td>
      <td><strong style="color:var(--danger);">-${DB.formatCurrency(e.amount)}</strong></td>
      <td>${fin?.name||'-'}</td>
      <td><button class="btn-danger btn-xs" onclick="deleteExpense(${e.id})">Hapus</button></td>
    </tr>`;
  }).join('');
  const total = DB.totalExpenses();
  return rows + `<tr style="background:var(--gray-50);">
    <td colspan="3" style="text-align:right;font-weight:700;">Total Pengeluaran</td>
    <td><strong style="color:var(--danger);">-${DB.formatCurrency(total)}</strong></td>
    <td colspan="2"></td>
  </tr>`;
}

function openAddExpense() {
  showModal('Catat Pengeluaran', `
    <div class="form-group"><label>Tanggal</label><input type="date" id="ne-date" value="${DB.today()}"></div>
    <div class="form-group"><label>Kategori</label>
      <select id="ne-cat">${DB.expenseCategories.map(c=>`<option>${c}</option>`).join('')}</select>
    </div>
    <div class="form-group"><label>Keterangan</label>
      <input type="text" id="ne-desc" placeholder="Deskripsi pengeluaran">
    </div>
    <div class="form-group"><label>Jumlah (Rp)</label>
      <input type="number" id="ne-amt" placeholder="Contoh: 1500000" min="1">
    </div>`,
    `<button class="btn-secondary" onclick="closeModal()">Batal</button>
     <button class="btn-primary" onclick="doAddExpense()">Simpan</button>`
  );
}

function doAddExpense() {
  const date   = document.getElementById('ne-date').value;
  const cat    = document.getElementById('ne-cat').value;
  const desc   = document.getElementById('ne-desc').value.trim();
  const amount = parseInt(document.getElementById('ne-amt').value) || 0;
  if (!date || !desc || amount <= 0) { alert('Lengkapi semua data dengan benar.'); return; }
  DB.addExpense({ date, category: cat, description: desc, amount, financeId: Session.user.id });
  closeModal();
  navigate('fin_expense');
}

function deleteExpense(id) {
  if (!confirm('Hapus entri pengeluaran ini?')) return;
  const idx = DB.expenses.findIndex(e => e.id === id);
  if (idx !== -1) DB.expenses.splice(idx, 1);
  const el = document.getElementById('expense-rows');
  if (el) el.innerHTML = _renderExpenseRows();
}

function bindFinExpense() {}

// ════════════════════════════════════════════════════════════════
//  PAGE: FINANCE — LAPORAN LABA RUGI
// ════════════════════════════════════════════════════════════════
function pageFinLaba() {
  const roomInc  = DB.totalRoomIncome();
  const extraInc = DB.totalExtraIncome();
  const totalInc = roomInc + extraInc;
  const totalExp = DB.totalExpenses();
  const net      = totalInc - totalExp;
  const isProfit = net >= 0;
  const margin   = totalInc > 0 ? (net/totalInc*100).toFixed(1) : 0;

  const byCat = {};
  DB.expenses.forEach(e => { byCat[e.category] = (byCat[e.category]||0) + e.amount; });

  const byInc = {};
  DB.extraIncome.forEach(i => { byInc[i.category] = (byInc[i.category]||0) + i.amount; });

  return `
  <div class="page-header">
    <div><div class="page-title">Laporan Laba Rugi</div><div class="page-subtitle">Income Statement · ${DB.formatDate(DB.today())}</div></div>
    <button class="btn-secondary btn-sm" onclick="window.print()">🖨 Cetak</button>
  </div>
  <div class="page-body">
    <div class="report-banner">
      <div class="rb-label">${isProfit?'Laba':'Rugi'} Bersih Periode Ini</div>
      <div class="rb-value" style="color:${isProfit?'var(--gold)':'#FCA5A5'};">${isProfit?'+':''}${DB.formatCurrency(net)}</div>
      <div class="rb-sub">Margin ${margin}% · ${DB.formatDate(DB.today())}</div>
    </div>

    <!-- PENDAPATAN -->
    <div class="card mb-18">
      <div class="card-header" style="background:#F0FDF4;">
        <span class="card-title" style="color:var(--success);">PENDAPATAN</span>
        <strong style="color:var(--success);">+${DB.formatCurrency(totalInc)}</strong>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>Sumber Pendapatan</th><th style="text-align:right;">Jumlah</th></tr></thead>
        <tbody>
          <tr>
            <td style="padding-left:24px;">Pendapatan Kamar (${DB.reservations.length} reservasi)</td>
            <td style="text-align:right;"><strong style="color:var(--success);">+${DB.formatCurrency(roomInc)}</strong></td>
          </tr>
          ${Object.entries(byInc).map(([cat,amt]) => `
          <tr>
            <td style="padding-left:24px;">${cat} (${DB.extraIncome.filter(i=>i.category===cat).length} entri)</td>
            <td style="text-align:right;"><strong style="color:var(--success);">+${DB.formatCurrency(amt)}</strong></td>
          </tr>`).join('')}
          <tr style="background:var(--gray-50);">
            <td style="font-weight:700;">Total Pendapatan</td>
            <td style="text-align:right;font-size:15px;font-weight:800;color:var(--success);">+${DB.formatCurrency(totalInc)}</td>
          </tr>
        </tbody></table>
      </div>
    </div>

    <!-- PENGELUARAN -->
    <div class="card mb-18">
      <div class="card-header" style="background:#FFF5F5;">
        <span class="card-title" style="color:var(--danger);">PENGELUARAN</span>
        <strong style="color:var(--danger);">-${DB.formatCurrency(totalExp)}</strong>
      </div>
      <div class="table-wrap">
        <table><thead><tr><th>Kategori Pengeluaran</th><th style="text-align:right;">Jumlah</th></tr></thead>
        <tbody>
          ${Object.entries(byCat).sort((a,b)=>b[1]-a[1]).map(([cat,amt]) => `
          <tr>
            <td style="padding-left:24px;">${cat} (${DB.expenses.filter(e=>e.category===cat).length} entri)</td>
            <td style="text-align:right;"><strong style="color:var(--danger);">-${DB.formatCurrency(amt)}</strong></td>
          </tr>`).join('')}
          <tr style="background:var(--gray-50);">
            <td style="font-weight:700;">Total Pengeluaran</td>
            <td style="text-align:right;font-size:15px;font-weight:800;color:var(--danger);">-${DB.formatCurrency(totalExp)}</td>
          </tr>
        </tbody></table>
      </div>
    </div>

    <!-- RINGKASAN AKHIR -->
    <div class="card">
      <div class="card-body" style="background:${isProfit?'#F0FDF4':'#FFF5F5'};border-radius:var(--radius-lg);">
        <table style="width:100%;">
          <tr>
            <td style="padding:6px 0;font-size:14px;">Total Pendapatan</td>
            <td style="text-align:right;color:var(--success);font-size:14px;font-weight:600;">+${DB.formatCurrency(totalInc)}</td>
          </tr>
          <tr>
            <td style="padding:6px 0;font-size:14px;">Total Pengeluaran</td>
            <td style="text-align:right;color:var(--danger);font-size:14px;font-weight:600;">-${DB.formatCurrency(totalExp)}</td>
          </tr>
          <tr><td colspan="2"><div class="divider"></div></td></tr>
          <tr>
            <td style="font-size:20px;font-weight:800;color:var(--navy);">${isProfit?'LABA':'RUGI'} BERSIH</td>
            <td style="text-align:right;font-size:28px;font-weight:800;color:${isProfit?'var(--success)':'var(--danger)'};">${isProfit?'+':''}${DB.formatCurrency(net)}</td>
          </tr>
          <tr>
            <td style="color:var(--gray-500);font-size:12px;">Profit Margin</td>
            <td style="text-align:right;color:${isProfit?'var(--success)':'var(--danger)'};font-size:16px;font-weight:700;">${margin}%</td>
          </tr>
        </table>
      </div>
    </div>
    <div style="text-align:center;color:var(--gray-400);font-size:11px;margin-top:16px;">
      HotelPro v1.0 · MIT License · Laporan digenerate otomatis ${DB.formatDate(DB.today())}
    </div>
  </div>`;
}

// ════════════════════════════════════════════════════════════════
//  MODAL HELPER
// ════════════════════════════════════════════════════════════════
function showModal(title, bodyHTML, footerHTML = '') {
  let overlay = document.getElementById('modal-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'modal-overlay';
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal">
        <div class="modal-header">
          <span class="modal-title" id="modal-title"></span>
          <button class="modal-close" onclick="closeModal()">×</button>
        </div>
        <div class="modal-body" id="modal-body"></div>
        <div class="modal-footer" id="modal-footer"></div>
      </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  }
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML    = bodyHTML;
  document.getElementById('modal-footer').innerHTML  = footerHTML;
  overlay.classList.add('open');
}

function closeModal() {
  const o = document.getElementById('modal-overlay');
  if (o) o.classList.remove('open');
}

// ════════════════════════════════════════════════════════════════
//  INIT
// ════════════════════════════════════════════════════════════════
function _populateLoginSelect() {
  const sel = document.getElementById('login-user-select');
  sel.innerHTML = '<option value="">— Pilih Pengguna —</option>' +
    DB.users.map(u =>
      `<option value="${u.id}">${u.name} · ${roleLabel(u.role)}</option>`
    ).join('');
}

// Inject active filter style
const _s = document.createElement('style');
_s.textContent = `.filter-btn.active{background:var(--navy)!important;color:#fff!important;border-color:var(--navy)!important;}`;
document.head.appendChild(_s);

_populateLoginSelect();
