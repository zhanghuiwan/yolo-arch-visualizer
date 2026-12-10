"use client";

import Link from "next/link";
import ModelNav from "../components/ModelNav";
import { MODEL_CATALOG } from "../lib/models/registry";
import styles from "./home.module.css";

export default function Home() {
  return (
    <main className={styles.page}>
      <ModelNav active="home" />
      <section className={styles.hero}>
        <p className={styles.eyebrow}>INTERACTIVE MODEL EXPLORER</p>
        <h1>Vision Architecture Visualizer</h1>
        <p className={styles.lead}>
          以统一、可交互的方式理解计算机视觉网络：从整体数据流，到模块内部结构，再到 Tensor Shape、训练机制与预测输出。
        </p>
        <div className={styles.heroMeta}>
          <span>统一画布交互</span><span>模块级结构</span><span>Tensor Shape 追踪</span><span>训练与推理分视图</span>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <div><p className={styles.eyebrow}>MODEL FAMILIES</p><h2>模型系列</h2></div>
          <p>所有模型共享相同的页面布局、画布交互和模块详情组件，模型差异由各自的架构数据表达。</p>
        </div>
        <div className={styles.grid}>
          {MODEL_CATALOG.map((family, index) => (
            <article className={styles.card} key={family.id}>
              <div className={styles.cardTop}>
                <span className={styles.cardIcon}>{family.shortLabel}</span>
                <span className={styles.available}>{family.status === "available" ? "已收录" : "计划中"}</span>
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardIndex}>0{index + 1} / MODEL FAMILY</p>
                <h3>{family.name}</h3>
                <p className={styles.cardDescription}>{family.description}</p>
                <div className={styles.modelTags}>
                  {family.models.map((model) => <span key={model}>{model}</span>)}
                </div>
              </div>
              <Link className={styles.openLink} href={family.href}>
                打开架构图 <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.principles}>
        <div className={styles.principlesHead}>
          <p className={styles.eyebrow}>ONE VISUAL LANGUAGE</p>
          <h2>一套展示系统，表达不同网络</h2>
        </div>
        <div className={styles.principleGrid}>
          <div><strong>统一画布</strong><span>滚轮缩放、拖动平移、适屏、重置和节点点击。</span></div>
          <div><strong>可复用模块</strong><span>节点、连线、图例、工具栏和详情面板使用统一组件。</span></div>
          <div><strong>模型独立数据</strong><span>结构、Tensor Shape、布局和主题配置相互分离。</span></div>
          <div><strong>完整训练路径</strong><span>将推理前向与 Query、匹配、Loss 等训练机制分开展示。</span></div>
        </div>
      </section>
      <footer className={styles.footer}>Vision Architecture Visualizer · Computer Vision Model Explorer</footer>
    </main>
  );
}
