"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { site } from "@/data/site";
import { enquiryMessage, type Estimate, type Itinerary, type Selection } from "@/lib/builder";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./EnquiryForm.module.css";

export default function EnquiryForm({ sel, est, plan }: { sel: Selection; est: Estimate; plan: Itinerary }) {
  const [sent, setSent] = useState("");
  const [copied, setCopied] = useState(false);

  const read = (form: HTMLFormElement) => {
    const f = new FormData(form);
    const g = (k: string) => String(f.get(k) ?? "").trim();
    return enquiryMessage(sel, est, plan, { name: g("name"), email: g("email"), whatsapp: g("whatsapp"), note: g("note") });
  };

  const send = (channel: "whatsapp" | "email", form: HTMLFormElement) => {
    if (!form.reportValidity()) return;
    const message = read(form);
    setSent(message);
    if (channel === "whatsapp") window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
    else window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent("Custom Agra package enquiry")}&body=${encodeURIComponent(message)}`;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send("whatsapp", e.currentTarget);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(sent);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className={styles.wrap}>
      <form className={styles.form} onSubmit={onSubmit}>
        <div className={styles.field}>
          <label htmlFor="cp-name">Full name</label>
          <input id="cp-name" name="name" autoComplete="name" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="cp-email">Email</label>
          <input id="cp-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="cp-wa">WhatsApp number</label>
          <input id="cp-wa" name="whatsapp" type="tel" autoComplete="tel" placeholder="+country code" required />
        </div>
        <div className={styles.field}>
          <label htmlFor="cp-note">Anything else we should know? (optional)</label>
          <textarea id="cp-note" name="note" rows={3} />
        </div>
        <Button type="submit" block>
          <span className={styles.in}><Icon name="whatsapp" size={20} /> Send booking enquiry</span>
        </Button>
        <button type="button" className={styles.email} onClick={(e) => e.currentTarget.form && send("email", e.currentTarget.form)}>
          Send by email instead
        </button>
      </form>

      <div className={styles.side}>
        <div className={styles.next}>
          <h3>What happens next</h3>
          <ol>
            <li><span>1</span><p>Your full plan opens in WhatsApp (or your email app) for you to send.</p></li>
            <li><span>2</span><p>We check availability and reply with questions or suggestions.</p></li>
            <li><span>3</span><p>You receive a confirmed quote. No payment is taken now.</p></li>
          </ol>
        </div>
        {sent && (
          <div className={styles.sent} role="status">
            <p><strong>Your enquiry is ready.</strong> If WhatsApp did not open, copy it and send it to us.</p>
            <pre>{sent}</pre>
            <button type="button" className={styles.copy} onClick={copy}>{copied ? "Copied" : "Copy enquiry text"}</button>
          </div>
        )}
      </div>
    </div>
  );
}
