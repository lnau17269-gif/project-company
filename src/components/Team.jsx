import { motion } from "framer-motion";
import imgIcon1 from "../assets/icon1.svg";
import imgIcon2 from "../assets/icon2.svg";
import imgIcon3 from "../assets/icon3.svg";

const teamMembers = [
  { name: "Andi Wijaya", role: "CEO", img: imgIcon1 },
  { name: "Siti Rahma", role: "CTO", img: imgIcon2 },
  { name: "Budi Santoso", role: "CMO", img: imgIcon3 },
];

export default function Team() {
  return (
    <section id="tim" className="section team-section">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow">Orang di balik ide</p>
          <h2 className="section-heading">Kenalan dengan <span>tim kami.</span></h2>
          <p className="section-description">Kolaborasi lintas keahlian untuk menciptakan pengalaman digital yang lebih baik.</p>
        </div>
        <div className="team-grid">
        {teamMembers.map((member, i) => (
          <motion.article
            key={member.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12, duration: 0.6 }}
            className="team-card">
            <img src={member.img} alt="" loading="lazy" />
            <h4>{member.name}</h4>
            <p>{member.role}</p>
          </motion.article>
        ))}
        </div>
      </div>
    </section>
  );
}