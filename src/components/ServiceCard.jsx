export default function ServiceCard({ title, description, icon }) {
  return (
    <article className="service-card">
      <div className="service-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{description}</p>
      <a className="text-link" href="#kontak" aria-label={`Diskusikan layanan ${title}`}>
        Diskusikan layanan <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
