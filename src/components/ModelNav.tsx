import Link from "next/link";
import styles from "./ModelNav.module.css";
type ActivePage = "home" | "yolo" | "detr";
export default function ModelNav({active}:{active:ActivePage}) {
 return <nav className={styles.nav} aria-label="模型系列导航"><Link className={styles.brand} href="/">VAV<span>.</span></Link><div className={styles.links}><Link className={active==="home"?styles.active:styles.link} href="/">模型库</Link><Link className={active==="yolo"?styles.active:styles.link} href="/models/yolo/">YOLO</Link><Link className={active==="detr"?styles.active:styles.link} href="/models/detr/">DETR</Link></div><span className={styles.caption}>VISION MODEL ARCHITECTURES</span></nav>;
}
