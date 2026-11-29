export default function Hero() {
  return (
    <section id="beranda" className="hero-section">
      <div className="container hero-layout">
        <div className="hero-content">
          <p className="eyebrow"><span className="eyebrow-dot" /> Partner digital untuk bisnis berkembang</p>
          <h1>Ide hebat, jadi <span>solusi digital</span> yang berdampak.</h1>
          <p className="hero-description">
            Kami membantu bisnis bertumbuh melalui teknologi, desain, dan pengalaman digital yang dirancang untuk manusia.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#layanan">Jelajahi layanan <span aria-hidden="true">→</span></a>
            <a className="button button-quiet" href="#kontak">Ceritakan ide Anda <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-proof">
            <span className="proof-avatars" aria-hidden="true"><i>T</i><i>N</i><i>+</i></span>
            <span>Tim kreatif, hasil yang berarti</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Ilustrasi dashboard proyek digital" role="img">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="dashboard-card">
            <div className="dashboard-top"><span className="dashboard-dot" /><span>Project overview</span><span className="dashboard-menu">•••</span></div>
            <div className="dashboard-title">Pertumbuhan digital <span>↗</span></div>
            <p className="dashboard-subtitle">Performa proyek Anda</p>
            <div className="dashboard-metric">+38.6% <small>bulan ini</small></div>
            <div className="chart-bars" aria-hidden="true">
              <i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i />
            </div>
            <div className="chart-labels"><span>Jan</span><span>Mar</span><span>Mei</span><span>Jul</span><span>Sep</span><span>Nov</span></div>
          </div>
          <div className="floating-note"><span className="note-icon">✦</span><span><strong>Ide jadi nyata</strong><small>Selangkah demi selangkah</small></span></div>
          <div className="floating-check" aria-hidden="true">✓</div>
        </div>
      </div>
    </section>
  );
}