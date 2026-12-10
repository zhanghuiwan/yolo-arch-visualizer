"use client";

import { useEffect } from "react";
import Script from "next/script";
import ModelNav from "../../../components/ModelNav";
import ModelPageHeader from "../../../components/ModelPageHeader";
import ModelSectionHeading from "../../../components/ModelSectionHeading";
import ModelMetricStrip from "../../../components/ModelMetricStrip";

export default function YOLOPage() {
  const assetBase = process.env.NEXT_PUBLIC_BASE_PATH || "";

  useEffect(() => {
    window.YoloArchitectureApp?.mount();
    return () => window.YoloArchitectureApp?.unmount();
  }, []);

  return (
    <div className="page-frame model-page-frame">
      <ModelNav active="yolo" />
      <ModelPageHeader
        kicker="Ultralytics YOLO · 多版本架构对比 · Detect P3/P4/P5"
        title="YOLO 网络结构动态图解"
        kickerDataI18n="shell.kicker"
        titleDataI18n="shell.title"
        rightClassName="control-cluster"
      >
        <div className="language-switch" id="languageSwitch" aria-label="选择界面语言" data-i18n-aria="language.switchLabel" />
        <div className="version-switch" id="versionSwitch" aria-label="选择 YOLO 版本" data-i18n-aria="shell.versionSwitchAria" />
        <div className="model-switch" id="modelSwitch" aria-label="选择模型规模" data-i18n-aria="shell.modelSwitchAria" />
      </ModelPageHeader>

      <main className="app-shell">
        <ModelMetricStrip id="summaryStrip" ariaLabel="当前模型摘要" ariaLabelI18n="shell.summaryAria" />
        <ModelSectionHeading kicker="YOLO MODEL GRAPH" title="网络结构与数据流" meta="YOLOv5 · YOLOv8 · YOLO11 · YOLO26" />
        <section className="workspace">
          <div className="diagram-panel">
            <div className="diagram-toolbar">
              <div className="legend" aria-label="图例" data-i18n-aria="shell.legendAria">
                <span><i className="legend-dot backbone" /><span data-i18n="legend.backbone">Backbone</span></span>
                <span><i className="legend-dot neck" /><span data-i18n="legend.neck">Neck / PAN-FPN</span></span>
                <span><i className="legend-dot detect" /><span data-i18n="legend.detect">Detect</span></span>
                <span><i className="legend-dot inner" /><span data-i18n="legend.detail">详情面板</span></span>
                <span><i className="legend-line" /><span data-i18n="legend.skip">跨层拼接</span></span>
                <span><i className="legend-stack" aria-hidden="true" /><span data-i18n="legend.repeat">×N 模块重复堆叠</span></span>
              </div>
              <div className="toolbar-actions">
                <div className="zoom-tools" aria-label="缩放画布" data-i18n-aria="zoom.toolsAria">
                  <button className="icon-button" id="zoomOut" type="button">−</button>
                  <input id="zoomRange" type="range" min="1" max="220" defaultValue={70} aria-label="缩放比例" />
                  <button className="icon-button" id="zoomIn" type="button">+</button>
                  <div className="zoom-presets" id="zoomPresets">
                    <button className="preset-button" type="button" data-zoom="0.6">60%</button>
                    <button className="preset-button" type="button" data-zoom="1">100%</button>
                    <button className="preset-button" type="button" data-zoom="1.6">160%</button>
                    <button className="preset-button" id="zoomFit" type="button">适屏</button>
                  </div>
                  <button className="icon-button" id="zoomReset" type="button">↺</button>
                </div>
                <button id="compareTrigger" className="reference-trigger" type="button"><span aria-hidden="true">↔</span> <span data-i18n="compare.button">版本对比</span></button>
                <button id="referenceTrigger" className="reference-trigger" type="button"><span aria-hidden="true">📚</span> <span data-i18n="reference.button">知识库</span></button>
                <span className="zoom-readout" id="zoomReadout">70%</span>
              </div>
            </div>
            <div className="diagram-scroll" id="diagramScroll" tabIndex={0}>
              <svg id="diagram" role="group" aria-labelledby="diagramTitle diagramDesc" />
            </div>
          </div>

          <aside className="detail-panel" aria-live="polite" aria-hidden="true" inert={true}>
            <div className="detail-head">
              <div className="detail-title-area">
                <p className="panel-kicker" id="detailSection" data-i18n="detail.kicker">模块详情</p>
                <h2 id="detailTitle" tabIndex={-1} data-i18n="detail.emptyTitle">点击图中的模块</h2>
              </div>
              <button className="detail-close" type="button">×</button>
            </div>
            <div id="detailBody" className="detail-body" />
          </aside>
        </section>
      </main>

      <div id="referenceModal" className="reference-modal" aria-hidden="true" inert={true} role="dialog" aria-labelledby="referenceTitle">
        <div className="reference-modal-card">
          <div className="reference-modal-head">
            <div><h2 id="referenceTitle" data-i18n="reference.title">知识库 · YAML 计算方式与术语</h2><p data-i18n="reference.description">通用公式、缩放规则表、参数词汇表与 Shape 约定。</p></div>
            <button className="reference-close" type="button">×</button>
          </div>
          <div id="referenceBody" className="reference-body" />
        </div>
      </div>

      <div id="compareModal" className="reference-modal" aria-hidden="true" inert={true} role="dialog" aria-labelledby="compareTitle">
        <div className="reference-modal-card">
          <div className="reference-modal-head">
            <div><h2 id="compareTitle" data-i18n="compare.title">版本对比</h2><p data-i18n="compare.description">YOLO 多版本架构演进。</p></div>
            <button className="reference-close" type="button">×</button>
          </div>
          <div id="compareBody" className="reference-body" />
        </div>
      </div>

      <footer className="sources">
        <span data-i18n="footer.sources">结构来源（Ultralytics 源码）：</span>
        <a href="https://github.com/ultralytics/ultralytics/blob/main/ultralytics/cfg/models/v5/yolov5.yaml" target="_blank" rel="noreferrer">yolov5.yaml</a>
        <a href="https://github.com/ultralytics/ultralytics/blob/main/ultralytics/cfg/models/v8/yolov8.yaml" target="_blank" rel="noreferrer">yolov8.yaml</a>
        <a href="https://github.com/ultralytics/ultralytics/blob/main/ultralytics/cfg/models/11/yolo11.yaml" target="_blank" rel="noreferrer">yolo11.yaml</a>
        <a href="https://github.com/ultralytics/ultralytics/blob/main/ultralytics/cfg/models/26/yolo26.yaml" target="_blank" rel="noreferrer">yolo26.yaml</a>
        <a href="https://github.com/ultralytics/ultralytics/blob/main/ultralytics/nn/modules/block.py" target="_blank" rel="noreferrer">block.py</a>
        <a href="https://github.com/ultralytics/ultralytics/blob/main/ultralytics/nn/modules/head.py" target="_blank" rel="noreferrer">head.py</a>
      </footer>

      <Script id="yolo-versions" src={assetBase + "/yolo11-arch/versions.js?v=20261210-ui3"} strategy="afterInteractive" />
      <Script id="yolo-app" src={assetBase + "/yolo11-arch/app.js?v=20261210-ui3"} strategy="afterInteractive"
        onReady={() => window.YoloArchitectureApp?.mount()} />
    </div>
  );
}
