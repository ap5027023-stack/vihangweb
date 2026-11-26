"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import Button from "@/components/Button";
import styles from "./CustomPackageCta.module.css";

// Loaded only when a visitor opens it, so the rest of the page stays fast.
const PackageBuilder = dynamic(() => import("./builder/PackageBuilder"), { ssr: false });

/** "Create Your Own Package" call-out. Lives only at the end of the Packages page. */
export default function CustomPackageCta() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const trigger = useRef<HTMLDivElement>(null);

  const openBuilder = () => {
    setLoaded(true);
    setOpen(true);
  };
  const close = useCallback(() => {
    setOpen(false);
    trigger.current?.querySelector("button")?.focus();
  }, []);

  return (
    <>
      <section className={styles.cta} aria-labelledby="custom-title">
        <div className={styles.copy}>
          <p className={styles.eyebrow}>Something different in mind?</p>
          <h3 id="custom-title">Don&apos;t see your Agra? Design it yourself.</h3>
          <p>Choose your places, pace, stay and food. Watch a live estimate, see your itinerary and map, then send it to us as a booking enquiry.</p>
        </div>
        <div ref={trigger} className={styles.action}>
          <Button onClick={openBuilder} block>
            Create Your Own Package
          </Button>
        </div>
      </section>
      {loaded && <PackageBuilder open={open} onClose={close} />}
    </>
  );
}
