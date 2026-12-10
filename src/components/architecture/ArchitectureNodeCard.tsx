import type { ArchitectureNode, ArchitectureTheme, NodeLayout } from "../../lib/architecture/types";

const KIND_BADGES: Record<string, string> = {
  input: "IN", preprocess: "PRE", backbone: "BB", projection: "FUS",
  operator: "OP", position: "POS", transformer: "TR", embedding: "QRY",
  head: "HEAD", output: "OUT", training: "TRN", loss: "LOSS",
};
const shapeText = (shape?: Array<string | number>) => shape?.map(String).join(" × ") || "";
const repeatCount = (repeat?: string) => repeat?.match(/(?:×|x)\s*(\d+)/i)?.[1];

type Props = {
  node: ArchitectureNode;
  layout: NodeLayout;
  theme: ArchitectureTheme;
  selected: boolean;
  onSelect: (id: string) => void;
  shouldIgnoreClick: () => boolean;
};

export default function ArchitectureNodeCard({ node, layout, theme, selected, onSelect, shouldIgnoreClick }: Props) {
  const visual = { ...(theme.node?.default || {}), ...(theme.node?.kinds?.[node.kind] || {}), ...(node.visual || {}) };
  const fill = visual.fill || "#ffffff";
  const stroke = selected ? (visual.selectedStroke || "#246d78") : (visual.stroke || "#d8e1e6");
  const textColor = visual.textColor || "#213d50";
  const mutedColor = visual.mutedTextColor || "#687b89";
  const radius = visual.shape === "rectangle" ? 0 : visual.shape === "pill" ? layout.height / 2 : (visual.radius ?? 8);
  const output = node.outputs?.[0];
  const repeat = repeatCount(node.repeat);
  const stacked = visual.variant === "stacked" || Boolean(repeat);
  const dividerX = layout.width - 56;
  const contentWidth = Math.max(72, layout.width - 82);
  const titleFontSize = layout.width >= 270 ? 20 : layout.width >= 220 ? 17 : 15;
  const fits = (value: string, fontSize: number) => value.length * fontSize * 0.56 > contentWidth ? contentWidth : undefined;
  const badge = visual.badge || (repeat ? `×${repeat}` : KIND_BADGES[node.kind] || node.kind.toUpperCase());

  const handleClick = () => { if (!shouldIgnoreClick()) onSelect(node.id); };

  return (
    <g className="node-hit architecture-node" data-kind={node.kind} data-selected={selected ? "true" : "false"}
      transform={`translate(${layout.x} ${layout.y})`} role="button" tabIndex={0}
      aria-label={`${node.title}，查看模块详情`}
      onClick={(event) => { event.stopPropagation(); handleClick(); }}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); handleClick(); } }}>
      {stacked ? (
        <>
          <rect x={6} y={6} width={layout.width} height={layout.height} rx={radius} fill={fill} stroke={stroke} opacity={0.34}/>
          <rect x={3} y={3} width={layout.width} height={layout.height} rx={radius} fill={fill} stroke={stroke} opacity={0.62}/>
        </>
      ) : null}
      <rect x={0} y={0} width={layout.width} height={layout.height} rx={radius} fill={fill} stroke={stroke}
        strokeWidth={selected ? 2.8 : 1.35}
        style={{filter:selected ? "drop-shadow(0 3px 7px #1e374622)" : "none"}}/>
      <line x1={dividerX} y1={0} x2={dividerX} y2={layout.height} stroke={mutedColor} strokeOpacity={0.55} strokeWidth={1}/>
      <text x={16} y={28} fill={textColor} fontSize={titleFontSize} fontWeight={860}
        textLength={fits(node.title,titleFontSize)} lengthAdjust="spacingAndGlyphs" pointerEvents="none">{node.title}</text>
      {node.subtitle ? (
        <text x={16} y={54} fill={textColor} fontSize={13} fontWeight={680}
          textLength={fits(node.subtitle,13)} lengthAdjust="spacingAndGlyphs" pointerEvents="none">{node.subtitle}</text>
      ) : null}
      {visual.showOutput !== false && output ? (
        <text x={16} y={78} fill={textColor} fontSize={12.5} fontWeight={650}
          fontFamily="ui-monospace, SFMono-Regular, Consolas, monospace"
          textLength={fits(`out ${shapeText(output.shape)}`,12.5)} lengthAdjust="spacingAndGlyphs" pointerEvents="none">
          out {shapeText(output.shape)}
        </text>
      ) : null}
      <text x={dividerX + 28} y={layout.height / 2 + 3} fill={visual.accent || mutedColor}
        fontSize={visual.badge || repeat ? 11 : 10} fontWeight={850} textAnchor="middle"
        textLength={badge.length > 5 ? 42 : undefined} lengthAdjust="spacingAndGlyphs" pointerEvents="none">{badge}</text>
      {stacked ? (
        <g pointerEvents="none">
          {Array.from({ length: Math.min(Number(repeat || 3), 6) }).map((_, index) => (
            <rect key={index} x={16 + index * 16} y={layout.height - 5} width={13} height={3} rx={1}
              fill={visual.accent || stroke} opacity={0.55 + index * 0.07}/>
          ))}
        </g>
      ) : null}
    </g>
  );
}
