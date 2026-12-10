type Metric = { label: string; value: string };

export default function ModelMetricStrip({ items }: { items: Metric[] }) {
  return (
    <section className="summary-strip" aria-label="模型配置摘要">
      {items.map((item) => (
        <div className="metric" key={item.label}>
          <span>{item.label}</span>
          <strong title={item.value}>{item.value}</strong>
        </div>
      ))}
    </section>
  );
}
