import Button from "@/components/Button";
import Disclosure from "@/components/Disclosure";
import Photo from "@/components/Photo";
import Rail from "@/components/Rail";
import ViewHeader from "@/components/ViewHeader";
import CustomPackageCta from "./CustomPackageCta";
import { packages } from "@/data/packages";
import { formatPrice } from "@/lib/format";
import styles from "./PackagesView.module.css";

export default function PackagesView() {
  return (
    <div>
      <ViewHeader
        id="pkg-title"
        eyebrow="Travel packages"
        title="Clear plans. Transparent pricing."
        intro="Swipe to compare. Each shows what is included and what is not, with third-party costs separate."
      />
      <Rail md={2} lg={3} cardWidth="86%" label="Travel packages">
        {packages.map((p) => (
          <li key={p.slug} className={`${styles.card} zoom-parent`}>
            <Photo src={p.image || undefined} alt={p.imageAlt} ratio="16 / 9" sizes="(min-width: 1100px) 33vw, (min-width: 720px) 50vw, 86vw" />
            <div className={styles.body}>
              <div>
                <h3>{p.name}</h3>
                <p className={styles.duration}>{p.duration}</p>
              </div>
              <p className={styles.summary}>{p.summary}</p>

              <Disclosure summary="Activities, included and not included" openOnWide>
                <div>
                  <h4 className={styles.label}>Activities</h4>
                  <ul className={styles.list}>
                    {p.activities.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={styles.label}>Included</h4>
                  <ul className={`${styles.list} ${styles.yes}`}>
                    {p.included.map((a, i) => (
                      <li key={`${a}-${i}`}>{a}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className={styles.label}>Not included</h4>
                  <ul className={`${styles.list} ${styles.no}`}>
                    {p.notIncluded.map((a, i) => (
                      <li key={`${a}-${i}`}>{a}</li>
                    ))}
                  </ul>
                </div>
                {p.customisable && <p className={styles.custom}>Customizable: tell us your interests, pace and budget.</p>}
              </Disclosure>

              <div className={styles.foot}>
                <div>
                  <p className={styles.from}>Starting from</p>
                  <p className={styles.price}>
                    {formatPrice(p.startingPrice.amount, p.startingPrice.currency)}
                    {p.startingPrice.amount !== null && <span> {p.startingPrice.per}</span>}
                  </p>
                  {p.startingPrice.isPlaceholder && <p className={styles.note}>Placeholder: final pricing to be confirmed.</p>}
                </div>
                <Button href="#contact" block>
                  Enquire to Book
                </Button>
              </div>
            </div>
          </li>
        ))}
      </Rail>
      <CustomPackageCta />
    </div>
  );
}
