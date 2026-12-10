import type { ArchitectureNode, ArchitectureTheme, NodeLayout } from "../../lib/architecture/types";

const KIND_LABELS: Record<string, string> = {
  input: "INPUT", preprocess: "PREPROCESS", backbone: "BACKBONE", projection: "PROJECTION",
  operator: "OPERATOR", position: "POSITION", transformer: "TRANSFORMER",
  embedding: "QUERY / EMBEDDING", head: "PREDICTION HEAD", output: "OUTPUT", training: "TRAINING", loss: "LOSS",
};
const shapeText = (shape?: Array<string | number>) => shape?.map(String).join(" × ") || "";

type Props = { node: ArchitectureNode; layout: NodeLayout; theme: ArchitectureTheme; selected: boolean; onSelect: (id: string) => void; shouldIgnoreClick: () => boolean };

export default function ArchitectureNodeCard({ node, layout, theme, selected, onSelect, shouldIgnoreClick }: Props) {
  const visual = { ...(theme.node?.default || {}), ...(theme.node?.kinds?.[node.kind] || {}), ...(node.visual || {}) };
  const fill = visual.fill || "#ffffff";
  const stroke = selected ? (visual.selectedStroke || "#246d78") : (visual.stroke || "#d8e1e6");
  const textColor = visual.textColor || "#213d50";
  const mutedColor = visual.mutedTextColor || "#687b89";
  const radius = visual.shape === "rectangle" ? 0 : visual.shape === "pill" ? layout.height / 2 : (visual.radius ?? 8);
  const output = node.outputs?.[0];
  const stacked = visual.variant === "stacked" || Boolean(node.repeat && /×|x/i.test(node.repeat));
  const handleClick = () => { if (!shouldIgnoreClick()) onSelect(node.id); };

  return (
    <g className="node-hit architecture-node" data-kind={node.kind} data-selected={selected ? "true" : "false"}
      transform={`translate(${layout.x} ${layout.y})`} role="button" tabIndex={0}
      aria-label={`${node.title}，查看模块详情`}
      onClick={(event) => { event.stopPropagation(); handleClick(); }}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); handleClick(); } }}>
      {stacked ? <><rect x={7} y={7} width={layout.width} height={layout.height} rx={radius} fill={fill} stroke={stroke} opacity={0.34}/><rect x={3} y={3} width={layout.width} height={layout.height} rx={radius} fill={fill} stroke={stroke} opacity={0.62}/></> : null}
      <rect x={0} y={0} width={layout.width} height={layout.height} rx={radius} fill={fill} stroke={stroke} strokeWidth={selected ? 2.8 : 1.45}
        style={{filter:selected ? "drop-shadow(0 4px 9px #1e374622)" : "drop-shadow(0 3px 7px #1e374612)"}}/>
      {visual.accent ? <rect x={0} y={radius} width={4} height={Math.max(0,layout.height-radius*2)} rx={2} fill={visual.accent} pointerEvents="none"/> : null}
      <text x={14} y={20} fill={mutedColor} fontSize={9} fontWeight={850} letterSpacing="1.1" pointerEvents="none">{KIND_LABELS[node.kind] || node.kind.toUpperCase()}</text>
      <text x={14} y={45} fill={textColor} fontSize={14} fontWeight={800} pointerEvents="none">{node.title}</text>
      {visual.variant !== "compact" && node.subtitle ? <text x={14} y={65} fill={mutedColor} fontSize={10} pointerEvents="none">{node.subtitle}</text> : null}
      {visual.badge ? <g pointerEvents="none"><rect x={layout.width-52} y={9} width={40} height={18} rx={9} fill={visual.accent || "#456878"}/><text x={layout.width-32} y={21.5} fill="#fff" fontSize={9} fontWeight={800} textAnchor="middle">{visual.badge}</text></g> : null}
      {visual.showOutput !== false && output ? <text x={14} y={layout.height-12} fill={mutedColor} fontSize={9} fontFamily="ui-monospace, SFMono-Regular, Consolas, monospace" pointerEvents="none">OUT {shapeText(output.shape)}</text> : null}
      {node.repeat && !stacked ? <text x={layout.width-12} y={layout.height-12} fill={mutedColor} fontSize={9} textAnchor="end" pointerEvents="none">{node.repeat}</text> : null}
    </g>
  );
}
