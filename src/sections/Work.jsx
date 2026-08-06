import { motion } from 'motion/react';
import { Reveal, Stagger, Item } from '../components/motion';

export default function Work({ projects }) {
  if (!projects?.length) return null;
  return (
    <section className="section section-warm" id="work">
      <div className="container">
        <Reveal>
          <div className="sec-head">
            <span className="sec-num mono">02</span>
            <h2 className="sec-title serif">Karya pilihan</h2>
            <p className="sec-sub">Sistem yang saya bangun dan jalankan — bukan sekadar konsep.</p>
          </div>
        </Reveal>
        <Stagger className="work-grid" gap={0.1}>
          {projects.map((p) => (
            <Item key={p.id}>
              <motion.article
                className="work-card"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
              >
                <div className="work-top">
                  <span className={`work-status mono st-${p.status}`}>
                    {p.status === 'live' ? '● aktif' : p.status === 'wip' ? '◐ proses' : '○ arsip'}
                  </span>
                  {p.link && (
                    <a className="work-link" href={p.link} target="_blank" rel="noreferrer">↗</a>
                  )}
                </div>
                <h3 className="serif">{p.title}</h3>
                <p className="work-desc">{p.description}</p>
                <div className="work-tech mono">
                  {(p.tech || []).map((t) => <span key={t}>{t}</span>)}
                </div>
              </motion.article>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
