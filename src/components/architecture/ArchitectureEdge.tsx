import type { ArchitectureEdge as EdgeData, ArchitectureTheme, NodeLayout } from "../../lib/architecture/types";

function anchor(box: NodeLayout, side: "left" | "right" | "top" | "bottom") {
  if (side === "left") return { x: box.x, y: box.y + box.height / 2 };
  if (side === "top") return { x: box.x + box.width / 2, y: box.y };
  if (side === "bottom") return { x: box.x + box.width / 2, y: box.y + box.height };
  return { x: box.x + box.width, y: box.y + box.height / 2 };
}

type Props = { edge: EdgeData; layout: Record<string, NodeLayout>; theme: ArchitectureTheme; markerId: string };
export default function ArchitectureEdge({ edge, layout, theme, markerId }: Props) {
  const from = layout[edge.from];
  const to = layout[edge.to];
  if (!from || !to) return null;
  const fromSide = edge.fromSide || "right";
  const toSide = edge.toSide || "left";
  const start = anchor(from, fromSide);
  const end = anchor(to, toSide);
  const horizontal = fromSide === "left" || fromSide === "right";
  const distance = Math.max(36, Math.abs(horizontal ? end.x - start.x : end.y - start.y) * 0.4);
  const control1 = horizontal
    ? { x: start.x + (fromSide === "right" ? distance : -distance), y: start.y }
    : { x: start.x, y: start.y + (fromSide === "bottom" ? distance : -distance) };
  const control2 = horizontal
    ? { x: end.x + (toSide === "left" ? -distance : distance), y: end.y }
    : { x: end.x, y: end.y + (toSide === "top" ? -distance : distance) };
  const path = `M ${start.x} ${start.y} C ${control1.x} ${control1.y}, ${control2.x} ${control2.y}, ${end.x} ${end.y}`;
  const edgeTheme = theme.edge?.[edge.kind || "data"] || theme.edge?.data || {};
  const stroke = edge.visual?.stroke || edgeTheme.stroke || "#8ea0ad";
  const width = edge.visual?.width || edgeTheme.width || 1.8;
  const dashArray = edge.visual?.dashArray ?? edgeTheme.dashArray;

  return (
    <g className="architecture-edge" data-kind={edge.kind || "data"}>
      <path
        d={path} fill="none" stroke={stroke} strokeWidth={width}
        strokeDasharray={dashArray} opacity={edge.visual?.opacity ?? 1}
        strokeLinecap="round" strokeLinejoin="round" markerEnd={`url(#${markerId})`}
      />
      {edge.label ? (
        <text
          x={(start.x + end.x) / 2}
          y={(start.y + end.y) / 2 - 8}
          fill="#71818e" fontSize={11} fontWeight={650} textAnchor="middle"
          paintOrder="stroke" stroke="#fbfcfd" strokeWidth={4} strokeLinejoin="round"
        >{edge.label}</text>
      ) : null}
    </g>
  );
}
