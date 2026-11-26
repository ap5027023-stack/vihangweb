import { placeInfo } from "@/data/builder";
import { destinations } from "@/data/destinations";
import type { Itinerary } from "@/lib/builder";
import styles from "./AgraMap.module.css";

/**
 * A simple, hand-drawn style map of Agra. It is a SCHEMATIC preview (relative positions only,
 * not to scale) that shows the order of the places the visitor selected.
 */
export default function AgraMap({ plan }: { plan: Itinerary }) {
  const picked = plan.route.map((r, i) => ({ ...r, n: i + 1, info: placeInfo[r.slug] }));
  const onMap = picked.filter((p) => p.info.map);
  const off = picked.filter((p) => p.info.offMap);
  const selected = new Set(picked.map((p) => p.slug));
  const faint = Object.entries(placeInfo).filter(([slug, i]) => i.map && !selected.has(slug));
  const path = onMap.map((p, i) => `${i ? "L" : "M"}${p.info.map!.x} ${p.info.map!.y}`).join(" ");
  const nameOf = (slug: string) => destinations.find((d) => d.slug === slug)?.name ?? slug;

  return (
    <figure className={styles.fig}>
      <svg viewBox="0 0 400 300" role="img" aria-label="Schematic map of Agra with your selected places numbered in visiting order" className={styles.svg}>
        <rect width="400" height="300" fill="#f2ead8" />
        {/* faint streets for texture */}
        <g stroke="#e2d6bb" strokeWidth="1.2" fill="none">
          <path d="M20 270 L180 60" /><path d="M60 280 L220 80" /><path d="M0 190 L260 250" /><path d="M110 20 L150 290" />
        </g>
        {/* Yamuna */}
        <path d="M-10 30 C 80 40, 150 100, 215 150 S 340 240, 410 262" fill="none" stroke="#c9d6cc" strokeWidth="26" strokeLinecap="round" />
        <path d="M-10 30 C 80 40, 150 100, 215 150 S 340 240, 410 262" fill="none" stroke="#b3c6b9" strokeWidth="1.5" strokeDasharray="2 6" />
        <text x="305" y="236" className={styles.river} transform="rotate(22 305 236)">Yamuna</text>

        {/* compass */}
        <g transform="translate(366 36)">
          <circle r="15" fill="#fffdf8" stroke="#b79a5b" />
          <path d="M0 -10 L4 4 L0 1 L-4 4 Z" fill="#c4572f" />
          <text y="-18" textAnchor="middle" className={styles.north}>N</text>
        </g>

        {faint.map(([slug, i]) => (
          <g key={slug}>
            <circle cx={i.map!.x} cy={i.map!.y} r="4" fill="#b79a5b" opacity="0.55" />
            <text x={i.map!.x + 8} y={i.map!.y + 4} className={styles.faint}>{nameOf(slug)}</text>
          </g>
        ))}

        {path && onMap.length > 1 && <path d={path} fill="none" stroke="#c4572f" strokeWidth="2.2" strokeDasharray="6 5" strokeLinecap="round" />}

        {onMap.map((p) => (
          <g key={p.slug}>
            <title>{p.name}</title>
            <circle cx={p.info.map!.x} cy={p.info.map!.y} r="13" fill="#c4572f" stroke="#fffdf8" strokeWidth="3" />
            <text x={p.info.map!.x} y={p.info.map!.y + 4.5} textAnchor="middle" className={styles.num}>{p.n}</text>
            <text x={p.info.map!.x} y={p.info.map!.y + 29} textAnchor="middle" className={styles.label}>{p.name}</text>
          </g>
        ))}

        {off.map((p) => (
          <g key={p.slug}>
            <title>{p.name}</title>
            <path d="M46 256 L20 256 M28 248 L20 256 L28 264" stroke="#1f3a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="62" cy="256" r="13" fill="#1f3a2e" stroke="#fffdf8" strokeWidth="3" />
            <text x="62" y="260.5" textAnchor="middle" className={styles.num}>{p.n}</text>
            <text x="12" y="282" className={styles.label}>{p.name}</text>
            <text x="12" y="293" className={styles.faint}>outside the city, to the west</text>
          </g>
        ))}
      </svg>
      <figcaption className={styles.cap}>
        Schematic preview, not to scale. Numbers follow your itinerary order.
      </figcaption>
      {picked.length === 0 && <p className={styles.empty}>Select places to see them on your map.</p>}
      {picked.length > 0 && (
        <ol className={styles.legend}>
          {picked.map((p) => (
            <li key={p.slug}><span className={styles.dot}>{p.n}</span>{p.name}</li>
          ))}
        </ol>
      )}
    </figure>
  );
}
