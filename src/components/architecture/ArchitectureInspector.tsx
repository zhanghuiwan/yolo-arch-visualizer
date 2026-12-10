"use client";

import type { ArchitectureNode } from "../../lib/architecture/types";
import styles from "./ArchitectureInspector.module.css";

const labels: Record<string, string> = {
  input: "INPUT", preprocess: "PREPROCESS", backbone: "BACKBONE", projection: "PROJECTION",
  operator: "OPERATOR", position: "POSITION", transformer: "TRANSFORMER",
  embedding: "QUERY / EMBEDDING", head: "PREDICTION HEAD", output: "OUTPUT",
  training: "TRAINING", loss: "LOSS",
};

function TensorRows({ title, items }: { title: string; items: Array<{ name: string; shape: Array<string | number> }> }) {
  return (
    <section className="detail-section">
      <h3>{title}</h3>
      <div className={styles.rows}>
        {items.map((item) => (
          <div className={styles.row} key={item.name}>
            <span>{item.name}</span><code>{item.shape.map(String).join(" × ")}</code>
          </div>
        ))}
      </div>
    </section>
  );
}

function ParameterRows({ items }: { items: Array<{ name: string; value: string }> }) {
  return (
    <section className="detail-section">
      <h3>关键参数</h3>
      <div className={styles.rows}>
        {items.map((item) => <div className={styles.row} key={item.name}><span>{item.name}</span><code>{item.value}</code></div>)}
      </div>
    </section>
  );
}

export default function ArchitectureInspector({
  node, open, onClose,
}: { node: ArchitectureNode | undefined; open: boolean; onClose: () => void }) {
  return (
    <aside className={`detail-panel ${styles.inspector}${open ? " is-open" : ""}`} aria-live="polite" aria-hidden={!open} inert={!open}>
      {node ? (
        <>
          <div className="detail-head">
            <div className="detail-title-area">
              <p className="panel-kicker">{labels[node.kind] || node.kind.toUpperCase()}</p>
              <h2>{node.title}</h2>
              {node.subtitle ? <p className={styles.subtitle}>{node.subtitle}</p> : null}
            </div>
            <button className="detail-close" type="button" aria-label="关闭模块详情" onClick={onClose}>×</button>
          </div>
          <div className={`detail-body ${styles.body}`}>
            <p className="detail-summary">{node.summary}</p>
            {node.repeat ? <p className={styles.repeat}>重复结构：{node.repeat}</p> : null}
            {node.inputs?.length ? <TensorRows title="输入 Tensor" items={node.inputs} /> : null}
            {node.outputs?.length ? <TensorRows title="输出 Tensor" items={node.outputs} /> : null}
            {node.parameters?.length ? <ParameterRows items={node.parameters} /> : null}
            <section className="detail-section">
              <h3>结构说明</h3>
              <ul className={styles.details}>{node.details.map((detail, index) => <li key={index}>{detail}</li>)}</ul>
            </section>
            {node.sourceUrl ? <a className={styles.source} href={node.sourceUrl} target="_blank" rel="noreferrer">查看官方源码 ↗</a> : null}
          </div>
        </>
      ) : null}
    </aside>
  );
}
