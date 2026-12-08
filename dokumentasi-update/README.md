# PinjamYuk (React + Vite)

Aplikasi peminjaman barang antarmahasiswa. Dokumen ini berisi hasil **PT M10: Audit & Perbaikan Responsif**.

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Audit Responsif (PT M10)

Pengujian dilakukan di Chrome DevTools Device Mode pada lebar **360px**, **768px**, dan **1280px**, serta **zoom browser 200%**. Semua perbaikan ada di `src/App.css` (komponen React tidak diubah). Riwayat commit menyimpan CSS sebelum dan sesudah perbaikan.

### Ringkasan temuan

| No | Lebar | Masalah | Penyebab | Perbaikan |
|---|---|---|---|---|
| 1 | 360px | Kartu Durasi dan Ketentuan Peminjaman terpotong di kanan, teks tombol durasi pecah dua baris | `.duration-options` tanpa `flex-wrap`, kolom grid `1fr` melebar mengikuti isi | `flex-wrap: wrap` dan `minmax(0, 1fr)` |
| 2 | 360px | Tombol navigasi, tab, tombol Kembali, dan tombol durasi lebih pendek dari 44px | Tinggi hanya dari padding kecil, `.back-button` tanpa padding | `min-height: 44px` dan `min-width: 44px` |
| 3 | 360px | Nilai di kartu Informasi Barang sempit dan terpotong-potong | `.info-row` memakai kolom label tetap 125px, foto pemilik tetap 105px | Satu kolom di bawah 600px, foto pemilik 72px |
| 4 | Zoom 200% | Kartu Peminjaman Saya sempit, judul dan label tanggal pecah banyak baris | Gambar tetap 220px dan kartu baru bertumpuk di 600px | Breakpoint tumpuk dipindah ke 720px |

### Tangkapan layar sebelum dan sesudah

Semua gambar ada di folder [`docs/screenshots`](docs/screenshots).

#### 1. Beranda, 360px

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-01-beranda-360.png" width="280"> | <img src="docs/screenshots/sesudah-01-beranda-360.png" width="280"> |

Beranda tampil satu kolom produk dan tab kategori turun baris agar tidak keluar layar. Tidak ada masalah di lebar ini, dipakai sebagai pembanding. Pada versi sesudah, tab kategori memiliki tinggi minimal 44px.

#### 2. Beranda, 768px

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-02-beranda-768.png" width="380"> | <img src="docs/screenshots/sesudah-02-beranda-768.png" width="380"> |

Kartu produk tampil dua kolom, gambar tidak meluap, dan tidak ada gulir horizontal. Layout di lebar tablet sudah sesuai sejak awal, jadi hanya tinggi tombol yang berubah.

#### 3. Beranda, 1280px

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-03-beranda-1280.png" width="380"> | <img src="docs/screenshots/sesudah-03-beranda-1280.png" width="380"> |

Kartu produk tampil empat kolom dengan jarak rapi. Tampilan desktop tidak berubah setelah perbaikan, artinya perbaikan untuk layar kecil tidak merusak layout besar.

#### 4. Temuan 1: kartu Durasi Peminjaman, 360px

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-04-detail-360-durasi.png" width="280"> | <img src="docs/screenshots/sesudah-04-detail-360-durasi.png" width="280"> |

**Sebelum:** kartu Durasi dan Ketentuan Peminjaman terpotong di sisi kanan layar, dan teks tombol "1 Hari", "3 Hari", "7 Hari" pecah menjadi dua baris karena terhimpit.
**Sesudah:** kartu muat penuh di layar dan tombol durasi tersusun rapi serta teksnya tetap satu baris.

```css
.duration-options { display: flex; flex-wrap: wrap; gap: 12px; }
.duration-options button { flex: 1 1 80px; min-height: 44px; white-space: nowrap; }
.rental-layout { grid-template-columns: minmax(0, 1fr); }
```

#### 5. Pemeriksaan gulir horizontal, 360px

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-05-console-360-true.png" width="280"> | <img src="docs/screenshots/sesudah-05-console-360-false.png" width="280"> |

Pemeriksaan memakai kode `document.documentElement.scrollWidth > innerWidth` di Console. Setelah perbaikan hasilnya `false`, artinya tidak ada gulir horizontal di 360px.

#### 6. Temuan 3: kartu Informasi Barang dan pemilik, 360px

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-06-detail-360-info.png" width="280"> | <img src="docs/screenshots/sesudah-06-detail-360-info.png" width="280"> |

**Sebelum:** kolom nilai hanya sekitar 95px karena label memakai lebar tetap 125px, sehingga teks pecah banyak baris. Foto pemilik 105px terlalu besar untuk kartu sempit.
**Sesudah:** label berada di atas dan nilai di bawahnya dengan lebar penuh. Foto pemilik mengecil menjadi 72px.

```css
@media (max-width: 600px) {
  .info-row { grid-template-columns: minmax(0, 1fr); gap: 4px; }
  .owner-profile img { width: 72px; height: 72px; }
}
```

#### 7. Temuan 2: ukuran target sentuh, 360px

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-07-ukuran-tombol.png" width="280"> | <img src="docs/screenshots/sesudah-07-ukuran-tombol.png" width="280"> |

**Sebelum:** tombol yang diperiksa lewat Inspect memiliki tinggi di bawah 44px sehingga sulit ditekan jari.
**Sesudah:** tinggi tombol minimal 44px.

```css
.header nav button, .category-tabs button, .back-button,
.loan-tabs button, .loan-detail-button { min-height: 44px; min-width: 44px; }
.back-button { padding: 10px 12px; }
```

#### 8. Temuan 4: Peminjaman Saya, zoom 200%

| Sebelum | Sesudah |
|---|---|
| <img src="docs/screenshots/sebelum-08-pinjaman-zoom200.png" width="380"> | <img src="docs/screenshots/sesudah-08-pinjaman-zoom200.png" width="380"> |

**Sebelum:** pada lebar efektif sekitar 640px, gambar tetap 220px memakan sepertiga kartu. Judul "Jangka Sorong Digital" pecah menjadi tiga baris dan label tanggal pecah menjadi dua baris.
**Sesudah:** kartu bertumpuk, gambar berada di atas dengan lebar penuh dan teks di bawahnya, sehingga judul tidak pecah berlebihan.

```css
@media (max-width: 720px) {
  .loan-card { flex-direction: column; }
  .loan-image { width: 100%; min-width: 0; }
  .loan-card-heading { flex-direction: column; }
  .loan-dates { flex-direction: column; gap: 18px; }
}
```

### Pemeriksaan akhir

- [x] Tidak ada gulir horizontal di 360px dan pada zoom 200%
- [x] Target sentuh minimal 44px pada tombol dan tab
- [x] Gambar produk tidak meluap dari kartunya (`max-width: 100%` dan `object-fit: contain`)
