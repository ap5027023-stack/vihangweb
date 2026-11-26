"use client";

import { useMemo, useState } from "react";
import Disclosure from "@/components/Disclosure";
import Icon from "@/components/Icon";
import Photo from "@/components/Photo";
import Rail from "@/components/Rail";
import ViewHeader from "@/components/ViewHeader";
import { categories, destinations } from "@/data/destinations";
import type { Category } from "@/lib/types";
import styles from "./ExploreView.module.css";

export default function ExploreView() {
  const [active, setActive] = useState<Category | "all">("all");
  const visible = useMemo(
    () => (active === "all" ? destinations : destinations.filter((d) => d.category === active)),
    [active],
  );

  return (
    <div>
      <ViewHeader
        id="explore-title"
        eyebrow="Explore Agra"
        title="Places worth your time."
        intro="Swipe through places. Visitor details are confirmed with each plan."
      />

      <div className={styles.chips} role="group" aria-label="Filter places by category">
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`${styles.chip} ${active === c.id ? styles.on : ""}`}
            aria-pressed={active === c.id}
            onClick={() => setActive(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div key={active} className={styles.list}>
        <Rail md={2} lg={3} cardWidth="80%" label="Places in Agra">
          {visible.map((d) => (
            <li key={d.slug} className={`${styles.card} zoom-parent`}>
              <Photo src={d.image || undefined} alt={d.imageAlt} ratio="4 / 3" sizes="(min-width: 1100px) 33vw, (min-width: 720px) 50vw, 80vw" />
              <div className={styles.body}>
                <p className={styles.loc}>
                  <Icon name="pin" size={14} /> {d.location}
                </p>
                <h3>{d.name}</h3>
                <p className={styles.desc}>{d.description}</p>
                <Disclosure summary="Explore Place">
                  <ul className={styles.info}>
                    {d.visitorInfo.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                  <a className={styles.plan} href="#contact">
                    Plan a visit here →
                  </a>
                </Disclosure>
              </div>
            </li>
          ))}
        </Rail>
      </div>
    </div>
  );
}
