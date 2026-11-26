import Button from "@/components/Button";
import Icon, { type IconName } from "@/components/Icon";
import Photo from "@/components/Photo";
import Rail from "@/components/Rail";
import { destinations } from "@/data/destinations";
import { site } from "@/data/site";
import { steps } from "@/data/steps";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./HomeView.module.css";

const main: { label: string; href: string; icon: IconName }[] = [
  { label: "Explore Agra", href: "#explore", icon: "compass" },
  { label: "Experiences", href: "#experiences", icon: "flag" },
  { label: "Packages", href: "#packages", icon: "bag" },
  { label: "Plan Trip", href: "#contact", icon: "chat" },
];

const more: { label: string; href: string; icon: IconName; external?: boolean }[] = [
  { label: "Our Story", href: "#about", icon: "users" },
  { label: "Trust", href: "#trust", icon: "shield" },
  { label: "Policies", href: "/policies/cancellation", icon: "file" },
  {
    label: "WhatsApp",
    href: whatsappLink(`Hello ${site.name}, I would like to know more about Agra experiences.`),
    icon: "whatsapp",
    external: true,
  },
];

function Tile({ t, small }: { t: { label: string; href: string; icon: IconName; external?: boolean }; small?: boolean }) {
  const external = t.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <li>
      <a href={t.href} className={small ? styles.small : styles.big} {...external}>
        <span className={styles.ico}>
          <Icon name={t.icon} size={small ? 24 : 28} />
        </span>
        <span>{t.label}</span>
      </a>
    </li>
  );
}

export default function HomeView() {
  const { hero } = site;
  return (
    <div className={styles.home}>
      {site.isPlaceholderContent && (
        <p className={styles.draft} role="note">
          Draft: details, prices and some photos are placeholders.
        </p>
      )}

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.bg}>
          <Photo
            src={hero.image || undefined}
            alt={hero.imageAlt}
            ratio="fill"
            sizes="(min-width: 1024px) 60vw, 100vw"
            priority
            scrim
          />
        </div>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Agra, India</p>
          <h1 id="hero-title">{hero.heading}</h1>
          <p className={styles.text}>{hero.text}</p>
          <div className={styles.actions}>
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="light">
              {hero.secondaryCta.label}
            </Button>
          </div>
          <p className={styles.trust}>{hero.trustLine}</p>
        </div>
      </section>

      <div className={styles.side}>
        <nav aria-label="Quick access">
          <ul className={styles.mainTiles}>
            {main.map((t) => (
              <Tile key={t.label} t={t} />
            ))}
          </ul>
          <ul className={styles.moreTiles}>
            {more.map((t) => (
              <Tile key={t.label} t={t} small />
            ))}
          </ul>
        </nav>
      </div>

      <section className={styles.popular} aria-labelledby="popular-title">
        <div className={styles.rowHead}>
          <h2 id="popular-title">Popular in Agra</h2>
          <a href="#explore">See all</a>
        </div>
        <Rail md={4} lg={4} cardWidth="58%" label="Popular places">
          {destinations.slice(0, 4).map((d) => (
            <li key={d.slug}>
              <a href="#explore" className={`${styles.place} zoom-parent`}>
                <Photo src={d.image || undefined} alt={d.imageAlt} ratio="4 / 3" sizes="(min-width: 1024px) 25vw, 60vw" />
                <span className={styles.placeName}>{d.name}</span>
              </a>
            </li>
          ))}
        </Rail>
      </section>

      <section className={styles.how} aria-labelledby="how-title">
        <h2 id="how-title">How it works</h2>
        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className={styles.num} aria-hidden="true">
                {i + 1}
              </span>
              <p>{s.title}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
