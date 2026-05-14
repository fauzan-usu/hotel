/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║                   HotelPro — database.js                        ║
 * ║                                                                  ║
 * ║  File ini berfungsi sebagai "database" lokal berbasis JavaScript.║
 * ║  Semua data tersimpan di memori browser selama sesi berlangsung. ║
 * ║  Untuk persistensi data, integrasikan dengan backend atau        ║
 * ║  gunakan localStorage / IndexedDB sesuai kebutuhan Anda.        ║
 * ║                                                                  ║
 * ║  Struktur Data:                                                  ║
 * ║    DB.users          → Data pengguna & peran                    ║
 * ║    DB.rooms          → Data kamar hotel                         ║
 * ║    DB.reservations   → Data reservasi tamu                      ║
 * ║    DB.discountRequests → Permintaan diskon                      ║
 * ║    DB.expenses       → Data pengeluaran operasional             ║
 * ║    DB.extraIncome    → Pendapatan non-kamar                     ║
 * ║                                                                  ║
 * ║  Dibuat oleh  : [Nama Anda]                                      ║
 * ║  Lisensi      : MIT — Bebas digunakan & dimodifikasi            ║
 * ╚══════════════════════════════════════════════════════════════════╝
 */

'use strict';

// ════════════════════════════════════════════════════════════════
//  DATABASE UTAMA
// ════════════════════════════════════════════════════════════════
const DB = {

  // ── TABEL: PENGGUNA ──────────────────────────────────────────
  // Peran yang tersedia: owner | manager | admin | cashier | housekeeping | finance
  users: [
    { id: 1, name: 'Budi Santoso',    username: 'pemilik',      role: 'owner',        password: '1234', createdAt: '2024-01-01' },
    { id: 2, name: 'Sari Dewi',       username: 'manager',      role: 'manager',      password: '1234', createdAt: '2024-01-01' },
    { id: 3, name: 'Andi Wijaya',     username: 'admin',        role: 'admin',        password: '1234', createdAt: '2024-01-01' },
    { id: 4, name: 'Rini Kusuma',     username: 'kasir1',       role: 'cashier',      password: '1234', createdAt: '2024-01-01' },
    { id: 5, name: 'Hendra Saputra',  username: 'housekeeping', role: 'housekeeping', password: '1234', createdAt: '2024-01-01' },
    { id: 6, name: 'Putri Handayani', username: 'keuangan',     role: 'finance',      password: '1234', createdAt: '2024-01-01' },
  ],

  // ── TABEL: KAMAR ─────────────────────────────────────────────
  // status: ready | clean | dirty | occupied
  rooms: [
    { id: 101, number: '101', type: 'Standard',    price: 350000, status: 'ready',    floor: 1, description: 'Kamar standar dengan 1 tempat tidur double, AC, TV, kamar mandi dalam.' },
    { id: 102, number: '102', type: 'Standard',    price: 350000, status: 'dirty',    floor: 1, description: 'Kamar standar dengan 1 tempat tidur double, AC, TV, kamar mandi dalam.' },
    { id: 103, number: '103', type: 'Standard',    price: 350000, status: 'occupied', floor: 1, description: 'Kamar standar dengan 1 tempat tidur double, AC, TV, kamar mandi dalam.' },
    { id: 104, number: '104', type: 'Standard',    price: 350000, status: 'clean',    floor: 1, description: 'Kamar standar dengan 1 tempat tidur double, AC, TV, kamar mandi dalam.' },
    { id: 201, number: '201', type: 'Deluxe',      price: 550000, status: 'ready',    floor: 2, description: 'Kamar deluxe dengan pemandangan kota, bathtub, minibar, dan sofa.' },
    { id: 202, number: '202', type: 'Deluxe',      price: 550000, status: 'occupied', floor: 2, description: 'Kamar deluxe dengan pemandangan kota, bathtub, minibar, dan sofa.' },
    { id: 203, number: '203', type: 'Deluxe',      price: 550000, status: 'dirty',    floor: 2, description: 'Kamar deluxe dengan pemandangan kota, bathtub, minibar, dan sofa.' },
    { id: 204, number: '204', type: 'Deluxe',      price: 550000, status: 'ready',    floor: 2, description: 'Kamar deluxe dengan pemandangan kota, bathtub, minibar, dan sofa.' },
    { id: 301, number: '301', type: 'Junior Suite',price: 750000, status: 'ready',    floor: 3, description: 'Junior Suite dengan ruang tamu terpisah, jacuzzi, dan balkon pribadi.' },
    { id: 302, number: '302', type: 'Junior Suite',price: 750000, status: 'clean',    floor: 3, description: 'Junior Suite dengan ruang tamu terpisah, jacuzzi, dan balkon pribadi.' },
    { id: 303, number: '303', type: 'Suite',       price: 900000, status: 'occupied', floor: 3, description: 'Suite mewah dengan 2 kamar tidur, dapur kecil, dan pemandangan panoramik.' },
    { id: 304, number: '304', type: 'Suite',       price: 900000, status: 'dirty',    floor: 3, description: 'Suite mewah dengan 2 kamar tidur, dapur kecil, dan pemandangan panoramik.' },
  ],

  // ── TABEL: RESERVASI ─────────────────────────────────────────
  // status: active | checkout
  reservations: [
    {
      id: 1001, roomId: 103, guestName: 'Ahmad Fauzi',
      checkIn: '2025-05-10', checkOut: '2025-05-13', nights: 3,
      basePrice: 350000, discount: 0, discountNote: '',
      total: 1050000, status: 'active', cashierId: 4, date: '2025-05-10'
    },
    {
      id: 1002, roomId: 202, guestName: 'Linda Sari',
      checkIn: '2025-05-11', checkOut: '2025-05-14', nights: 3,
      basePrice: 550000, discount: 10, discountNote: 'Member VIP',
      total: 1485000, status: 'active', cashierId: 4, date: '2025-05-11'
    },
    {
      id: 1003, roomId: 303, guestName: 'Budi Prasetyo',
      checkIn: '2025-05-12', checkOut: '2025-05-15', nights: 3,
      basePrice: 900000, discount: 0, discountNote: '',
      total: 2700000, status: 'active', cashierId: 4, date: '2025-05-12'
    },
    {
      id: 1004, roomId: 104, guestName: 'Dewi Rahayu',
      checkIn: '2025-05-05', checkOut: '2025-05-08', nights: 3,
      basePrice: 350000, discount: 5, discountNote: 'Early Bird',
      total: 997500, status: 'checkout', cashierId: 4, date: '2025-05-05'
    },
    {
      id: 1005, roomId: 201, guestName: 'Rudi Hermawan',
      checkIn: '2025-05-08', checkOut: '2025-05-10', nights: 2,
      basePrice: 550000, discount: 0, discountNote: '',
      total: 1100000, status: 'checkout', cashierId: 4, date: '2025-05-08'
    },
    {
      id: 1006, roomId: 301, guestName: 'Maya Anggraini',
      checkIn: '2025-05-01', checkOut: '2025-05-04', nights: 3,
      basePrice: 750000, discount: 15, discountNote: 'Tamu Korporat',
      total: 1912500, status: 'checkout', cashierId: 4, date: '2025-05-01'
    },
  ],

  // ── TABEL: PERMINTAAN DISKON ──────────────────────────────────
  // status: pending | approved | rejected
  discountRequests: [
    {
      id: 2001, roomId: 204, guestName: 'Tono Suharto',
      checkIn: '2025-05-14', checkOut: '2025-05-16', nights: 2,
      basePrice: 550000, requestedDiscount: 20, requestNote: 'Pelanggan Setia 5 Tahun',
      status: 'pending', cashierId: 4, date: '2025-05-13'
    },
    {
      id: 2002, roomId: 302, guestName: 'Fitri Wahyuni',
      checkIn: '2025-05-15', checkOut: '2025-05-17', nights: 2,
      basePrice: 750000, requestedDiscount: 10, requestNote: 'Referral Program',
      status: 'pending', cashierId: 4, date: '2025-05-13'
    },
  ],

  // ── TABEL: PENGELUARAN ────────────────────────────────────────
  // Kategori: lihat DB.expenseCategories
  expenses: [
    { id: 3001, date: '2025-05-01', category: 'Gaji & Tunjangan',      description: 'Gaji karyawan bulan Mei 2025',              amount: 18500000, financeId: 6 },
    { id: 3002, date: '2025-05-02', category: 'Listrik & Air',         description: 'Tagihan PLN & PDAM bulan April 2025',        amount: 4200000,  financeId: 6 },
    { id: 3003, date: '2025-05-03', category: 'Bahan Baku Dapur',      description: 'Pembelian bahan makanan & minuman minggu 1', amount: 2800000,  financeId: 6 },
    { id: 3004, date: '2025-05-05', category: 'Perawatan & Perbaikan', description: 'Perbaikan AC kamar 203',                     amount: 950000,   financeId: 6 },
    { id: 3005, date: '2025-05-07', category: 'Linen & Housekeeping',  description: 'Jasa laundry linen & towel kamar',           amount: 1350000,  financeId: 6 },
    { id: 3006, date: '2025-05-09', category: 'Marketing & Promosi',   description: 'Iklan Google Ads & Instagram Mei',           amount: 2000000,  financeId: 6 },
    { id: 3007, date: '2025-05-10', category: 'Perlengkapan Kantor',   description: 'ATK, tinta printer, dan alat tulis',         amount: 320000,   financeId: 6 },
    { id: 3008, date: '2025-05-12', category: 'Pajak & Retribusi',     description: 'PBB semester I tahun 2025',                  amount: 3750000,  financeId: 6 },
    { id: 3009, date: '2025-05-13', category: 'Bahan Baku Dapur',      description: 'Pembelian bahan makanan & minuman minggu 2', amount: 2650000,  financeId: 6 },
    { id: 3010, date: '2025-05-13', category: 'Transportasi',          description: 'Bensin & parkir operasional',                amount: 450000,   financeId: 6 },
  ],

  // ── TABEL: PENDAPATAN NON-KAMAR ───────────────────────────────
  extraIncome: [
    { id: 4001, date: '2025-05-02', category: 'Restoran & Minibar', description: 'Penjualan restoran & minibar minggu 1', amount: 3200000, financeId: 6 },
    { id: 4002, date: '2025-05-03', category: 'Parkir',             description: 'Pendapatan parkir kendaraan tamu',      amount: 650000,  financeId: 6 },
    { id: 4003, date: '2025-05-07', category: 'Sewa Ruang Event',   description: 'Sewa ballroom — acara pernikahan',      amount: 5500000, financeId: 6 },
    { id: 4004, date: '2025-05-09', category: 'Restoran & Minibar', description: 'Penjualan restoran & minibar minggu 2', amount: 2900000, financeId: 6 },
    { id: 4005, date: '2025-05-11', category: 'Laundry Tamu',       description: 'Layanan laundry pakaian tamu',          amount: 480000,  financeId: 6 },
    { id: 4006, date: '2025-05-12', category: 'Spa & Fasilitas',    description: 'Pendapatan spa & kolam renang',         amount: 1750000, financeId: 6 },
    { id: 4007, date: '2025-05-13', category: 'Sewa Ruang Event',   description: 'Sewa ruang meeting — seminar',          amount: 1200000, financeId: 6 },
  ],

  // ── REFERENSI KATEGORI ────────────────────────────────────────
  expenseCategories: [
    'Gaji & Tunjangan', 'Listrik & Air', 'Bahan Baku Dapur',
    'Perawatan & Perbaikan', 'Linen & Housekeeping', 'Marketing & Promosi',
    'Pajak & Retribusi', 'Perlengkapan Kantor', 'Transportasi',
    'Asuransi', 'Biaya Bank', 'Lain-lain'
  ],

  incomeCategories: [
    'Restoran & Minibar', 'Parkir', 'Laundry Tamu',
    'Sewa Ruang Event', 'Spa & Fasilitas', 'Penjualan Souvenir', 'Lain-lain'
  ],

  // ── AUTO-INCREMENT ID ─────────────────────────────────────────
  _nextUserId:      7,
  _nextResId:       1007,
  _nextDiscReqId:   2003,
  _nextExpenseId:   3011,
  _nextIncomeId:    4008,

  // ════════════════════════════════════════════════════════════
  //  HELPER METHODS
  // ════════════════════════════════════════════════════════════

  getRoom(id)  { return this.rooms.find(r => r.id === id); },
  getUser(id)  { return this.users.find(u => u.id === id); },

  getActiveReservations()   { return this.reservations.filter(r => r.status === 'active'); },
  getCheckoutReservations() { return this.reservations.filter(r => r.status === 'checkout'); },
  getReadyRooms()           { return this.rooms.filter(r => r.status === 'ready'); },
  getPendingDiscounts()     { return this.discountRequests.filter(d => d.status === 'pending'); },

  // Statistik keuangan
  totalRoomIncome()  { return this.reservations.reduce((s, r) => s + r.total, 0); },
  totalExtraIncome() { return this.extraIncome.reduce((s, i) => s + i.amount, 0); },
  totalIncome()      { return this.totalRoomIncome() + this.totalExtraIncome(); },
  totalExpenses()    { return this.expenses.reduce((s, e) => s + e.amount, 0); },
  netProfit()        { return this.totalIncome() - this.totalExpenses(); },
  totalDiscount()    { return this.reservations.reduce((s, r) => s + (r.basePrice * r.nights - r.total), 0); },

  // Format Rupiah
  formatCurrency(n) {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency', currency: 'IDR', minimumFractionDigits: 0
    }).format(n || 0);
  },

  // Format Rupiah singkat (untuk stat card)
  formatShort(n) {
    if (n >= 1e9) return 'Rp' + (n / 1e9).toFixed(1) + 'M';
    if (n >= 1e6) return 'Rp' + (n / 1e6).toFixed(1) + 'jt';
    if (n >= 1e3) return 'Rp' + (n / 1e3).toFixed(0) + 'rb';
    return 'Rp' + n;
  },

  // Format tanggal Indonesia
  formatDate(d) {
    if (!d) return '-';
    return new Date(d).toLocaleDateString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric'
    });
  },

  today() { return new Date().toISOString().split('T')[0]; },

  addDays(dateStr, days) {
    const d = new Date(dateStr);
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  },

  // Tambah data dengan auto-increment
  addReservation(data) {
    const id = this._nextResId++;
    this.reservations.push({ id, ...data });
    return id;
  },
  addDiscountRequest(data) {
    const id = this._nextDiscReqId++;
    this.discountRequests.push({ id, ...data });
    return id;
  },
  addExpense(data) {
    const id = this._nextExpenseId++;
    this.expenses.push({ id, ...data });
    return id;
  },
  addExtraIncome(data) {
    const id = this._nextIncomeId++;
    this.extraIncome.push({ id, ...data });
    return id;
  },
  addUser(data) {
    const id = this._nextUserId++;
    this.users.push({ id, ...data, createdAt: this.today() });
    return id;
  },
};

// ════════════════════════════════════════════════════════════════
//  SESSION MANAGEMENT
// ════════════════════════════════════════════════════════════════
const Session = {
  user: null,

  login(username, password) {
    const u = DB.users.find(x => x.username === username && x.password === password);
    if (u) { this.user = u; return true; }
    return false;
  },

  logout() { this.user = null; },

  is(...roles)     { return this.user && roles.includes(this.user.role); },
  hasRole(...roles){ return this.user && roles.includes(this.user.role); },
};
