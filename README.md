# 🏨 HotelPro — Sistem Manajemen Hotel

> Sistem manajemen hotel berbasis web yang ringan, profesional, dan siap pakai — tanpa backend, tanpa instalasi, murni HTML/CSS/JavaScript.

![License](https://img.shields.io/badge/license-MIT-green.svg)
![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-stable-brightgreen.svg)
![Language](https://img.shields.io/badge/language-HTML%20%2F%20CSS%20%2F%20JS-orange.svg)

---

## 📸 Fitur Utama

- **6 Peran Pengguna** dengan akses yang terpisah dan terkontrol
- **Manajemen Kamar** — status dirty, clean, ready, occupied
- **Sistem Reservasi** — check-in, check-out, kalkulator harga otomatis
- **Otorisasi Diskon** — kasir mengajukan, manajer menyetujui/menolak
- **Modul Keuangan Lengkap** — pendapatan, pengeluaran, laporan laba rugi
- **Laporan Eksekutif** — dashboard ringkasan untuk pemilik
- **Tampilan Profesional** — desain modern dengan tema emas dan navy
- **Tanpa Instalasi** — cukup buka `index.html` di browser

---

## 🚀 Cara Penggunaan

### 1. Clone atau Download

```bash
git clone https://github.com/[username]/hotelpro.git
```

Atau download ZIP dan ekstrak.

### 2. Buka di Browser

```
Buka file: index.html
```

Tidak memerlukan server, Node.js, PHP, atau instalasi apapun.

### 3. Login

Pilih akun dari dropdown, masukkan password `1234` untuk semua akun demo.

---

## 👥 Akun Demo

| Nama | Username | Password | Peran |
|------|----------|----------|-------|
| Budi Santoso | `pemilik` | `1234` | Pemilik |
| Sari Dewi | `manager` | `1234` | Manajer |
| Andi Wijaya | `admin` | `1234` | Admin |
| Rini Kusuma | `kasir1` | `1234` | Kasir |
| Hendra Saputra | `housekeeping` | `1234` | Housekeeping |
| Putri Handayani | `keuangan` | `1234` | Keuangan |

---

## 🔐 Peran & Hak Akses

### 👑 Pemilik (Owner)
- Dashboard eksekutif lengkap
- Statistik hunian, pendapatan total, dan total potongan diskon
- Melihat semua reservasi dan status kamar
- Laporan keuangan lengkap termasuk rincian diskon
- Kelola semua pengguna (tambah/hapus)

### 👔 Manajer
- Semua akses Admin
- **Otorisasi Diskon**: menyetujui atau menolak permintaan diskon dari kasir
- Laporan keuangan reservasi
- Kelola pengguna

### 🖥️ Admin
- Dashboard operasional
- Melihat status kamar dan semua reservasi
- Kelola pengguna

### 💰 Kasir
- Melihat kamar berstatus **Siap Dijual** (Ready to Sell)
- **Check-in** dengan kalkulator otomatis (harga × malam)
- Mengajukan diskon (diteruskan ke Manajer untuk otorisasi)
- **Check-out** tamu aktif (kamar otomatis jadi Kotor)
- Riwayat reservasi pribadi

### 🧹 Housekeeping
- Melihat semua kamar dan statusnya
- Mengubah status kamar:
  - **Kotor → Bersih** (setelah dibersihkan)
  - **Bersih → Siap Dijual** (siap untuk dijual ke kasir)
  - **Set Kotor** (jika perlu dikerjakan ulang)

### 💼 Keuangan (Finance)
- **Dashboard Keuangan**: ringkasan pendapatan, pengeluaran, laba bersih, margin
- **Pendapatan**: catat & kelola pendapatan kamar dan non-kamar (restoran, parkir, spa, dll)
- **Pengeluaran**: catat & kelola semua biaya operasional per kategori
- **Laporan Laba Rugi**: income statement lengkap dengan breakdown per kategori, bisa dicetak

---

## 🔄 Alur Kerja Sistem

```
ALUR KAMAR:
Checkout Tamu → [Kasir] → Kamar = KOTOR
                              ↓
                     [Housekeeping] Set Bersih
                              ↓
                     [Housekeeping] Set Siap Dijual
                              ↓
                     [Kasir] Check-in Tamu Baru
                              ↓
                          Kamar = TERISI

ALUR DISKON:
[Kasir] Ajukan diskon → Permintaan dikirim ke Manajer
              ↓
   [Manajer] SETUJUI → Reservasi dibuat, kamar = Terisi
   [Manajer] TOLAK   → Permintaan dibatalkan

ALUR KEUANGAN:
[Kasir] Check-in/out → [Keuangan] Catat pendapatan non-kamar
                     → [Keuangan] Catat pengeluaran
                     → [Keuangan] Lihat Laporan Laba Rugi
                     → [Pemilik] Lihat ringkasan eksekutif
```

---

## 📁 Struktur File

```
hotelpro/
├── index.html      — Halaman utama & struktur HTML
├── style.css       — Semua styling (tema profesional)
├── database.js     — "Database" lokal: semua data & helper
├── app.js          — Logika aplikasi, semua halaman & routing
├── LICENSE         — MIT License
└── README.md       — Dokumentasi ini
```

### Penjelasan `database.js`

File `database.js` berfungsi sebagai lapisan data aplikasi. Semua data tersimpan di objek global `DB` dalam memori browser selama sesi berlangsung. Struktur tabelnya:

| Tabel | Deskripsi |
|-------|-----------|
| `DB.users` | Data pengguna dan peran |
| `DB.rooms` | Data kamar hotel |
| `DB.reservations` | Data reservasi tamu |
| `DB.discountRequests` | Permintaan diskon dari kasir |
| `DB.expenses` | Data pengeluaran operasional |
| `DB.extraIncome` | Pendapatan non-kamar |

> **Catatan:** Data akan hilang saat halaman di-refresh karena disimpan di memori. Untuk persistensi permanen, integrasikan dengan `localStorage`, `IndexedDB`, atau backend pilihan Anda.

---

## 🛠️ Kustomisasi

### Mengganti Data Kamar
Edit array `rooms` di `database.js`:
```javascript
rooms: [
  { id: 101, number: '101', type: 'Standard', price: 350000, status: 'ready', floor: 1, description: '...' },
  // tambahkan kamar lain...
],
```

### Menambah Kategori Pengeluaran
Edit array `expenseCategories` di `database.js`:
```javascript
expenseCategories: [
  'Gaji & Tunjangan', 'Listrik & Air', /* tambahkan kategori baru */
],
```

### Mengganti Nama Hotel
Edit di `index.html` (tag `<title>`) dan di `style.css` / `app.js` cari teks `HotelPro`.

---

## 🌐 Kompatibilitas Browser

| Browser | Status |
|---------|--------|
| Chrome 90+ | ✅ Didukung penuh |
| Firefox 88+ | ✅ Didukung penuh |
| Edge 90+ | ✅ Didukung penuh |
| Safari 14+ | ✅ Didukung penuh |

---

## 📜 Lisensi

```
MIT License

Copyright (c) 2025 [Nama Anda]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🤝 Kontribusi

Pull request, issue, dan saran sangat disambut! Proyek ini dibuat untuk komunitas dan gratis untuk digunakan, dimodifikasi, dan didistribusikan oleh siapa saja.

1. Fork repositori ini
2. Buat branch fitur: `git checkout -b fitur/nama-fitur`
3. Commit perubahan: `git commit -m 'Tambah fitur X'`
4. Push ke branch: `git push origin fitur/nama-fitur`
5. Buat Pull Request

---

## 👨‍💻 Dibuat Oleh

**[Nama Anda]**
- GitHub: [@fauzan-usu](https://github.com/fauzan-usu)

---

*HotelPro v1.0.0 — Dibuat dengan ❤️ untuk komunitas open source Indonesia*
