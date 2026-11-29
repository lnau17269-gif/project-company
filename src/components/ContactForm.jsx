import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({ nama: '', email: '', pesan: '' });
  const [draftCreated, setDraftCreated] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setDraftCreated(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Konsultasi dari ${formData.nama}`);
    const body = encodeURIComponent(
      `Nama: ${formData.nama}\nEmail: ${formData.email}\n\nPesan:\n${formData.pesan}`,
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
    setDraftCreated(true);
  };

  return (
    <section id="kontak" className="section contact-section">
      <div className="container contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">Mari mulai sesuatu yang hebat</p>
          <h2 className="section-heading">Punya ide? <span>Kami siap mendengar.</span></h2>
          <p className="section-description">Ceritakan kebutuhan Anda. Kami akan membantu menemukan langkah terbaik untuk mengembangkannya.</p>
          <div className="contact-prompt"><span aria-hidden="true">✳</span> Balasan dimulai dari percakapan yang baik.</div>
        </div>
        <div className="contact-card">
          <h3>Ceritakan proyek Anda</h3>
          <p className="form-intro">Isi formulir berikut untuk menyiapkan email konsultasi.</p>
          <form onSubmit={handleSubmit} className="contact-form">
            <label className="contact-label" htmlFor="nama">Nama lengkap</label>
            <input className="contact-input" id="nama" type="text" name="nama" placeholder="Nama Anda" autoComplete="name" value={formData.nama} onChange={handleChange} required />
            <label className="contact-label" htmlFor="email">Alamat email</label>
            <input className="contact-input" id="email" type="email" name="email" placeholder="nama@email.com" autoComplete="email" value={formData.email} onChange={handleChange} required />
            <label className="contact-label" htmlFor="pesan">Tentang proyek Anda</label>
            <textarea className="contact-input contact-textarea" id="pesan" name="pesan" placeholder="Ceritakan sedikit tentang ide atau kebutuhan Anda..." value={formData.pesan} onChange={handleChange} required />
            <button className="button button-primary contact-button" type="submit">Siapkan email <span aria-hidden="true">↗</span></button>
            {draftCreated && (
              <p className="form-status" role="status">
                Draft email sudah disiapkan. Lengkapi alamat tujuan di aplikasi email Anda lalu kirim.
              </p>
            )}
            <p className="form-note">Formulir ini membuka aplikasi email Anda; pesan tidak dikirim otomatis.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
