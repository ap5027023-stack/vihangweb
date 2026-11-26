"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import ViewHeader from "@/components/ViewHeader";
import Disclosure from "@/components/Disclosure";
import { site } from "@/data/site";
import { emptyPrefs, prefsLines, type TravellerPrefsValue } from "@/lib/prefs";
import { whatsappLink } from "@/lib/whatsapp";
import TravellerPrefs from "./TravellerPrefs";
import styles from "./ContactView.module.css";

const interestOptions = ["Heritage and history", "Local food", "Culture and craft", "Markets", "Photography", "Full-day experience"];

function buildMessage(data: FormData, interests: string[], prefs: TravellerPrefsValue): string {
  const get = (k: string) => String(data.get(k) ?? "").trim();
  const lines = [
    `Hello ${site.name}, I would like to plan a trip to Agra.`,
    "",
    `Name: ${get("name")}`,
    `Email: ${get("email")}`,
    `WhatsApp: ${get("whatsapp")}`,
    `Travel date: ${get("date") || "Not decided"}`,
    `Travellers: ${get("travellers") || "Not specified"}`,
    `Budget: ${get("budget") || "Not specified"}`,
    `Interests: ${interests.length ? interests.join(", ") : "Not specified"}`,
  ];
  if (get("requirements")) lines.push(`Special requirements: ${get("requirements")}`);
  lines.push(...prefsLines(prefs));
  if (get("message")) lines.push("", get("message"));
  return lines.join("\n");
}

export default function ContactView() {
  const [interests, setInterests] = useState<string[]>([]);
  const [prefs, setPrefs] = useState<TravellerPrefsValue>(emptyPrefs);

  const toggle = (v: string) => setInterests((cur) => (cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]));

  const send = (channel: "whatsapp" | "email", form: HTMLFormElement) => {
    if (!form.reportValidity()) return;
    const message = buildMessage(new FormData(form), interests, prefs);
    if (channel === "whatsapp") {
      window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    } else {
      window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Agra trip inquiry")}&body=${encodeURIComponent(message)}`;
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send("whatsapp", e.currentTarget);
  };

  return (
    <div className={styles.layout}>
      <div className={styles.aside}>
        <ViewHeader id="contact-title" eyebrow="Plan your trip" title="Tell us what you would love to experience." intro="No obligation and no payment at this stage." />

        <div className={styles.quick}>
          <Button href={whatsappLink(`Hello ${site.name}, I would like to know more about Agra experiences.`)} external block arrow={false}>
            <span className={styles.btnIn}><Icon name="whatsapp" size={20} /> WhatsApp</span>
          </Button>
          <Button href={`tel:${site.contact.phone.replace(/\s/g, "")}`} variant="outline" block arrow={false}>
            <span className={styles.btnIn}><Icon name="phone" size={20} /> Call</span>
          </Button>
        </div>
        <p className={styles.contactLine}>{site.contact.phone} · {site.contact.email}</p>

        <Disclosure tone="card" summary="What happens after you send" openOnWide>
          <ol className={styles.next}>
            {site.inquiry.afterSubmit.map((s, i) => (
              <li key={s}><span aria-hidden="true">{i + 1}</span><p>{s}</p></li>
            ))}
          </ol>
        </Disclosure>
      </div>

      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.field}>
          <label htmlFor="name">Full name</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div className={styles.two}>
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" required />
          </div>
          <div className={styles.field}>
            <label htmlFor="whatsapp">WhatsApp number</label>
            <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" placeholder="+country code" required />
          </div>
        </div>
        <div className={styles.pair}>
          <div className={styles.field}>
            <label htmlFor="date">Travel date</label>
            <input id="date" name="date" type="date" />
          </div>
          <div className={styles.field}>
            <label htmlFor="travellers">Travellers</label>
            <input id="travellers" name="travellers" type="number" min={1} max={50} inputMode="numeric" />
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor="budget">Budget (optional)</label>
          <input id="budget" name="budget" placeholder="For example: per person, in your currency" />
        </div>

        <fieldset className={styles.fieldset}>
          <legend>Interests</legend>
          <div className={styles.chips}>
            {interestOptions.map((o) => (
              <label key={o} className={styles.chip}>
                <input type="checkbox" checked={interests.includes(o)} onChange={() => toggle(o)} />
                <span>{o}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <TravellerPrefs value={prefs} onChange={setPrefs} idPrefix="contact" />

        <div className={styles.field}>
          <label htmlFor="requirements">Special requirements</label>
          <input id="requirements" name="requirements" placeholder="Dietary, accessibility, mobility, etc." />
        </div>
        <div className={styles.field}>
          <label htmlFor="message">Additional message</label>
          <textarea id="message" name="message" rows={3} />
        </div>

        <div className={styles.bar}>
          <Button type="submit" block>Send via WhatsApp</Button>
          <button
            type="button"
            className={styles.email}
            onClick={(e) => e.currentTarget.form && send("email", e.currentTarget.form)}
          >
            Send by email instead
          </button>
        </div>
        <p className={styles.privacy}>
          Your details are only used to answer your inquiry. See our <a href="/policies/privacy">privacy policy</a>.
        </p>
      </form>
    </div>
  );
}
