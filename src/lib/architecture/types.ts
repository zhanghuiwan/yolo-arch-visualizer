export type TensorDimension = number | string;
export type TensorShape = TensorDimension[];
export type ArchitectureNodeKind = "input" | "preprocess" | "backbone" | "projection" | "operator" | "position" | "transformer" | "embedding" | "head" | "output" | "training" | "loss";
export type ArchitectureNodeVariant = "standard" | "compact" | "stage" | "stacked";
export type ArchitectureNodeShape = "rounded" | "rectangle" | "pill";
export type ArchitectureNodeVisual = {
  variant?: ArchitectureNodeVariant; shape?: ArchitectureNodeShape; fill?: string; stroke?: string;
  selectedStroke?: string; textColor?: string; mutedTextColor?: string; accent?: string;
  radius?: number; badge?: string; showOutput?: boolean;
};
export type ArchitectureEdgeVisual = { stroke?: string; width?: number; dashArray?: string; opacity?: number };
export type ArchitectureTheme = {
  canvas?: { background?: string; border?: string };
  node?: { default?: ArchitectureNodeVisual; kinds?: Partial<Record<ArchitectureNodeKind, ArchitectureNodeVisual>> };
  edge?: { data?: ArchitectureEdgeVisual; position?: ArchitectureEdgeVisual; training?: ArchitectureEdgeVisual; auxiliary?: ArchitectureEdgeVisual };
};
export type ArchitectureNode = {
  id: string; title: string; subtitle?: string; kind: ArchitectureNodeKind; section: "forward" | "training";
  summary: string; inputs?: Array<{ name: string; shape: TensorShape }>; outputs?: Array<{ name: string; shape: TensorShape }>;
  repeat?: string; parameters?: Array<{ name: string; value: string }>; details: string[]; sourceUrl?: string; visual?: ArchitectureNodeVisual;
};
export type AnchorSide = "left" | "right" | "top" | "bottom";
export type ArchitectureEdge = {
  id: string; from: string; to: string; label?: string; kind?: "data" | "position" | "training" | "auxiliary";
  fromSide?: AnchorSide; toSide?: AnchorSide; visual?: ArchitectureEdgeVisual;
};
export const ARCHITECTURE_NODE_SIZE = { width: 220, height: 92 } as const;
export type NodeLayout = { x: number; y: number; width: number; height: number };
export type ArchitectureView = { label: string; description: string; nodeIds: string[]; edgeIds: string[]; canvas: { width: number; height: number } };
export type ArchitectureGraph = {
  id: string; name: string; family: string; description: string; nodes: ArchitectureNode[]; edges: ArchitectureEdge[];
  layout: Record<string, NodeLayout>; theme?: ArchitectureTheme;
  defaultSelection?: { inference?: string; training?: string };
  showModeSwitch?: boolean;
  views: { inference: ArchitectureView; training: ArchitectureView };
};
