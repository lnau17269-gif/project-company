// Mengimpor hook useState dari React untuk mengelola status buka/tutup menu navigasi mobile
import { useState } from 'react';

// Komponen Navbar untuk menampilkan header utama, brand, tautan navigasi, dan tombol menu responsif
export default function Navbar() {
  // State untuk mengontrol apakah menu navigasi pada layar kecil sedang terbuka atau tertutup
  const [menuOpen, setMenuOpen] = useState(false);

  // Fungsi helper untuk menutup menu navigasi (digunakan saat tautan diklik)
  const closeMenu = () => setMenuOpen(false);

  return (
    // Elemen header utama yang menempel di bagian atas halaman
    <header className="site-header">
      {/* Bilah navigasi utama dengan label aksesibilitas dalam bahasa Indonesia */}
      <nav className="navbar container" aria-label="Navigasi utama">
        {/* Tautan logo/brand yang mengarah ke bagian #beranda dan menutup menu jika terbuka */}
        <a className="brand" href="#beranda" onClick={closeMenu} aria-label="TechNova, beranda">
          {/* Kotak inisial brand 'T' yang disembunyikan dari pembaca layar */}
          <span className="brand-mark" aria-hidden="true">T</span>
          {/* Nama brand dengan aksen warna pada kata 'Nova' */}
          <span>Tech<span className="brand-accent">Nova</span></span>
        </a>
        {/* Tombol toggle menu hamburger untuk tampilan mobile/layar sempit */}
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {/* Tiga garis dekoratif pembentuk ikon hamburger */}
          <span />
          <span />
          <span />
        </button>
        {/* Daftar tautan navigasi utama; menambahkan kelas 'is-open' saat menuOpen bernilai true */}
        <ul id="main-navigation" className={`nav-list${menuOpen ? ' is-open' : ''}`}>
          <li><a className="nav-link" href="#beranda" onClick={closeMenu}>Beranda</a></li>
          <li><a className="nav-link" href="#layanan" onClick={closeMenu}>Layanan</a></li>
          <li><a className="nav-link" href="#tim" onClick={closeMenu}>Tim Kami</a></li>
          {/* Tombol call-to-action menuju bagian kontak */}
          <li><a className="nav-cta" href="#kontak" onClick={closeMenu}>Hubungi Kami <span aria-hidden="true">↗</span></a></li>
        </ul>
      </nav>
    </header>
  );
}
