export {};

declare global {
  type ArchitectureViewportState = { zoom: number; panX: number; panY: number };

  interface ArchitectureViewportController {
    apply(): void;
    refresh(): void;
    zoomTo(value: number, resetPan?: boolean): ArchitectureViewportState;
    zoomAt(value: number, clientX?: number, clientY?: number): ArchitectureViewportState;
    panBy(dx: number, dy: number): ArchitectureViewportState;
    fit(padding?: number, maxZoom?: number): ArchitectureViewportState;
    reset(zoom?: number): ArchitectureViewportState;
    consumeClickSuppression(): boolean;
    destroy(): void;
  }

  interface Window {
    ArchitectureViewport?: {
      create(options: {
        viewport: HTMLElement;
        canvas: SVGSVGElement;
        minZoom?: number;
        maxZoom?: number;
        fitOnMount?: boolean;
        interactiveSelector?: string;
        getCanvasSize: () => { width: number; height: number };
        getView: () => ArchitectureViewportState;
        setView: (view: ArchitectureViewportState) => void;
        onZoomChange?: (view: ArchitectureViewportState) => void;
        onPanEnd?: (moved: boolean) => void;
      }): ArchitectureViewportController;
    };
    YoloArchitectureApp?: { mount(): void; unmount(): void };
  }
}
