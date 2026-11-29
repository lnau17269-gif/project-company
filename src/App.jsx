import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import ContactForm from './components/ContactForm';
import Team from './components/Team';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <Team />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}