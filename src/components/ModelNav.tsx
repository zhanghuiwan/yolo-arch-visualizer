import Link from "next/link";
import styles from "./ModelNav.module.css";

type ActivePage = "home" | "yolo" | "detr" | "deimv2";

const links: Array<{ id: ActivePage; label: string; href: string }> = [
  { id: "home", label: "模型库", href: "/" },
  { id: "yolo", label: "YOLO", href: "/models/yolo/" },
  { id: "detr", label: "DETR", href: "/models/detr/" },
  { id: "deimv2", label: "DEIMv2", href: "/models/deimv2/" },
];

export default function ModelNav({ active }: { active: ActivePage }) {
  return (
    <nav className={styles.nav} aria-label="模型系列导航">
      <Link className={styles.brand} href="/">VAV<span>.</span></Link>
      <div className={styles.links}>
        {links.map((item) => (
          <Link key={item.id} className={active === item.id ? styles.active : styles.link} href={item.href}>
            {item.label}
          </Link>
        ))}
      </div>
      <span className={styles.caption}>VISION MODEL ARCHITECTURES</span>
    </nav>
  );
}
