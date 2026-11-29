import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navigasi utama">
        <a className="brand" href="#beranda" onClick={closeMenu} aria-label="TechNova, beranda">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>Tech<span className="brand-accent">Nova</span></span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <ul id="main-navigation" className={`nav-list${menuOpen ? ' is-open' : ''}`}>
          <li><a className="nav-link" href="#beranda" onClick={closeMenu}>Beranda</a></li>
          <li><a className="nav-link" href="#layanan" onClick={closeMenu}>Layanan</a></li>
          <li><a className="nav-link" href="#tim" onClick={closeMenu}>Tim Kami</a></li>
          <li><a className="nav-cta" href="#kontak" onClick={closeMenu}>Hubungi Kami <span aria-hidden="true">↗</span></a></li>
        </ul>
      </nav>
    </header>
  );
}
