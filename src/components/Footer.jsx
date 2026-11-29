import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#beranda">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>Tech<span className="brand-accent">Nova</span></span>
        </a>
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          &copy; {new Date().getFullYear()} TechNova. Dibuat dengan ide baik.
        </motion.p>
        <a className="back-to-top" href="#beranda">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}
