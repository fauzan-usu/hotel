# Changelog — HotelPro

Semua perubahan penting pada proyek ini didokumentasikan di file ini.

---

## [1.0.0] — 2025-05-13

### Rilis Perdana 🎉

#### Ditambahkan
- 6 peran pengguna: Pemilik, Manajer, Admin, Kasir, Housekeeping, Keuangan
- Sistem login berbasis peran dengan validasi password
- Manajemen kamar dengan 4 status: dirty, clean, ready, occupied
- Sistem reservasi dengan check-in dan check-out
- Kalkulator harga otomatis (harga × jumlah malam)
- Sistem otorisasi diskon: kasir mengajukan, manajer menyetujui/menolak
- Laporan diskon untuk pemilik
- Modul Keuangan lengkap:
  - Dashboard ringkasan keuangan
  - Pencatatan pendapatan non-kamar
  - Pencatatan pengeluaran per kategori
  - Laporan Laba Rugi (Income Statement)
- Tampilan profesional dengan tema navy & gold
- `database.js` terpisah sebagai lapisan data
- Dukungan cetak laporan (print-friendly)
- Watermark & atribusi MIT License
- README lengkap untuk GitHub

---

*Format changelog mengikuti [Keep a Changelog](https://keepachangelog.com/id/)*
