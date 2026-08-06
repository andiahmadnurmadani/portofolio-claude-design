import { Stagger, Item, Counter } from '../components/motion';

export default function Stats({ stats }) {
  if (!stats?.length) return null;
  return (
    <section className="stats">
      <div className="container">
        <Stagger className="stats-grid" gap={0.1}>
          {stats.map((s, i) => (
            <Item key={i} className="stat">
              <div className="stat-value serif">
                <Counter to={s.value} suffix={s.suffix} />
              </div>
              <div className="stat-label">{s.label}</div>
            </Item>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
