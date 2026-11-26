"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./Disclosure.module.css";

/** Tap-to-expand row. Keeps screens short on phones; optionally open by default on wide screens. */
export default function Disclosure({
  summary,
  children,
  defaultOpen = false,
  openOnWide = false,
  tone = "plain",
}: {
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  openOnWide?: boolean;
  tone?: "plain" | "card";
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (openOnWide && ref.current && window.matchMedia("(min-width: 1100px)").matches) {
      ref.current.open = true;
    }
  }, [openOnWide]);

  return (
    <details ref={ref} className={`${styles.details} ${tone === "card" ? styles.card : ""}`} open={defaultOpen}>
      <summary className={styles.summary}>
        <span>{summary}</span>
        <span className={styles.chev} aria-hidden="true" />
      </summary>
      <div className={styles.body}>{children}</div>
    </details>
  );
}
