import Image from "next/image";
import styles from "./Photo.module.css";

interface Props {
  src?: string;
  alt: string;
  /** CSS aspect ratio such as "4 / 3", or "fill" to fill the parent's height. */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Dark gradient so text on top of the photo stays readable. */
  scrim?: boolean;
}

/** Optimized photograph, or a clearly marked placeholder until a real file is supplied. */
export default function Photo({
  src,
  alt,
  ratio = "4 / 3",
  sizes = "(min-width: 900px) 50vw, 100vw",
  priority,
  className = "",
  scrim,
}: Props) {
  const style = ratio === "fill" ? { height: "100%" } : { aspectRatio: ratio };
  return (
    <div className={`${styles.frame} ${scrim ? styles.dark : ""} ${className}`} style={style}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={styles.img} />
      ) : (
        <div className={styles.placeholder} role="img" aria-label={`Photo placeholder: ${alt}`}>
          <span className={styles.caption}>Photo to be added</span>
        </div>
      )}
      {scrim && <div className={styles.scrim} aria-hidden="true" />}
    </div>
  );
}
