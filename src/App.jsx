
import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    nama: "Kalkulator Casio",
    kategori: "Alat Tulis",
    harga: 6000,
    gambar: "/images/kalkulator.png",
    kondisi: "Sangat baik",
    spesifikasi: "240 fungsi, layar LCD, menggunakan baterai.",
    kelengkapan: "Tas",
    deskripsi: "Kalkulator Casio untuk membantu perhitungan matematika dan statistika.",
    pemilik: "Charlotte Jnove",
    fotoPemilik: "/images/owner-charlotte.png",
  },
  {
    id: 2,
    nama: "MacBook Air M2",
    kategori: "Elektronik",
    harga: 50000,
    gambar: "/images/laptop.png",
    kondisi: "Sangat baik",
    spesifikasi: "Chip Apple M2, RAM 8 GB, penyimpanan 256 GB SSD.",
    kelengkapan: "Charger dan tas",
    deskripsi: "MacBook Air M2 untuk mengerjakan tugas dan presentasi kuliah.",
    pemilik: "Nalendra Abello",
    fotoPemilik: "/images/owner-nalendra.png",
  },
  {
    id: 3,
    nama: "Notebook A5",
    kategori: "Buku",
    harga: 8000,
    gambar: "/images/buku-catatan.png",
    kondisi: "Sangat baik",
    spesifikasi: "Ukuran A5, 80 lembar, kertas bergaris, sampul tebal.",
    kelengkapan: "Hanya notebook",
    deskripsi: "Notebook untuk mencatat materi perkuliahan.",
    pemilik: "Cantika Morena",
    fotoPemilik: "/images/owner-cantika.png",
  },
  {
    id: 4,
    nama: "Kabel Charger USB-C",
    kategori: "Elektronik",
    harga: 10000,
    gambar: "/images/kabel-charger.png",
    kondisi: "Sangat baik",
    spesifikasi: "Panjang 1 meter, konektor USB-C, mendukung pengisian daya.",
    kelengkapan: "Charger dan tas",
    deskripsi: "Kabel charger untuk kebutuhan pengisian daya perangkat.",
    pemilik: "Renjana Bumi",
    fotoPemilik: "/images/owner-renjana.png",
  },
];

const loanData = [
  {
    id: 1,
    nama: "Jangka Sorong Digital",
    pemilik: "Jerico Verlando",
    gambar: "/images/jangka-sorong.png",
    fotoPemilik: "/images/owner-jerico.png",
    tanggalPinjam: "27 Oktober 2026",
    tanggalKembali: "31 Oktober 2026",
    status: "Sedang Dipinjam",
  },
  {
    id: 2,
    nama: "Keyboard",
    pemilik: "Winsley Clamentine",
    gambar: "/images/keyboard.png",
    fotoPemilik: "/images/owner-winsley.png",
    tanggalPinjam: "20 Oktober 2026",
    tanggalKembali: "24 Oktober 2026",
    status: "Selesai",
  },
];

function Header({ onHome, onMyLoans }) {
  return (
    <header className="header">
      <h1 onClick={onHome}>PinjamYuk</h1>
      <nav>
        <button onClick={onHome}>Beranda</button>
        <button onClick={onMyLoans}>Peminjaman Saya</button>
      </nav>
    </header>
  );
}

function ProductCard({ product, onDetail }) {
  return (
    <article className="product-card">
      <div className="product-image">
        <img src={product.gambar} alt={product.nama} />
      </div>

      <div className="product-card-content">
        <span className="product-category">{product.kategori}</span>
        <h3>{product.nama}</h3>
        <p className="product-price">
          Rp{product.harga.toLocaleString("id-ID")} / hari
        </p>
        <span className="available-status">● Tersedia</span>
        <button onClick={() => onDetail(product)}>Pinjam</button>
      </div>
    </article>
  );
}

function ProductList({ products, onDetail }) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDetail={onDetail}
        />
      ))}
    </div>
  );
}

function HomePage({ onDetail, onMyLoans }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");

  const categories = ["Semua", "Alat Tulis", "Elektronik", "Buku"];

  const filteredProducts = products.filter((product) => {
    const cocokNama = product.nama
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const cocokKategori =
      selectedCategory === "Semua" ||
      product.kategori === selectedCategory;

    return cocokNama && cocokKategori;
  });

  return (
    <>
      <Header onHome={() => {}} onMyLoans={onMyLoans} />

      <main className="home-page">
        <section className="welcome-section">
          <h2>Temukan Barang yang Kamu Butuhkan!</h2>
          <p>
            Pinjam barang kebutuhan kuliah dengan mudah bersama PinjamYuk.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Cari barang yang kamu butuhkan..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <button onClick={() => setSearchTerm(searchTerm)}>
              Cari
            </button>
          </div>
        </section>

        <section className="catalog-section">
          <div className="section-heading">
            <h2>Jelajahi Barang</h2>
            <p>Temukan barang yang sesuai dengan kebutuhanmu.</p>
          </div>

          <div className="category-tabs">
            {categories.map((category) => (
              <button
                key={category}
                className={selectedCategory === category ? "active" : ""}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <ProductList
            products={filteredProducts}
            onDetail={onDetail}
          />

          {filteredProducts.length === 0 && (
            <p className="empty-products">Barang tidak ditemukan.</p>
          )}
        </section>

        <section className="how-section">
          <h2>Cara Meminjam</h2>
          <p>Ikuti tiga langkah mudah untuk meminjam barang.</p>

          <div className="how-grid">
            <article className="how-card">
              <span>01</span>
              <h3>Pilih Barang</h3>
              <p>Cari dan pilih barang yang kamu butuhkan.</p>
            </article>

            <article className="how-card">
              <span>02</span>
              <h3>Ajukan Peminjaman</h3>
              <p>Tentukan durasi dan ajukan permintaan peminjaman.</p>
            </article>

            <article className="how-card">
              <span>03</span>
              <h3>Ambil Barang</h3>
              <p>Ambil barang sesuai kesepakatan dengan pemilik.</p>
            </article>
          </div>
        </section>

        <section className="home-loan-cta">
          <h2>Sudah Meminjam Barang?</h2>
          <p>Pantau peminjaman dan riwayat barangmu di sini.</p>
          <button onClick={onMyLoans}>Peminjaman Saya →</button>
        </section>
      </main>

      <Footer />
    </>
  );
}

function DetailPage({ product, onBack, onMyLoans }) {
  const [durasi, setDurasi] = useState(1);
  const total = product.harga * durasi;

  return (
    <>
      <Header onHome={onBack} onMyLoans={onMyLoans} />

      <div className="detail-title-bar">
        <h1>Detail Barang</h1>
      </div>

      <main className="detail-page">
        <button className="back-button" onClick={onBack}>
          ← Kembali ke Beranda
        </button>

        <section className="detail-hero">
          <div className="detail-product-image">
            <img src={product.gambar} alt={product.nama} />
          </div>

          <div className="detail-product-heading">
            <h2>{product.nama}</h2>
            <p className="product-category">{product.kategori}</p>
            <span className="available-status">● Tersedia</span>
            <h3 className="detail-price">
              Rp{product.harga.toLocaleString("id-ID")} / hari
            </h3>
            <p className="detail-description">{product.deskripsi}</p>
          </div>
        </section>

        <section className="detail-info-grid">
          <div className="info-card">
            <h3>Informasi Barang</h3>
            <div className="info-row">
              <span>Kondisi:</span>
              <strong>{product.kondisi}</strong>
            </div>
            <div className="info-row">
              <span>Spesifikasi:</span>
              <strong>{product.spesifikasi}</strong>
            </div>
            <div className="info-row">
              <span>Kelengkapan:</span>
              <strong>{product.kelengkapan}</strong>
            </div>
          </div>

          <div className="info-card">
            <h3>Informasi Pemilik</h3>
            <div className="owner-profile">
              <img src={product.fotoPemilik} alt={product.pemilik} />
              <div>
                <h4>{product.pemilik}</h4>
                <p>Mahasiswa aktif · Terverifikasi</p>
              </div>
            </div>
          </div>
        </section>

        <h3 className="rental-heading">Informasi Peminjaman</h3>

        <section className="rental-layout">
          <div className="rental-left">
            <div className="info-card duration-section">
              <h4>Durasi Peminjaman</h4>
              <div className="duration-options">
                {[1, 3, 7].map((hari) => (
                  <button
                    key={hari}
                    className={durasi === hari ? "active" : ""}
                    onClick={() => setDurasi(hari)}
                  >
                    {hari} Hari
                  </button>
                ))}
              </div>
            </div>

            <div className="info-card terms-section">
              <h4>Ketentuan Peminjaman</h4>
              <div className="term-item">
                <strong>Pengambilan Barang</strong>
                <p>Barang diambil sesuai waktu yang disepakati.</p>
              </div>
              <div className="term-item">
                <strong>Pengembalian Barang</strong>
                <p>Barang wajib dikembalikan sesuai durasi peminjaman.</p>
              </div>
              <div className="term-item">
                <strong>Tanggung Jawab</strong>
                <p>Peminjam wajib menjaga kondisi barang.</p>
              </div>
            </div>
          </div>

          <div className="info-card summary-section">
            <h4>Ringkasan Peminjaman</h4>
            <div className="summary-row">
              <span>Harga per hari</span>
              <strong>Rp{product.harga.toLocaleString("id-ID")}</strong>
            </div>
            <div className="summary-row">
              <span>Durasi</span>
              <strong>{durasi} Hari</strong>
            </div>
            <div className="summary-row">
              <span>Status Barang</span>
              <strong className="summary-status">● Tersedia</strong>
            </div>
            <div className="summary-row total-row">
              <span>Total</span>
              <strong>Rp{total.toLocaleString("id-ID")}</strong>
            </div>
            <button
              className="borrow-button"
              onClick={() => alert(`Permintaan peminjaman ${product.nama} diajukan!`)}
            >
              Ajukan Peminjaman
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function LoanCard({ loan }) {
  return (
    <article className="loan-card">
      <div className="loan-image">
        <img src={loan.gambar} alt={loan.nama} />
      </div>

      <div className="loan-card-content">
        <div className="loan-card-heading">
          <div>
            <h3>{loan.nama}</h3>
            <p>Pemilik: {loan.pemilik}</p>
          </div>

          <span
            className={`loan-status ${
              loan.status === "Selesai" ? "completed" : ""
            }`}
          >
            {loan.status}
          </span>
        </div>

        <div className="loan-dates">
          <div>
            <span>Tanggal Peminjaman</span>
            <strong>{loan.tanggalPinjam}</strong>
          </div>
          <div>
            <span>Batas Pengembalian</span>
            <strong>{loan.tanggalKembali}</strong>
          </div>
        </div>

        <div className="loan-owner">
          <img src={loan.fotoPemilik} alt={loan.pemilik} />
          <span>{loan.pemilik}</span>
        </div>

        <button
          className="loan-detail-button"
          onClick={() => alert(`Detail peminjaman ${loan.nama}`)}
        >
          Lihat Detail Peminjaman
        </button>
      </div>
    </article>
  );
}

function MyLoansPage({ onHome }) {
  const [activeTab, setActiveTab] = useState("Semua");

  const tabs = ["Semua", "Sedang Dipinjam", "Selesai"];

  const filteredLoans = loanData.filter((loan) => {
    if (activeTab === "Semua") return true;
    return loan.status === activeTab;
  });

  const currentLoans = filteredLoans.filter(
    (loan) => loan.status === "Sedang Dipinjam"
  );

  const historyLoans = filteredLoans.filter(
    (loan) => loan.status === "Selesai"
  );

  return (
    <>
      <Header onHome={onHome} onMyLoans={() => {}} />

      <div className="detail-title-bar">
        <h1>Peminjaman Saya</h1>
      </div>

      <main className="my-loans-page">
        <div className="loans-heading">
          <h2>Daftar Peminjaman</h2>
          <p>Pantau barang yang sedang kamu pinjam dan riwayat peminjamanmu.</p>
        </div>

        <div className="loan-tabs">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "Sedang Dipinjam" ? "Sedang dipinjam" : tab}
            </button>
          ))}
        </div>

        {(activeTab === "Semua" || activeTab === "Sedang Dipinjam") && (
          <section className="loan-section">
            <h3>Sedang Dipinjam</h3>

            {currentLoans.length > 0 ? (
              currentLoans.map((loan) => (
                <LoanCard key={loan.id} loan={loan} />
              ))
            ) : (
              <p className="empty-loans">
                Belum ada barang yang sedang dipinjam.
              </p>
            )}

            {currentLoans.length > 0 && (
              <div className="return-reminder">
                <strong>Pengingat Pengembalian</strong>
                <p>
                  Jangan lupa mengembalikan barang sesuai tanggal
                  yang telah ditentukan. Pastikan kondisi barang
                  tetap baik.
                </p>
              </div>
            )}
          </section>
        )}

        {(activeTab === "Semua" || activeTab === "Selesai") && (
          <section className="loan-section">
            <h3>Riwayat Peminjaman</h3>

            {historyLoans.length > 0 ? (
              historyLoans.map((loan) => (
                <LoanCard key={loan.id} loan={loan} />
              ))
            ) : (
              <p className="empty-loans">
                Belum ada riwayat peminjaman.
              </p>
            )}
          </section>
        )}

        <button className="loan-home-button" onClick={onHome}>
          ← Kembali ke Beranda
        </button>
      </main>

      <Footer />
    </>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <h2>PinjamYuk</h2>
      <p>Solusi mudah untuk pinjam barang kebutuhan kuliah.</p>
      <span>© 2026 PinjamYuk</span>
    </footer>
  );
}

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentPage, setCurrentPage] = useState("home");

  const goHome = () => {
    setSelectedProduct(null);
    setCurrentPage("home");
  };

  const goToLoans = () => {
    setSelectedProduct(null);
    setCurrentPage("loans");
  };

  if (currentPage === "loans") {
    return <MyLoansPage onHome={goHome} />;
  }

  if (selectedProduct) {
    return (
      <DetailPage
        product={selectedProduct}
        onBack={goHome}
        onMyLoans={goToLoans}
      />
    );
  }

  return (
    <HomePage
      onDetail={setSelectedProduct}
      onMyLoans={goToLoans}
    />
  );
}

export default App;
