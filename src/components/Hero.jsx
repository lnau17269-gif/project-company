// Komponen Hero untuk menampilkan bagian pembuka utama, tombol aksi, bukti sosial, dan ilustrasi dashboard
export default function Hero() {
  return (
    // Bagian hero utama dengan ID anchor '#beranda'
    <section id="beranda" className="hero-section">
      {/* Wadah utama dengan tata letak grid dua kolom */}
      <div className="container hero-layout">
        {/* Kolom kiri: pesan utama, deskripsi, tombol navigasi, dan indikator tim */}
        <div className="hero-content">
          {/* Label pembuka (eyebrow) dengan titik indikator status */}
          <p className="eyebrow"><span className="eyebrow-dot" /> Partner digital untuk bisnis berkembang</p>
          {/* Judul utama (H1) dengan penyorotan warna pada frasa solusi digital */}
          <h1>Ide hebat, jadi <span>solusi digital</span> yang berdampak.</h1>
          {/* Paragraf deskripsi singkat mengenai nilai layanan */}
          <p className="hero-description">
            Kami membantu bisnis bertumbuh melalui teknologi, desain, dan pengalaman digital yang dirancang untuk manusia.
          </p>
          {/* Tombol aksi utama menuju bagian layanan dan tombol sekunder menuju bagian kontak */}
          <div className="hero-actions">
            <a className="button button-primary" href="#layanan">Jelajahi layanan <span aria-hidden="true">→</span></a>
            <a className="button button-quiet" href="#kontak">Ceritakan ide Anda <span aria-hidden="true">↗</span></a>
          </div>
          {/* Elemen bukti sosial/identitas tim dengan avatar inisial */}
          <div className="hero-proof">
            <span className="proof-avatars" aria-hidden="true"><i>T</i><i>N</i><i>+</i></span>
            <span>Tim kreatif, hasil yang berarti</span>
          </div>
        </div>
        {/* Kolom kanan: ilustrasi visual dashboard beserta elemen dekoratif dan catatan melayang */}
        <div className="hero-visual" aria-label="Ilustrasi dashboard proyek digital" role="img">
          {/* Lingkaran orbit dekoratif luar dan dalam */}
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          {/* Kartu utama pratinjau metrik dan grafik batang */}
          <div className="dashboard-card">
            {/* Baris atas kartu dashboard dengan indikator status dan ikon opsi */}
            <div className="dashboard-top"><span className="dashboard-dot" /><span>Project overview</span><span className="dashboard-menu">•••</span></div>
            {/* Judul kartu dan indikator tren naik */}
            <div className="dashboard-title">Pertumbuhan digital <span>↗</span></div>
            {/* Keterangan konteks metrik */}
            <p className="dashboard-subtitle">Performa proyek Anda</p>
            {/* Angka pertumbuhan utama dan periode waktu */}
            <div className="dashboard-metric">+38.6% <small>bulan ini</small></div>
            {/* Visualisasi 12 batang grafik bulanan */}
            <div className="chart-bars" aria-hidden="true">
              <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
            </div>
            {/* Label bulan pada sumbu bawah grafik */}
            <div className="chart-labels"><span>Jan</span><span>Mar</span><span>Mei</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
          </div>
          {/* Kartu catatan melayang di sisi kanan bawah */}
          <div className="floating-note"><span className="note-icon">✦</span><span><strong>Ide jadi nyata</strong><small>Selangkah demi selangkah</small></span></div>
          {/* Lencana centang melayang di sisi kiri atas */}
          <div className="floating-check" aria-hidden="true">✓</div>
        </div>
      </div>
    </section>
  );
}
