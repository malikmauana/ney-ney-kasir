# 🍩 Ney Ney Donuts & Coffee - Kasir Mini

Aplikasi kasir mini modern untuk toko donat dan kopi "Ney Ney". Aplikasi ini dirancang responsif untuk digunakan di PC dan perangkat Android.

## ✨ Fitur Utama

### 1. **Sistem Kasir (POS)**
- ✅ Tampilan menu produk dengan ikon lucu
- ✅ Tambah/kurangi jumlah produk di keranjang
- ✅ Sistem diskon berdasarkan persentase
- ✅ Kalkulasi otomatis subtotal, diskon, dan total
- ✅ Input pembayaran dengan perhitungan kembalian

### 2. **Manajemen Inventori**
- ✅ Tambah produk baru dengan nama, harga, stok, dan ikon
- ✅ Edit informasi produk
- ✅ Hapus produk dari daftar
- ✅ Tampil tabel daftar produk lengkap
- ✅ Pengurangan stok otomatis setelah transaksi

### 3. **Manajemen Modal**
- ✅ Input modal awal usaha
- ✅ Tampil total penjualan
- ✅ Perhitungan keuntungan/rugi
- ✅ Tampil total kas real-time

### 4. **Laporan Penjualan**
- ✅ Statistik total transaksi
- ✅ Total penjualan
- ✅ Total diskon diberikan
- ✅ Total item terjual
- ✅ Riwayat transaksi detail

### 5. **Cetak Struk**
- ✅ Struk digital dengan format rapi
- ✅ Tampil semua detail transaksi
- ✅ Fungsi print built-in
- ✅ Download struk (dalam pengembangan)

## 🎨 Desain

### Tema Warna
- **Pink Utama**: #ff69b4
- **Pink Muda**: #ffb6d9
- **Cream**: #fef3e6
- **Cream Gelap**: #f5e6d3

### Ikon Produk Default
- 🍓 Donut Strawberry
- 🍫 Donut Coklat
- 🤍 Donut Vanilla
- 🌈 Donut Rainbow
- ☕ Kopi Espresso
- 🥛 Kopi Latte
- 🍫 Kopi Cappuccino
- 🫐 Smoothie Berry

## 📱 Responsif

Aplikasi dirancang responsif untuk:
- **Desktop/PC**: Layout penuh dengan 2 kolom
- **Tablet**: Layout 1 kolom dengan ukuran optimal
- **Mobile**: Interface mobile-friendly dengan navigasi yang mudah

## 🚀 Cara Menggunakan

### 1. Kasir (POS Tab)
1. Pilih produk dari menu
2. Klik "Beli" untuk menambahkan ke keranjang
3. Gunakan tombol +/- untuk mengatur jumlah
4. Masukkan persentase diskon (opsional)
5. Input jumlah pembayaran
6. Klik "Cetak Struk" untuk menyelesaikan transaksi

### 2. Inventori (Inventory Tab)
1. Isi form "Tambah Produk Baru" dengan:
   - Nama produk
   - Harga
   - Stok awal
   - Icon/Emoji
2. Klik "Tambah Produk"
3. Edit atau hapus produk dari tabel

### 3. Modal (Modal Tab)
1. Masukkan jumlah modal awal
2. Klik "Simpan Modal"
3. Pantau keuntungan/rugi secara real-time

### 4. Laporan (Reports Tab)
- Lihat statistik penjualan harian
- Periksa riwayat transaksi lengkap
- Monitor total diskon dan item terjual

## 💾 Penyimpanan Data

Semua data disimpan di **Local Storage** browser:
- Produk dan inventori
- Riwayat transaksi
- Modal dan revenue

**Catatan**: Data akan hilang jika cache browser dihapus. Backup data secara berkala jika diperlukan.

## 🛠️ Teknologi

- **HTML5**: Struktur markup
- **CSS3**: Styling responsif dengan gradient dan animasi
- **JavaScript**: Logika aplikasi dan manipulasi DOM
- **LocalStorage API**: Penyimpanan data lokal
- **Font Awesome**: Icon library

## 📦 File Struktur

```
ey-ney-kasir/
├── index.html      # File HTML utama
├── style.css       # Stylesheet dengan tema pink & cream
├── app.js          # Logika aplikasi
└── README.md       # Dokumentasi
```

## 🎯 Rencana Pengembangan

- [ ] Export data ke CSV
- [ ] Generate PDF untuk struk dan laporan
- [ ] Backup & restore data
- [ ] Multi-toko support
- [ ] Database backend
- [ ] Sinkronisasi cloud
- [ ] Progressive Web App (PWA)
- [ ] Dark mode

## 📄 Lisensi

Proyek ini bebas digunakan untuk keperluan komersial maupun personal.

## 👨‍💻 Pengembang

**Ney Ney Donuts & Coffee** - Kasir Mini v1.0

---

💖 Dibuat dengan penuh cinta untuk UMKM Ney Ney Donuts & Coffee 🍩☕