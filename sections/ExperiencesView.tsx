import Photo from "@/components/Photo";
import Rail from "@/components/Rail";
import ViewHeader from "@/components/ViewHeader";
import { experiences } from "@/data/experiences";
import styles from "./ExperiencesView.module.css";

export default function ExperiencesView() {
  return (
    <div>
      <ViewHeader id="exp-title" eyebrow="Our experiences" title="Seven ways to see Agra differently." intro="Swipe to browse. Every experience can be shaped around you." />
      <Rail md={2} lg={6} cardWidth="76%" rowHeight="250px" label="Experiences">
        {experiences.map((e) => (
          <li key={e.slug} className={`${styles.tile} ${styles[e.size]} zoom-parent`}>
            <Photo src={e.image || undefined} alt={e.imageAlt} ratio="fill" scrim sizes="(min-width: 1100px) 40vw, (min-width: 720px) 50vw, 76vw" />
            <div className={styles.text}>
              <p className={styles.kicker}>{e.kicker}</p>
              <h3>{e.title}</h3>
              <p className={styles.desc}>{e.description}</p>
            </div>
          </li>
        ))}
      </Rail>
    </div>
  );
}
