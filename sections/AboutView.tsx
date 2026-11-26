import Photo from "@/components/Photo";
import ViewHeader from "@/components/ViewHeader";
import { principles } from "@/data/principles";
import { site } from "@/data/site";
import styles from "./AboutView.module.css";

export default function AboutView() {
  const { story } = site;
  return (
    <div className={styles.about}>
      <section className={styles.story} aria-labelledby="story-title">
        <div className={styles.founder}>
          <Photo src={story.founder.image || undefined} alt={story.founder.imageAlt} ratio="fill" sizes="(min-width: 900px) 40vw, 100vw" />
          <p className={styles.caption}>
            {story.founder.name} · {story.founder.role}
          </p>
        </div>
        <div className={styles.copy}>
          <ViewHeader id="story-title" eyebrow="Our story" title={story.heading} />
          {story.paragraphs.map((p) => (
            <p key={p} className={styles.para}>
              {p}
            </p>
          ))}
          <ul className={styles.values}>
            {story.values.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="why-title">
        <h2 id="why-title" className={styles.h2}>
          Why travel with us
        </h2>
        <ol className={styles.why}>
          {principles.map((p, i) => (
            <li key={p.title} className={`${styles.principle} zoom-parent`}>
              <div className={styles.thumb}>
                <Photo src={p.image || undefined} alt={p.imageAlt} ratio="fill" sizes="(min-width: 1024px) 25vw, 120px" />
              </div>
              <div>
                <p className={styles.num}>{String(i + 1).padStart(2, "0")}</p>
                <h3>{p.title}</h3>
                <p className={styles.body}>{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
