type Props = { kicker: string; title: string; meta?: string };

export default function ModelSectionHeading({ kicker, title, meta }: Props) {
  return (
    <div className="model-section-heading">
      <div>
        <p className="model-section-kicker">{kicker}</p>
        <h2>{title}</h2>
      </div>
      {meta ? <span className="model-section-meta">{meta}</span> : null}
    </div>
  );
}
