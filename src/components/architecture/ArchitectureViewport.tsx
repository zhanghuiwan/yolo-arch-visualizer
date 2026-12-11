"use client";

import { useEffect, useRef } from "react";
import styles from "./ArchitectureViewport.module.css";

type Props = {
  width: number;
  height: number;
  fitKey?: string;
  initialZoom?: number;
  fitOnMount?: boolean;
  label: string;
  onControllerReady?: (controller: ArchitectureViewportController | null) => void;
  onZoomChange?: (zoom: number) => void;
  onCanvasClick?: (event: React.MouseEvent<SVGSVGElement>) => void;
  children: React.ReactNode;
};

export default function ArchitectureViewport({
  width, height, fitKey = "", initialZoom = 0.7, fitOnMount = true, label,
  onControllerReady, onZoomChange, onCanvasClick, children,
}: Props) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<SVGSVGElement>(null);
  const controllerRef = useRef<ArchitectureViewportController | null>(null);
  const sizeRef = useRef({ width, height });
  const viewRef = useRef<ArchitectureViewportState>({ zoom: initialZoom, panX: 0, panY: 0 });
  const callbacksRef = useRef({ onControllerReady, onZoomChange, onCanvasClick });

  callbacksRef.current = { onControllerReady, onZoomChange, onCanvasClick };
  sizeRef.current = { width, height };

  useEffect(() => {
    const viewport = viewportRef.current;
    const canvas = canvasRef.current;
    if (!viewport || !canvas || !window.ArchitectureViewport) return;

    const controller = window.ArchitectureViewport.create({
      viewport, canvas, minZoom: 0.01, maxZoom: 2.2, fitOnMount,
      interactiveSelector: ".node-hit, .unit-card, .architecture-controls, [data-no-pan], button, input, a",
      getCanvasSize: () => sizeRef.current,
      getView: () => viewRef.current,
      setView: (view) => { viewRef.current = view; },
      onZoomChange: (view) => callbacksRef.current.onZoomChange?.(view.zoom),
    });
    controllerRef.current = controller;
    callbacksRef.current.onControllerReady?.(controller);
    if (!fitOnMount) {
      controller.zoomTo(initialZoom, true);
      controller.panBy(
        Math.max(0, (viewport.clientWidth - sizeRef.current.width * initialZoom) / 2),
        Math.max(0, (viewport.clientHeight - sizeRef.current.height * initialZoom) / 2),
      );
    }
    const frame = window.requestAnimationFrame(() => controller.refresh());

    return () => {
      window.cancelAnimationFrame(frame);
      controller.destroy();
      controllerRef.current = null;
      callbacksRef.current.onControllerReady?.(null);
    };
  }, [fitOnMount, initialZoom]);

  useEffect(() => {
    controllerRef.current?.apply();
  }, [width, height]);

  useEffect(() => {
    if (fitKey) controllerRef.current?.fit();
  }, [fitKey]);

  return (
    <div ref={viewportRef} className={`diagram-scroll ${styles.viewport}`} tabIndex={0} role="region" aria-label={label}>
      <svg ref={canvasRef} className={styles.canvas} viewBox={`0 0 ${width} ${height}`}
        width={width} height={height} role="group" aria-label={label}
        onClick={(event) => callbacksRef.current.onCanvasClick?.(event)}>
        {children}
      </svg>
    </div>
  );
}
