"use client";

import Icon from "@/components/Icon";
import Photo from "@/components/Photo";
import { activityInfo, builderConfig, dietOptions, extras, hotels, meals, placeInfo, transport, type RateOption } from "@/data/builder";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { formatPrice } from "@/lib/format";
import { addDays, fmtDate, unitLabel, type Estimate, type Selection } from "@/lib/builder";
import TravellerPrefs from "../TravellerPrefs";
import styles from "./PackageBuilder.module.css";

export interface StepProps {
  sel: Selection;
  set: (patch: Partial<Selection>) => void;
  est: Estimate;
}

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
const money = (n: number) => formatPrice(n, builderConfig.currency);

function Stepper({ id, label, value, min, max, onChange, suffix }: { id: string; label: string; value: number; min: number; max: number; onChange: (n: number) => void; suffix?: string }) {
  return (
    <div className={styles.stepper}>
      <span id={id} className={styles.fieldLabel}>{label}</span>
      <div className={styles.stepperRow} role="group" aria-labelledby={id}>
        <button type="button" aria-label={`Decrease ${label}`} onClick={() => onChange(Math.max(min, value - 1))} disabled={value <= min}>−</button>
        <output aria-live="polite">{value}{suffix ? ` ${suffix}${value > 1 ? "s" : ""}` : ""}</output>
        <button type="button" aria-label={`Increase ${label}`} onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max}>+</button>
      </div>
    </div>
  );
}

function Choice({ type, name, checked, onChange, title, sub, price, thumb }: { type: "checkbox" | "radio"; name: string; checked: boolean; onChange: () => void; title: string; sub?: string; price?: string; thumb?: React.ReactNode }) {
  return (
    <label className={styles.choice}>
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span className={styles.box}>
        {thumb && <span className={styles.thumb}>{thumb}</span>}
        <span className={styles.txt}>
          <strong>{title}</strong>
          {sub && <small>{sub}</small>}
          {price && <em>{price}</em>}
        </span>
        <span className={styles.tick} aria-hidden="true">✓</span>
      </span>
    </label>
  );
}

const rateChoices = (list: RateOption[], name: string, value: string, onPick: (id: string) => void) =>
  list.map((o) => (
    <Choice key={o.id} type="radio" name={name} checked={value === o.id} onChange={() => onPick(o.id)} title={o.label} sub={o.detail} price={unitLabel(o)} />
  ));

/* 1 */
export function StepPlaces({ sel, set }: StepProps) {
  return (
    <>
      <p className={styles.help}>Pick every place you would like to see. Entry tickets are paid to the monument and are not part of the estimate.</p>
      <div className={styles.grid}>
        {destinations.map((d) => (
          <Choice
            key={d.slug}
            type="checkbox"
            name="places"
            checked={sel.destinations.includes(d.slug)}
            onChange={() => set({ destinations: toggle(sel.destinations, d.slug) })}
            title={d.name}
            sub={placeInfo[d.slug]?.weight === 2 ? "Half-day trip outside the city" : d.location}
            thumb={<Photo src={d.image || undefined} alt="" ratio="fill" sizes="72px" />}
          />
        ))}
      </div>
      <TravellerPrefs
        idPrefix="builder"
        value={sel.prefs}
        onChange={(prefs) => set({ prefs })}
        onApply={(places, exps) =>
          set({
            destinations: [...new Set([...sel.destinations, ...places])],
            activities: [...new Set([...sel.activities, ...exps])],
          })
        }
      />
    </>
  );
}

/* 2 */
export function StepWhen({ sel, set }: StepProps) {
  const today = new Date();
  const min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  const end = addDays(sel.startDate, sel.days - 1);
  const past = sel.startDate !== "" && sel.startDate < min;
  return (
    <div className={styles.stack}>
      <Stepper id="trav" label="Number of travellers" value={sel.travellers} min={1} max={builderConfig.maxTravellers} onChange={(n) => set({ travellers: n })} />
      <div className={styles.fieldBlock}>
        <label htmlFor="cp-start" className={styles.fieldLabel}>Arrival date</label>
        <input id="cp-start" type="date" min={min} value={sel.startDate} onChange={(e) => set({ startDate: e.target.value })} className={styles.input} />
        {past && <p className={styles.error} role="alert">Please choose today or a later date.</p>}
      </div>
      <Stepper id="dur" label="Trip duration" value={sel.days} min={1} max={builderConfig.maxDays} onChange={(n) => set({ days: n })} suffix="day" />
      {end && !past && (
        <p className={styles.note}>
          {fmtDate(addDays(sel.startDate, 0)!, true)} to {fmtDate(end, true)} · {sel.days} day{sel.days > 1 ? "s" : ""}, {Math.max(sel.days - 1, 0)} night{sel.days > 2 ? "s" : ""}
        </p>
      )}
    </div>
  );
}

/* 3 */
export function StepActivities({ sel, set }: StepProps) {
  return (
    <>
      <p className={styles.help}>Choose the experiences you would enjoy. Prices are per traveller{sel.travellers > 1 ? ` (${sel.travellers} travelling)` : ""}.</p>
      <div className={styles.grid}>
        {experiences.map((e) => {
          const info = activityInfo[e.slug];
          if (!info) return null;
          return (
            <Choice
              key={e.slug}
              type="checkbox"
              name="acts"
              checked={sel.activities.includes(e.slug)}
              onChange={() => set({ activities: toggle(sel.activities, e.slug) })}
              title={e.title}
              sub={e.description}
              price={`${money(info.price)} per person${info.weight === 3 ? " · takes a full day" : ""}`}
              thumb={<Photo src={e.image || undefined} alt="" ratio="fill" sizes="72px" />}
            />
          );
        })}
      </div>
    </>
  );
}

/* 4 */
export function StepStay({ sel, set }: StepProps) {
  const rooms = Math.ceil(sel.travellers / 2);
  return (
    <div className={styles.stack}>
      <fieldset className={styles.fieldset}>
        <legend>Hotel preference</legend>
        <div className={styles.grid}>{rateChoices(hotels, "hotel", sel.hotel, (id) => set({ hotel: id }))}</div>
        <p className={styles.note}>Priced for {rooms} room{rooms > 1 ? "s" : ""} (two travellers per room){sel.days === 1 ? ". A one-day trip has no nights." : ". Specific hotels are confirmed with your plan."}</p>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>Meals</legend>
        <div className={styles.grid}>{rateChoices(meals, "meal", sel.meal, (id) => set({ meal: id }))}</div>
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>Food preferences</legend>
        <div className={styles.chips}>
          {dietOptions.map((o) => (
            <label key={o} className={styles.chip}>
              <input type="checkbox" checked={sel.diet.includes(o)} onChange={() => set({ diet: toggle(sel.diet, o) })} />
              <span>{o}</span>
            </label>
          ))}
        </div>
        <label htmlFor="cp-diet" className={styles.fieldLabel}>Allergies or other needs (optional)</label>
        <input id="cp-diet" className={styles.input} value={sel.dietNote} onChange={(e) => set({ dietNote: e.target.value })} placeholder="For example: peanut allergy" />
      </fieldset>
    </div>
  );
}

/* 5 */
export function StepMove({ sel, set }: StepProps) {
  const tr = transport.find((t) => t.id === sel.transport);
  const vehicles = tr?.capacity ? Math.ceil(sel.travellers / tr.capacity) : 0;
  return (
    <div className={styles.stack}>
      <fieldset className={styles.fieldset}>
        <legend>Transport</legend>
        <div className={styles.grid}>{rateChoices(transport, "transport", sel.transport, (id) => set({ transport: id }))}</div>
        {vehicles > 1 && <p className={styles.note}>{sel.travellers} travellers need {vehicles} vehicles of this type.</p>}
      </fieldset>
      <fieldset className={styles.fieldset}>
        <legend>Optional facilities and travel essentials</legend>
        <div className={styles.grid}>
          {extras.map((o) => (
            <Choice key={o.id} type="checkbox" name="extras" checked={sel.extras.includes(o.id)} onChange={() => set({ extras: toggle(sel.extras, o.id) })} title={o.label} sub={o.detail} price={unitLabel(o)} />
          ))}
        </div>
      </fieldset>
    </div>
  );
}

/* 6 */
export function StepBudget({ sel, set, est }: StepProps) {
  const { min, max, step } = builderConfig.budget;
  const diff = sel.budget - est.total;
  const biggest = [...est.lines].sort((a, b) => b.amount - a.amount)[0];
  return (
    <div className={styles.stack}>
      <p className={styles.help}>Tell us your total budget for the whole group. We will shape the plan around it.</p>
      <div className={styles.fieldBlock}>
        <label htmlFor="cp-budget" className={styles.fieldLabel}>Total budget (INR)</label>
        <input id="cp-budget" type="number" inputMode="numeric" min={min} step={step} className={styles.input} value={sel.budget} onChange={(e) => set({ budget: Math.max(0, Number(e.target.value) || 0) })} />
        <input type="range" aria-label="Total budget" min={min} max={max} step={step} value={Math.min(Math.max(sel.budget, min), max)} onChange={(e) => set({ budget: Number(e.target.value) })} className={styles.range} />
        <div className={styles.rangeLabels}><span>{money(min)}</span><span>{money(max)}</span></div>
      </div>
      <p className={`${styles.note} ${diff < 0 ? styles.error : ""}`}>
        {diff >= 0 ? `Your selections currently come to ${money(est.total)}, which is ${money(diff)} under your budget.` : `Your selections come to ${money(est.total)}, which is ${money(-diff)} over your budget.${biggest ? ` The largest part is "${biggest.label}". You can lower it in an earlier step.` : ""}`}
      </p>
    </div>
  );
}

export const BackIcon = () => <Icon name="arrow" size={18} />;
