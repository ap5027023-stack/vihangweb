import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "ghost" | "light" | "outline" | "soft";

interface Props {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  type?: "button" | "submit";
  external?: boolean;
  block?: boolean;
  onClick?: () => void;
  disabled?: boolean;
  arrow?: boolean;
}

export default function Button({
  href,
  children,
  variant = "primary",
  type = "button",
  external,
  block,
  onClick,
  disabled,
  arrow = true,
}: Props) {
  const className = `${styles.button} ${styles[variant]} ${block ? styles.block : ""}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      )}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a className={className} href={href} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    // In-app tabs (#x), phone and mail links use plain anchors; real routes use next/link.
    if (href.startsWith("/")) {
      return (
        <Link className={className} href={href}>
          {content}
        </Link>
      );
    }
    return (
      <a className={className} href={href}>
        {content}
      </a>
    );
  }

  return (
    <button className={className} type={type} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
