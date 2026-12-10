import type { ArchitectureTheme } from "../../lib/architecture/types";

const items = [
  ["backbone", "Backbone", "#507b98"],
  ["transformer", "Transformer", "#6685b4"],
  ["embedding", "Query / Embedding", "#8c79b4"],
  ["head", "Prediction Head", "#ad8a4c"],
  ["training", "Training", "#b58b58"],
  ["loss", "Loss", "#b66d68"],
] as const;

export default function ArchitectureLegend({ theme }: { theme: ArchitectureTheme }) {
  return (
    <div className="legend" aria-label="架构模块图例">
      {items.map(([kind, label, fallback]) => {
        const color = theme.node?.kinds?.[kind]?.accent || theme.node?.kinds?.[kind]?.stroke || fallback;
        return <span key={kind}><i className="legend-dot" style={{ background: color }} /><span>{label}</span></span>;
      })}
    </div>
  );
}
