import { builderConfig } from "@/data/builder";
import { formatPrice } from "@/lib/format";
import type { Estimate } from "@/lib/builder";
import styles from "./CostSummary.module.css";

const money = (n: number) => formatPrice(n, builderConfig.currency);

export default function CostSummary({ est, budget, travellers }: { est: Estimate; budget: number; travellers: number }) {
  const diff = budget - est.total;
  const pct = Math.min(100, Math.round((est.total / Math.max(budget, 1)) * 100));
  return (
    <div className={styles.box}>
      <div className={styles.head}>
        <h3>Live estimate</h3>
        {builderConfig.ratesArePlaceholder && <span className={styles.badge}>Sample rates</span>}
      </div>

      <ul className={styles.lines}>
        {est.lines.map((l) => (
          <li key={l.key}>
            <span>
              {l.label}
              <small>{l.detail}</small>
            </span>
            <strong>{money(l.amount)}</strong>
          </li>
        ))}
      </ul>

      <div className={styles.total}>
        <span>Estimated total</span>
        <strong>{money(est.total)}</strong>
      </div>
      <p className={styles.per}>About {money(est.perPerson)} per person · {travellers} traveller{travellers > 1 ? "s" : ""}</p>

      <div className={styles.meter} aria-hidden="true">
        <span className={diff < 0 ? styles.over : ""} style={{ width: `${pct}%` }} />
      </div>
      <p className={`${styles.budget} ${diff < 0 ? styles.overText : ""}`}>
        {diff >= 0 ? `Within your ${money(budget)} budget · ${money(diff)} to spare` : `${money(-diff)} over your ${money(budget)} budget`}
      </p>

      <p className={styles.fine}>
        Indicative estimate only{builderConfig.ratesArePlaceholder ? ", based on sample rates that are still to be confirmed" : ""}. Monument tickets and other
        third-party costs are not included. We confirm availability and a final quote before you pay anything.
      </p>
    </div>
  );
}
