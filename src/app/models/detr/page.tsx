import ModelNav from "../../../components/ModelNav";
import ModelPageHeader from "../../../components/ModelPageHeader";
import ModelMetricStrip from "../../../components/ModelMetricStrip";
import ModelSectionHeading from "../../../components/ModelSectionHeading";
import ArchitectureCanvas from "../../../components/ArchitectureCanvas";
import { DETR_GRAPH } from "../../../lib/architecture/models/detr";

export default function DETRPage() {
  return (
    <main className="model-page">
      <ModelNav active="detr" />
      <ModelPageHeader
        kicker="TRANSFORMER OBJECT DETECTION"
        title="DETR"
        subtitle="End-to-End Object Detection with Transformers"
        description="原始 DETR（ResNet-50 Backbone）完整架构。点击节点查看模块内部结构、输入输出 Tensor、关键参数与官方源码。"
      >
        <span>ResNet-50</span><span>Encoder × 6</span><span>Decoder × 6</span><span>100 Queries</span>
      </ModelPageHeader>
      <div className="app-shell">
        <ModelMetricStrip items={[
          { label: "Backbone", value: "ResNet-50" },
          { label: "Hidden Dimension", value: "256" },
          { label: "Attention Heads", value: "8" },
          { label: "FFN Dimension", value: "2048" },
          { label: "Object Queries", value: "100" },
        ]} />
        <section className="model-architecture-section">
          <ModelSectionHeading kicker="INTERACTIVE ARCHITECTURE" title="网络结构与数据流" meta="Original DETR · R50" />
          <ArchitectureCanvas graph={DETR_GRAPH} />
        </section>
        <section className="model-notes">
          <h2>阅读说明</h2>
          <div className="model-note-grid">
            <article><strong>单尺度 Backbone</strong><p>原始 DETR 使用 ResNet 最后一阶段 C5 特征，不构建 YOLO 式 FPN/PAN Neck。</p></article>
            <article><strong>Hungarian Matching</strong><p>通过一对一匹配建立预测集合与真实目标的对应关系，并计算分类、L1 和 GIoU 损失。</p></article>
            <article><strong>Object Query</strong><p>可学习 Query Embedding 是 Query 的位置编码；Decoder 初始 target 内容为零，两者不是同一个张量。</p></article>
          </div>
        </section>
        <footer className="model-page-footer">
          参考资料：
          <a href="https://arxiv.org/abs/2005.12872" target="_blank" rel="noreferrer">DETR 原论文</a>
          <a href="https://github.com/facebookresearch/detr" target="_blank" rel="noreferrer">官方 PyTorch 实现</a>
          <a href="https://huggingface.co/docs/transformers/model_doc/detr" target="_blank" rel="noreferrer">Hugging Face 文档</a>
        </footer>
      </div>
    </main>
  );
}
