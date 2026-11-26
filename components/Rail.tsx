import type { CSSProperties, ReactNode } from "react";
import styles from "./Rail.module.css";

/**
 * Phone: one swipeable row (thumb-friendly, no long vertical scroll).
 * Tablet and desktop: the same items become a grid.
 */
export default function Rail({
  children,
  md = 2,
  lg = 3,
  cardWidth = "78%",
  rowHeight,
  label,
}: {
  children: ReactNode;
  md?: number;
  lg?: number;
  cardWidth?: string;
  rowHeight?: string;
  label?: string;
}) {
  const style = {
    "--md": md,
    "--lg": lg,
    "--card-w": cardWidth,
    ...(rowHeight ? { "--row": rowHeight } : {}),
  } as CSSProperties;
  return (
    <ul className={styles.rail} style={style} aria-label={label}>
      {children}
    </ul>
  );
}
