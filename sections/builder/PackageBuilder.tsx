"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Button from "@/components/Button";
import Icon from "@/components/Icon";
import { buildItinerary, emptySelection, estimate, type Selection } from "@/lib/builder";
import { builderConfig } from "@/data/builder";
import { formatPrice } from "@/lib/format";
import AgraMap from "./AgraMap";
import CostSummary from "./CostSummary";
import EnquiryForm from "./EnquiryForm";
import ItineraryView from "./ItineraryView";
import { StepActivities, StepBudget, StepMove, StepPlaces, StepStay, StepWhen } from "./Steps";
import styles from "./PackageBuilder.module.css";

const STEPS = [
  { id: "places", title: "Choose your places", short: "Places" },
  { id: "when", title: "Who is travelling, and when", short: "Who and when" },
  { id: "acts", title: "Activities and experiences", short: "Experiences" },
  { id: "stay", title: "Hotel and food", short: "Stay and food" },
  { id: "move", title: "Transport and essentials", short: "Transport" },
  { id: "budget", title: "Your budget", short: "Budget" },
  { id: "plan", title: "Your itinerary and map", short: "Your plan" },
  { id: "send", title: "Send your enquiry", short: "Send" },
] as const;

const todayISO = () => {
  const t = new Date();
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
};

export default function PackageBuilder({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [sel, setSel] = useState<Selection>(emptySelection);
  const [step, setStep] = useState(0);
  const [showCost, setShowCost] = useState(false);
  const [planView, setPlanView] = useState<"itinerary" | "map">("itinerary");
  const bodyRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const set = (patch: Partial<Selection>) => setSel((s) => ({ ...s, ...patch }));
  const est = useMemo(() => estimate(sel), [sel]);
  const plan = useMemo(() => buildItinerary(sel), [sel]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    titleRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    bodyRef.current?.scrollTo(0, 0);
    titleRef.current?.focus();
  }, [step]);

  const valid = [
    sel.destinations.length > 0,
    sel.travellers >= 1 && sel.days >= 1 && sel.startDate !== "" && sel.startDate >= todayISO(),
    true,
    true,
    true,
    sel.budget > 0,
    true,
    true,
  ];
  const hints = ["Pick at least one place to continue.", "Choose your arrival date to continue.", "", "", "", "Enter a budget to continue.", "", ""];
  const last = STEPS.length - 1;

  // Rendered at the very top of the page so it always sits above the site bars.
  return createPortal(
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-labelledby="cp-title" hidden={!open}>
      <header className={styles.head}>
        <div className={styles.headText}>
          <p className="eyebrow">Your package · Step {step + 1} of {STEPS.length}</p>
          <h2 id="cp-title" ref={titleRef} tabIndex={-1}>{STEPS[step].title}</h2>
        </div>
        <button type="button" className={styles.close} aria-label="Close and keep my selections" onClick={onClose}>
          <Icon name="close" size={22} />
        </button>
      </header>

      <ol className={styles.progress} aria-label="Progress">
        {STEPS.map((s, i) => (
          <li key={s.id} className={i < step ? styles.done : i === step ? styles.now : ""} aria-current={i === step ? "step" : undefined}>
            <button type="button" disabled={i > step} onClick={() => setStep(i)} aria-label={`Step ${i + 1}: ${s.short}`}><span /></button>
          </li>
        ))}
      </ol>

      <div className={styles.body} ref={bodyRef}>
        <div className={styles.layout}>
          <div className={styles.main}>
            {step === 0 && <StepPlaces sel={sel} set={set} est={est} />}
            {step === 1 && <StepWhen sel={sel} set={set} est={est} />}
            {step === 2 && <StepActivities sel={sel} set={set} est={est} />}
            {step === 3 && <StepStay sel={sel} set={set} est={est} />}
            {step === 4 && <StepMove sel={sel} set={set} est={est} />}
            {step === 5 && <StepBudget sel={sel} set={set} est={est} />}
            {step === 6 && (
              <div className={styles.plan} data-view={planView}>
                <div className={styles.tabs} role="tablist" aria-label="Plan view">
                  <button type="button" role="tab" aria-selected={planView === "itinerary"} onClick={() => setPlanView("itinerary")}>Itinerary</button>
                  <button type="button" role="tab" aria-selected={planView === "map"} onClick={() => setPlanView("map")}>Agra map</button>
                </div>
                <div className={styles.itin}><ItineraryView plan={plan} /></div>
                <div className={styles.map}><AgraMap plan={plan} /></div>
              </div>
            )}
            {step === 7 && <EnquiryForm sel={sel} est={est} plan={plan} />}
          </div>

          <aside className={styles.aside} aria-label="Cost estimate">
            <CostSummary est={est} budget={sel.budget} travellers={sel.travellers} />
          </aside>
        </div>
      </div>

      <footer className={styles.footer}>
        {showCost && (
          <div className={styles.drawer}>
            <CostSummary est={est} budget={sel.budget} travellers={sel.travellers} />
          </div>
        )}
        <button type="button" className={styles.estimate} aria-expanded={showCost} onClick={() => setShowCost((v) => !v)}>
          <span>
            <small>{builderConfig.ratesArePlaceholder ? "Estimate (sample rates)" : "Estimate"}</small>
            <strong>{formatPrice(est.total, builderConfig.currency)}</strong>
          </span>
          <span className={styles.more}>{showCost ? "Hide" : "Details"}</span>
        </button>
        <div className={styles.nav}>
          {!valid[step] && hints[step] && <p className={styles.hint} role="status">{hints[step]}</p>}
          <div className={styles.navBtns}>
            <Button variant="outline" arrow={false} disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button>
            {step < last ? (
              <Button disabled={!valid[step]} onClick={() => setStep((s) => Math.min(last, s + 1))}>
                {step === last - 1 ? "Continue to enquiry" : step === 5 ? "See my plan" : "Next"}
              </Button>
            ) : (
              <Button variant="soft" arrow={false} onClick={onClose}>Close</Button>
            )}
          </div>
        </div>
      </footer>
    </div>,
    document.body,
  );
}
