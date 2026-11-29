import ServiceCard from './ServiceCard';

export default function ServicesSection() {
  const dataLayanan = [
    { id: 1, title: 'Web Development', description: 'Pengembangan web responsif dan cepat.', icon: '💻' },
    { id: 2, title: 'Mobile Apps', description: 'Aplikasi Android dan iOS berkualitas.', icon: '📱' },
    { id: 3, title: 'UI/UX Design', description: 'Desain antarmuka modern dan intuitif.', icon: '🎨' },
  ];

  return (
    <section id="layanan" className="section services-section">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow">Apa yang kami kerjakan</p>
          <h2 className="section-heading">Solusi yang tepat untuk <span>langkah berikutnya.</span></h2>
          <p className="section-description">Dari strategi hingga peluncuran, kami siap membantu mewujudkan kebutuhan digital bisnis Anda.</p>
        </div>
        <div className="grid-3">
        {dataLayanan.map((item) => (
          <ServiceCard
            key={item.id}
            title={item.title}
            description={item.description}
            icon={item.icon}
          />
        ))}
        </div>
      </div>
    </section>
  );
}
