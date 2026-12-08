# PinjamYuk (React + Vite)

Aplikasi peminjaman barang antarmahasiswa. Dokumen ini berisi hasil **PT M10: Audit & Perbaikan Responsif**.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Audit Responsif (PT M10)

Pengujian dilakukan menggunakan Chrome DevTools Device Mode pada lebar **360px**, **768px**, dan **1280px**, serta zoom browser **200%**.

Perbaikan dilakukan pada file `src/App.css`, tanpa mengubah komponen React. Riwayat commit GitHub menyimpan perubahan CSS sebelum dan sesudah perbaikan.

### Ringkasan Temuan

| No. | Lebar | Masalah | Penyebab | Perbaikan |
|---|---|---|---|---|
| 1 | 360px | Kartu Durasi dan Ketentuan Peminjaman terpotong di kanan, teks tombol durasi pecah dua baris | `.duration-options` tanpa `flex-wrap`, kolom grid `1fr` melebar mengikuti isi | `flex-wrap: wrap` dan `minmax(0, 1fr)` |
| 2 | 360px | Tombol navigasi, tab, tombol Kembali, dan tombol durasi lebih pendek dari 44px | Tinggi hanya dari padding kecil, `.back-button` tanpa padding | `min-height: 44px` dan `min-width: 44px` |
| 3 | 360px | Nilai di kartu Informasi Barang sempit dan terpotong-potong | `.info-row` memakai kolom label tetap 125px, foto pemilik tetap 105px | Satu kolom di bawah 600px, foto pemilik 72px |
| 4 | Zoom 200% | Kartu Peminjaman Saya sempit, judul dan label tanggal pecah banyak baris | Gambar tetap 220px dan kartu baru bertumpuk di 600px | Breakpoint tumpuk dipindah ke 720px |

## Tangkapan Layar Sebelum dan Sesudah

Semua screenshot disimpan di folder [`docs/screenshots`](docs/screenshots).

### 1. Beranda, 360px

| Sebelum | Sesudah |
|---|---|
| ![Sebelum beranda 360px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-01-beranda-360.png) | ![Sesudah beranda 360px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-01-beranda-360.png) |

Beranda tampil satu kolom produk dan tab kategori turun baris agar tidak keluar layar. Pada versi sesudah, tab kategori memiliki tinggi minimal 44px.

### 2. Beranda, 768px

| Sebelum | Sesudah |
|---|---|
| ![Sebelum beranda 768px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-02-beranda-768.png) | ![Sesudah beranda 768px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-02-beranda-768.png) |

Kartu produk tampil dua kolom, gambar tidak meluap, dan tidak ada gulir horizontal. Layout tablet sudah sesuai sejak awal, sehingga perubahan utamanya adalah penyesuaian tinggi tombol.

### 3. Beranda, 1280px

| Sebelum | Sesudah |
|---|---|
| ![Sebelum beranda 1280px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-03-beranda-1280.png) | ![Sesudah beranda 1280px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-03-beranda-1280.png) |

Kartu produk tampil empat kolom dengan jarak rapi. Perbaikan pada layar kecil tidak merusak tampilan desktop.

### 4. Temuan 1: Kartu Durasi Peminjaman, 360px

| Sebelum | Sesudah |
|---|---|
| ![Sebelum durasi 360px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-04-detail-360-durasi.png) | ![Sesudah durasi 360px](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-04-detail-360-durasi.png) |

**Sebelum:** Kartu Durasi dan Ketentuan Peminjaman terpotong di sisi kanan layar. Teks tombol "1 Hari", "3 Hari", dan "7 Hari" pecah menjadi dua baris.

**Sesudah:** Kartu muat penuh di layar dan tombol durasi tersusun rapi.

```css
.duration-options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.duration-options button {
  flex: 1 1 80px;
  min-height: 44px;
  white-space: nowrap;
}

.rental-layout {
  grid-template-columns: minmax(0, 1fr);
}
```

### 5. Pemeriksaan Gulir Horizontal, 360px

| Sebelum | Sesudah |
|---|---|
| ![Sebelum pemeriksaan scroll](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-05-console-360-true.png) | ![Sesudah pemeriksaan scroll](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-05-console-360-false.png) |

Pemeriksaan menggunakan kode berikut di Console:

```javascript
document.documentElement.scrollWidth > innerWidth
```

Setelah perbaikan, hasilnya `false`, artinya tidak ada gulir horizontal pada lebar 360px.

### 6. Temuan 3: Kartu Informasi Barang dan Pemilik, 360px

| Sebelum | Sesudah |
|---|---|
| ![Sebelum informasi barang](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-06-detail-360-info.png) | ![Sesudah informasi barang](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-06-detail-360-info.png) |

**Sebelum:** Kolom nilai hanya sekitar 95px karena label memakai lebar tetap 125px. Akibatnya, teks pecah menjadi banyak baris. Foto pemilik berukuran 105px juga terlalu besar untuk kartu sempit.

**Sesudah:** Label berada di atas dan nilai di bawahnya dengan lebar penuh. Foto pemilik mengecil menjadi 72px.

```css
@media (max-width: 600px) {
  .info-row {
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
  }

  .owner-profile img {
    width: 72px;
    height: 72px;
  }
}
```

### 7. Temuan 2: Ukuran Target Sentuh, 360px

| Sebelum | Sesudah |
|---|---|
| ![Sebelum ukuran tombol](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-07-ukuran-tombol.png) | ![Sesudah ukuran tombol](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-07-ukuran-tombol.png) |

**Sebelum:** Tombol yang diperiksa melalui Inspect memiliki tinggi di bawah 44px sehingga kurang nyaman ditekan dengan jari.

**Sesudah:** Tinggi tombol minimal 44px.

```css
.header nav button,
.category-tabs button,
.back-button,
.loan-tabs button,
.loan-detail-button {
  min-height: 44px;
  min-width: 44px;
}

.back-button {
  padding: 10px 12px;
}
```

### 8. Temuan 4: Peminjaman Saya, Zoom 200%

| Sebelum | Sesudah |
|---|---|
| ![Sebelum peminjaman zoom 200%](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sebelum-08-pinjaman-zoom200.png) | ![Sesudah peminjaman zoom 200%](https://raw.githubusercontent.com/kaylazraka/PinjamYuk-React/main/docs/screenshots/sesudah-08-pinjaman-zoom200.png) |

**Sebelum:** Pada lebar efektif sekitar 640px, gambar tetap berukuran 220px dan memakan banyak ruang. Judul "Jangka Sorong Digital" serta label tanggal menjadi terlalu banyak baris.

**Sesudah:** Kartu bertumpuk, gambar berada di atas dengan lebar penuh, dan teks berada di bawahnya.

```css
@media (max-width: 720px) {
  .loan-card {
    flex-direction: column;
  }

  .loan-image {
    width: 100%;
    min-width: 0;
  }

  .loan-card-heading {
    flex-direction: column;
  }

  .loan-dates {
    flex-direction: column;
    gap: 18px;
  }
}
```

## Pemeriksaan Akhir

- [x] Tidak ada gulir horizontal di 360px dan pada zoom 200%.
- [x] Target sentuh tombol dan tab minimal 44px.
- [x] Gambar produk tidak meluap dari kartu menggunakan `max-width: 100%` dan `object-fit: contain`.
- [x] Tampilan diuji pada lebar 360px, 768px, dan 1280px.
- [x] Screenshot sebelum dan sesudah disimpan di folder `docs/screenshots`.
