type Metric = { label: string; value: string };

type Props = {
  items?: Metric[];
  id?: string;
  ariaLabel?: string;
  ariaLabelI18n?: string;
};

export default function ModelMetricStrip({
  items, id, ariaLabel = "模型配置摘要", ariaLabelI18n,
}: Props) {
  return (
    <section className="summary-strip" id={id} aria-label={ariaLabel} data-i18n-aria={ariaLabelI18n}>
      {items?.map((item) => (
        <div className="metric" key={item.label}>
          <span>{item.label}</span>
          <strong title={item.value}>{item.value}</strong>
        </div>
      ))}
    </section>
  );
}
