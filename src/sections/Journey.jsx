import { Reveal, Stagger, Item } from '../components/motion';

export default function Journey({ experiences }) {
  if (!experiences?.length) return null;
  return (
    <section className="section" id="journey">
      <div className="container">
        <Reveal>
          <div className="sec-head">
            <span className="sec-num mono">03</span>
            <h2 className="sec-title serif">Perjalanan</h2>
          </div>
        </Reveal>
        <Stagger className="journey" gap={0.14}>
          {experiences.map((e) => (
            <Item key={e.id} className="journey-item">
              <div className="journey-period mono">{e.period}</div>
              <div className="journey-body">
                <h3 className="serif">{e.role}</h3>
                <p className="journey-org">{e.org}</p>
                <p className="journey-desc">{e.description}</p>
              </div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
