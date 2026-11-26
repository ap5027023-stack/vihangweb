import { site } from "@/data/site";

/** Digits only, as wa.me requires. */
export function waNumber(): string {
  return site.contact.whatsapp.replace(/\D/g, "");
}

export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${waNumber()}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
