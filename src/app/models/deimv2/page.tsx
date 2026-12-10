import ModelNav from "../../../components/ModelNav";
import ModelPageHeader from "../../../components/ModelPageHeader";
import ModelMetricStrip from "../../../components/ModelMetricStrip";
import ModelSectionHeading from "../../../components/ModelSectionHeading";
import ArchitectureCanvas from "../../../components/ArchitectureCanvas";
import { DEIMV2_GRAPH } from "../../../lib/architecture/models/deimv2";

export default function DEIMv2Page() {
  return (
    <main className="model-page">
      <ModelNav active="deimv2" />
      <ModelPageHeader
        kicker="DINOv3-POWERED REAL-TIME OBJECT DETECTION"
        title="DEIMv2"
        subtitle="Real-Time Object Detection Meets DINOv3"
        description="以官方 DEIMv2-X 配置为例，完整展示 DINOv3、STA、Hybrid Encoder、Top-K Query Selection、DEIM Decoder，以及训练阶段的 DN Query 与匹配损失。"
      >
        <span>DEIMv2-X</span><span>DINOv3 ViT-S/16+</span><span>STA + Hybrid Encoder</span><span>300 Queries</span>
      </ModelPageHeader>
      <div className="app-shell">
        <ModelMetricStrip items={[
          { label: "Input Size", value: "640 × 640" },
          { label: "Backbone", value: "DINOv3 ViT-S/16+" },
          { label: "Feature Channels", value: "256 × 3" },
          { label: "Decoder Layers", value: "6" },
          { label: "Object Queries", value: "300" },
        ]} />
        <section className="model-architecture-section">
          <ModelSectionHeading kicker="INTERACTIVE ARCHITECTURE" title="DEIMv2-X 网络结构与数据流" meta="Official DINOv3 X config · 640²" />
          <ArchitectureCanvas graph={DEIMV2_GRAPH} />
        </section>
        <section className="model-notes">
          <h2>结构阅读要点</h2>
          <div className="model-note-grid">
            <article><strong>双分支 Backbone</strong><p>DINOv3 提供语义特征；STA 从原始图像提取空间细节。两条分支在三个尺度分别融合，输出 F3、F4、F5。</p></article>
            <article><strong>Hybrid Encoder</strong><p>仅 P5 进入一层 Transformer Encoder；随后执行 sum-fusion 的自顶向下 FPN 和自底向上的 PAN，得到 P3/P4/P5。</p></article>
            <article><strong>Query Selection</strong><p>先对 8400 个空间位置计算类别分数，再按每个位置的最大类别分数选 Top-300；不是对 8400×80 个类别分数直接选 300。</p></article>
            <article><strong>训练专用路径</strong><p>DN Query 由 GT 类别和框构造，数量随 batch 中 GT 数变化；推理时不生成 DN Query，也不执行 Hungarian Matching 或 Loss。</p></article>
          </div>
        </section>
        <footer className="model-page-footer">
          官方资料：
          <a href="https://github.com/Intellindust-AI-Lab/DEIMv2" target="_blank" rel="noreferrer">DEIMv2 官方仓库</a>
          <a href="https://github.com/Intellindust-AI-Lab/DEIMv2/blob/main/configs/deimv2/deimv2_dinov3_x_coco.yml" target="_blank" rel="noreferrer">DEIMv2-X 配置</a>
          <a href="https://github.com/Intellindust-AI-Lab/DEIMv2/blob/main/engine/backbone/dinov3_adapter.py" target="_blank" rel="noreferrer">DINOv3 + STA 实现</a>
          <a href="https://github.com/Intellindust-AI-Lab/DEIMv2/blob/main/engine/deim/deim_decoder.py" target="_blank" rel="noreferrer">DEIM Decoder 实现</a>
        </footer>
      </div>
    </main>
  );
}
