import { legalLinks } from "@/data/nav";
import { site } from "@/data/site";
import styles from "./Footer.module.css";

/** Desktop footer. On phones and tablets the same links live in the More sheet. */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.name}>{site.name}</p>
          <p>{site.tagline}</p>
          <ul className={styles.row}>
            {site.social.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ul className={styles.contact}>
          <li>{site.contact.phone}</li>
          <li>{site.contact.email}</li>
          <li>{site.contact.address}</li>
        </ul>
        <div>
          <ul className={styles.col}>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className={styles.copy}>
        © {new Date().getFullYear()} {site.business.legalName}
      </p>
    </footer>
  );
}
