import type { Itinerary } from "@/lib/builder";
import styles from "./ItineraryView.module.css";

export default function ItineraryView({ plan }: { plan: Itinerary }) {
  return (
    <div className={styles.wrap}>
      {plan.warnings.map((w) => (
        <p key={w} className={styles.warn} role="note">{w}</p>
      ))}
      <ol className={styles.days}>
        {plan.days.map((day) => (
          <li key={day.n} className={styles.day}>
            <div className={styles.dayHead}>
              <span className={styles.n}>Day {day.n}</span>
              {day.dateLabel && <span className={styles.date}>{day.dateLabel}</span>}
            </div>
            {day.items.length ? (
              <ul className={styles.items}>
                {day.items.map((it) => (
                  <li key={it.id}>
                    <span className={styles.slot}>{it.slot}</span>
                    <span className={styles.title}>
                      {it.title}
                      <small>{it.kind === "experience" ? "Experience" : "Place"}</small>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className={styles.free}>Flexible day. A slower pace, or we suggest options when we plan with you.</p>
            )}
          </li>
        ))}
      </ol>
      <p className={styles.fine}>A first draft. We refine timings and order with you after your enquiry.</p>
    </div>
  );
}
