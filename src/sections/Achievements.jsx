import { Reveal, Stagger, Item } from '../components/motion';

export default function Achievements({ achievements }) {
  if (!achievements?.length) return null;
  return (
    <section className="section section-dark" id="achievements">
      <div className="container">
        <Reveal>
          <div className="sec-head">
            <span className="sec-num mono">04</span>
            <h2 className="sec-title serif">Yang sudah dicapai</h2>
          </div>
        </Reveal>
        <Stagger className="ach-list" gap={0.12}>
          {achievements.map((a) => (
            <Item key={a.id} className="ach-item">
              <span className="ach-year mono">{a.year}</span>
              <div>
                <h3 className="serif">{a.title}</h3>
                <p className="ach-org mono">{a.org}</p>
                <p className="ach-desc">{a.description}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
