"use client";

type Props = { controller: ArchitectureViewportController | null; zoom: number };
const presets = [0.6, 1, 1.6];

export default function ArchitectureZoomControls({ controller, zoom }: Props) {
  return (
    <div className="toolbar-actions architecture-controls">
      <div className="zoom-tools">
        <button className="icon-button" type="button" aria-label="缩小" disabled={!controller} onClick={() => controller?.zoomTo(zoom - 0.12)}>−</button>
        <input
          type="range" min="1" max="220" value={Math.round(zoom * 100)}
          aria-label="缩放比例" disabled={!controller}
          onChange={(event) => controller?.zoomTo(Number(event.target.value) / 100)}
        />
        <button className="icon-button" type="button" aria-label="放大" disabled={!controller} onClick={() => controller?.zoomTo(zoom + 0.12)}>+</button>
        <div className="zoom-presets">
          {presets.map((value) => (
            <button key={value} className={`preset-button${Math.abs(zoom - value) < 0.01 ? " active" : ""}`} type="button" onClick={() => controller?.zoomTo(value, true)}>{Math.round(value * 100)}%</button>
          ))}
          <button className="preset-button" type="button" onClick={() => controller?.fit()}>适屏</button>
        </div>
        <button className="icon-button" type="button" aria-label="重置缩放" onClick={() => controller?.reset(0.45)}>↺</button>
      </div>
      <span className="zoom-readout">{Math.round(zoom * 100)}%</span>
    </div>
  );
}
