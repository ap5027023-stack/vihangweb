"use client";

import { useEffect, useState, type ReactNode } from "react";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { bottomTabs, desktopTabs, hashAlias, legalLinks, viewMeta, type ViewId } from "@/data/nav";
import { site } from "@/data/site";
import { whatsappLink } from "@/lib/whatsapp";
import AboutView from "./AboutView";
import ContactView from "./ContactView";
import ExperiencesView from "./ExperiencesView";
import ExploreView from "./ExploreView";
import Footer from "./Footer";
import HomeView from "./HomeView";
import PackagesView from "./PackagesView";
import TrustView from "./TrustView";
import styles from "./AppShell.module.css";

const views: Record<ViewId, ReactNode> = {
  home: <HomeView />,
  explore: <ExploreView />,
  experiences: <ExperiencesView />,
  packages: <PackagesView />,
  about: <AboutView />,
  trust: <TrustView />,
  contact: <ContactView />,
};

const viewFromHash = (): ViewId =>
  hashAlias[decodeURIComponent(window.location.hash.replace("#", ""))] ?? "home";

/**
 * One short "screen" at a time instead of one very long page.
 * Every screen is always in the HTML (good for search engines); inactive ones are just hidden.
 * Tabs are plain #links, so the browser back button and shared links work.
 */
export default function AppShell() {
  const [view, setView] = useState<ViewId>("home");
  const [moreOpen, setMoreOpen] = useState(false);

  useEffect(() => {
    setView(viewFromHash());
    const onHash = () => {
      setView(viewFromHash());
      setMoreOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.body.style.overflow = moreOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const tap = (id: ViewId) => () => {
    setMoreOpen(false);
    if (id === view) window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <header className={styles.top}>
        <div className={styles.topInner}>
          <a href="#home" className={styles.logo} onClick={tap("home")}>
            <span className={styles.mark} aria-hidden="true" />
            <span>{site.name}</span>
          </a>

          <nav className={styles.deskNav} aria-label="Main">
            {desktopTabs.map((id) => (
              <a key={id} href={`#${id}`} aria-current={view === id ? "page" : undefined} onClick={tap(id)}>
                {viewMeta[id].label}
              </a>
            ))}
          </nav>

          <span className={styles.spacer} />

          <a
            className={styles.iconBtn}
            href={whatsappLink(`Hello ${site.name}, I would like to know more about Agra experiences.`)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <Icon name="whatsapp" size={22} />
          </a>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.menuBtn}`}
            aria-label="Open menu"
            aria-expanded={moreOpen}
            aria-controls="more-sheet"
            onClick={() => setMoreOpen(true)}
          >
            <Icon name="menu" size={22} />
          </button>
          <span className={styles.planBtn}>
            <Button href="#contact" arrow={false}>
              Plan Your Trip
            </Button>
          </span>
        </div>
      </header>

      <main id="main" className={styles.main}>
        {(Object.keys(views) as ViewId[]).map((id) => (
          <section key={id} id={`view-${id}`} className={styles.view} hidden={view !== id} aria-label={viewMeta[id].label}>
            {views[id]}
          </section>
        ))}
      </main>

      <Footer />

      <nav className={styles.bottom} aria-label="Quick navigation">
        <ul className={styles.bottomList}>
          {bottomTabs.map((t) => (
            <li key={t.id} className={t.center ? styles.center : undefined}>
              <a
                href={`#${t.id}`}
                className={styles.tab}
                aria-current={view === t.id ? "page" : undefined}
                onClick={tap(t.id)}
              >
                <span className={styles.tabIcon}>
                  <Icon name={t.icon} size={t.center ? 26 : 23} />
                </span>
                <span>{t.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`${styles.backdrop} ${moreOpen ? styles.backdropOpen : ""}`} onClick={() => setMoreOpen(false)} />
      <aside
        id="more-sheet"
        className={`${styles.sheet} ${moreOpen ? styles.sheetOpen : ""}`}
        aria-hidden={!moreOpen}
        aria-label="More"
      >
        <div className={styles.grabber} aria-hidden="true" />
        <div className={styles.sheetHead}>
          <h2>More</h2>
          <button type="button" className={styles.iconBtn} aria-label="Close menu" onClick={() => setMoreOpen(false)}>
            <Icon name="close" size={22} />
          </button>
        </div>
        <ul className={styles.sheetList}>
          {(["about", "trust", "contact"] as ViewId[]).map((id) => (
            <li key={id}>
              <a href={`#${id}`} onClick={tap(id)} tabIndex={moreOpen ? 0 : -1}>
                <Icon name={viewMeta[id].icon} size={22} />
                <span>{id === "about" ? "Our Story" : id === "trust" ? "Trust and Policies" : "Contact"}</span>
              </a>
            </li>
          ))}
          {legalLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} tabIndex={moreOpen ? 0 : -1}>
                <Icon name="file" size={22} />
                <span>{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <p className={styles.sheetContact}>
          {site.contact.phone} · {site.contact.email}
        </p>
      </aside>
    </>
  );
}
