import { motion } from 'motion/react';
import { Reveal, Stagger, Item } from '../components/motion';
import { FiServer, FiCode, FiTool, FiUsers, FiZap } from 'react-icons/fi';

const ICONS = { server: FiServer, code: FiCode, wrench: FiTool, users: FiUsers, sparkles: FiZap };

export default function Areas({ areas }) {
  if (!areas?.length) return null;
  return (
    <section className="section" id="areas">
      <div className="container">
        <Reveal>
          <div className="sec-head">
            <span className="sec-num mono">01</span>
            <h2 className="sec-title serif">Bidang yang saya kuasai</h2>
            <p className="sec-sub">Bukan hanya satu keahlian — kombinasi yang saling menguatkan.</p>
          </div>
        </Reveal>
        <Stagger className="areas-list" gap={0.12}>
          {areas.map((a, i) => {
            const Icon = ICONS[a.icon] || FiZap;
            return (
              <Item key={a.id}>
                <motion.div className="area-row" whileHover={{ x: 10 }} transition={{ duration: 0.3 }}>
                  <span className="area-idx mono">0{i + 1}</span>
                  <span className="area-icon"><Icon /></span>
                  <div className="area-main">
                    <h3 className="serif">{a.title}</h3>
                    <p className="area-subtitle mono">{a.subtitle}</p>
                    <p className="area-desc">{a.description}</p>
                    <div className="area-tags">
                      {(a.tags || []).map((t) => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                </motion.div>
              </Item>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
