import Disclosure from "@/components/Disclosure";
import Icon from "@/components/Icon";
import ViewHeader from "@/components/ViewHeader";
import { legalLinks } from "@/data/nav";
import { site } from "@/data/site";
import { testimonials } from "@/data/testimonials";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./TrustView.module.css";

export default function TrustView() {
  const { contact, business } = site;
  const verified = testimonials.filter((t) => t.permissionConfirmed);
  const checklist = [
    { label: "Business identity and registration", value: business.registration },
    {
      label: "Guide authorization",
      value: business.hasAuthorizedGuideLicence
        ? business.guideLicenceNote
        : "We do not claim to be authorized tour guides. Where a licensed guide is required at a monument, we say so in your plan.",
    },
    { label: "Transport and driver details", value: "[Verified transport information: to be added where applicable]" },
    { label: "Team and partner photographs", value: "[Real photographs: to be added]" },
  ];

  return (
    <div>
      <ViewHeader id="trust-title" eyebrow="Trust and transparency" title="Know exactly who you are travelling with." intro="No hidden costs, no invented badges." />

      <div className={styles.grid}>
        <Disclosure tone="card" summary="Who we are" defaultOpen openOnWide>
          <dl className={styles.dl}>
            <div><dt>Business</dt><dd>{business.legalName}</dd></div>
            <div><dt>Address</dt><dd>{contact.address}</dd></div>
            <div><dt>Phone / WhatsApp</dt><dd>{contact.phone}</dd></div>
            <div><dt>Email</dt><dd>{contact.email}</dd></div>
          </dl>
        </Disclosure>

        <Disclosure tone="card" summary="What is included, and what is not" openOnWide>
          <p>
            Each package lists what we arrange ourselves. Monument tickets, third-party transport, meals and workshop fees are
            third-party services. They are itemized separately and never bundled silently into a price.
          </p>
        </Disclosure>

        <Disclosure tone="card" summary="Policies you can read before you book" openOnWide>
          <ul className={styles.links}>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label} →</a>
              </li>
            ))}
          </ul>
        </Disclosure>

        <Disclosure tone="card" summary="Verification" openOnWide>
          <ul className={styles.checks}>
            {checklist.map((c) => (
              <li key={c.label}>
                <p className={styles.checkLabel}>{c.label}</p>
                <p>{c.value}</p>
              </li>
            ))}
          </ul>
        </Disclosure>
      </div>

      <section className={styles.stories} aria-labelledby="test-title">
        <h2 id="test-title">Guest stories</h2>
        {verified.length > 0 ? (
          <ul className={styles.quotes}>
            {verified.map((t) => (
              <li key={t.name}>
                <blockquote>
                  <p>{t.quote}</p>
                  <footer>{t.name}{t.origin ? `, ${t.origin}` : ""}</footer>
                </blockquote>
              </li>
            ))}
          </ul>
        ) : (
          <div className={styles.empty}>
            <span className={styles.mark} aria-hidden="true">“</span>
            <div>
              <h3>Real stories will appear here.</h3>
              <p>We only publish feedback from real guests, with their permission.</p>
              <a className={styles.wa} href={whatsappLink(`Hello ${site.name}, I have a question before booking.`)} target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" size={18} /> Ask us anything on WhatsApp
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
