"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { ARCHITECTURE_NODE_SIZE, type ArchitectureGraph } from "../../lib/architecture/types";
import { DEFAULT_ARCHITECTURE_THEME } from "../../lib/architecture/theme";
import ArchitectureViewport from "./ArchitectureViewport";
import ArchitectureNodeCard from "./ArchitectureNodeCard";
import ArchitectureEdge from "./ArchitectureEdge";
import ArchitectureLegend from "./ArchitectureLegend";
import ArchitectureZoomControls from "./ArchitectureZoomControls";
import ArchitectureInspector from "./ArchitectureInspector";
import styles from "./ArchitectureCanvas.module.css";

export default function ArchitectureCanvas({ graph }: { graph: ArchitectureGraph }) {
  const initialSelection = graph.defaultSelection?.inference || graph.views.inference.nodeIds[0] || graph.nodes[0]?.id || "";
  const [mode, setMode] = useState<"inference" | "training">("inference");
  const [selected, setSelected] = useState(initialSelection);
  const [detailOpen, setDetailOpen] = useState(false);
  const [zoom, setZoom] = useState(0.45);
  const [controller, setController] = useState<ArchitectureViewportController | null>(null);
  const controllerRef = useRef<ArchitectureViewportController | null>(null);
  const view = graph.views[mode];
  const theme = graph.theme || DEFAULT_ARCHITECTURE_THEME;
  const nodes = useMemo(() => graph.nodes.filter((node) => view.nodeIds.includes(node.id)), [graph.nodes, view.nodeIds]);
  const edges = useMemo(() => graph.edges.filter((edge) => view.edgeIds.includes(edge.id)), [graph.edges, view.edgeIds]);
  const layout = useMemo(() => Object.fromEntries(
    Object.entries(graph.layout).map(([id, item]) => [id, { ...item, ...ARCHITECTURE_NODE_SIZE }]),
  ), [graph.layout]);
  const active = nodes.find((node) => node.id === selected) || nodes[0];
  const markerId = `architecture-arrow-${graph.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;

  const handleController = useCallback((next: ArchitectureViewportController | null) => {
    controllerRef.current = next;
    setController(next);
  }, []);
  const handleZoomChange = useCallback((nextZoom: number) => setZoom(nextZoom), []);
  const handleNodeSelect = useCallback((id: string) => { setSelected(id); setDetailOpen(true); }, []);
  const shouldIgnoreClick = useCallback(() => Boolean(controllerRef.current?.consumeClickSuppression()), []);
  const handleCanvasClick = useCallback((event: React.MouseEvent<SVGSVGElement>) => {
    if (controllerRef.current?.consumeClickSuppression()) return;
    const target = event.target as Element;
    if (target.closest?.(".node-hit, .unit-card")) return;
    setDetailOpen(false);
  }, []);

  const changeMode = (nextMode: "inference" | "training") => {
    setMode(nextMode);
    setSelected(graph.defaultSelection?.[nextMode] || graph.views[nextMode].nodeIds[0] || graph.nodes[0]?.id || "");
    setDetailOpen(false);
  };

  return (
    <section className={styles.root}>
      {graph.showModeSwitch ? (
        <div className={styles.modeHeader}>
          <div className="version-switch architecture-mode-switch" role="tablist" aria-label="架构视图">
            <button className={`version-button${mode === "inference" ? " active" : ""}`} type="button" role="tab" aria-selected={mode === "inference"} onClick={() => changeMode("inference")}>前向推理</button>
            <button className={`version-button${mode === "training" ? " active" : ""}`} type="button" role="tab" aria-selected={mode === "training"} onClick={() => changeMode("training")}>训练与匹配</button>
          </div>
        </div>
      ) : null}
      <div className={`diagram-panel ${styles.panel}`}>
        <div className="diagram-toolbar">
          <ArchitectureLegend theme={theme}/>
          <ArchitectureZoomControls controller={controller} zoom={zoom}/>
        </div>
        <ArchitectureViewport width={view.canvas.width} height={view.canvas.height} initialZoom={0.45} fitOnMount={false}
          label={`${graph.name} · ${view.label}`} onControllerReady={handleController}
          onZoomChange={handleZoomChange} onCanvasClick={handleCanvasClick}>
          <defs><marker id={markerId} markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="oklch(0.560 0.026 220)"/></marker></defs>
          <rect x="0" y="0" width={view.canvas.width} height={view.canvas.height} fill={theme.canvas?.background || "transparent"} pointerEvents="none"/>
          <g>{edges.map((edge) => <ArchitectureEdge key={edge.id} edge={edge} layout={layout} theme={theme} markerId={markerId}/>)}</g>
          <g>{nodes.map((node) => {
            const nodeLayout = layout[node.id];
            if (!nodeLayout) return null;
            return <ArchitectureNodeCard key={node.id} node={node} layout={nodeLayout} theme={theme} selected={active?.id === node.id} onSelect={handleNodeSelect} shouldIgnoreClick={shouldIgnoreClick}/>;
          })}</g>
        </ArchitectureViewport>
        <ArchitectureInspector node={active} open={detailOpen} onClose={() => setDetailOpen(false)}/>
      </div>
    </section>
  );
}
