// Mengimpor file stylesheet utama untuk komponen App
import './App.css';
// Mengimpor komponen bilah navigasi atas
import Navbar from './components/Navbar';
// Mengimpor komponen bagian hero utama halaman
import Hero from './components/Hero';
// Mengimpor komponen bagian daftar layanan
import ServicesSection from './components/ServicesSection';
// Mengimpor komponen formulir kontak
import ContactForm from './components/ContactForm';
// Mengimpor komponen bagian profil tim
import Team from './components/Team';
// Mengimpor komponen footer halaman
import Footer from './components/Footer';

// Komponen root utama aplikasi React
export default function App() {
  return (
    // Fragment pembungkus agar dapat merender beberapa elemen/komponen utama tanpa node DOM tambahan
    <>
      {/* Menampilkan navbar di bagian atas halaman */}
      <Navbar />
      {/* Konten utama halaman */}
      <main>
        {/* Bagian banner/hero pembuka */}
        <Hero />
        {/* Bagian penjelasan layanan */}
        <ServicesSection />
        {/* Bagian perkenalan anggota tim */}
        <Team />
        {/* Bagian formulir pengiriman pesan/kontak */}
        <ContactForm />
      </main>
      {/* Menampilkan footer di bagian bawah halaman */}
      <Footer />
    </>
  );
}
