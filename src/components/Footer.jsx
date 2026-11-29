// Mengimpor komponen motion dari Framer Motion untuk menganimasikan elemen saat masuk ke viewport
import { motion } from "framer-motion";

// Komponen Footer untuk menampilkan identitas brand, hak cipta dinamis, dan tautan kembali ke atas
export default function Footer() {
  return (
    // Elemen footer utama di bagian bawah halaman
    <footer className="footer">
      {/* Wadah berpusat dengan tata letak horizontal untuk isi footer */}
      <div className="container footer-inner">
        {/* Tautan logo/brand yang mengarah kembali ke bagian beranda (#beranda) */}
        <a className="brand footer-brand" href="#beranda">
          {/* Ikon inisial brand 'T' yang disembunyikan dari pembaca layar */}
          <span className="brand-mark" aria-hidden="true">T</span>
          {/* Nama brand dengan aksen warna pada bagian 'Nova' */}
          <span>Tech<span className="brand-accent">Nova</span></span>
        </a>
        {/* Teks hak cipta yang muncul perlahan (fade-in) saat terlihat di layar dan menampilkan tahun berjalan */}
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          &copy; {new Date().getFullYear()} TechNova. Dibuat dengan ide baik.
        </motion.p>
        {/* Tautan cepat untuk menggulir kembali ke bagian atas halaman (#beranda) */}
        <a className="back-to-top" href="#beranda">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}
