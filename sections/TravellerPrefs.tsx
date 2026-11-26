"use client";

import Disclosure from "@/components/Disclosure";
import { destinations } from "@/data/destinations";
import { experiences } from "@/data/experiences";
import { interestOptions, needOptions, paceOptions, walkingOptions } from "@/data/travellerPrefs";
import { prefsCount, recommend, type TravellerPrefsValue } from "@/lib/prefs";
import styles from "./TravellerPrefs.module.css";

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

interface Props {
  value: TravellerPrefsValue;
  onChange: (next: TravellerPrefsValue) => void;
  /** When given, shows an "Add these to my plan" button (used inside the package builder). */
  onApply?: (places: string[], experiences: string[]) => void;
  /** Prefix that keeps element ids unique when two copies exist on the page. */
  idPrefix: string;
}

/** Optional preferences and comfort section. Collapsed by default so existing forms look the same. */
export default function TravellerPrefs({ value, onChange, onApply, idPrefix }: Props) {
  const rec = recommend(value);
  const nameOf = (slug: string) => destinations.find((d) => d.slug === slug)?.name ?? slug;
  const expName = (slug: string) => experiences.find((e) => e.slug === slug)?.title ?? slug;
  const count = prefsCount(value);

  return (
    <Disclosure
      tone="card"
      summary={
        <>
          Travel preferences and comfort <span className={styles.opt}>(optional){count > 0 ? ` · ${count} selected` : ""}</span>
        </>
      }
    >
      <div className={styles.wrap}>
        <fieldset className={styles.fieldset}>
          <legend>What do you enjoy? Choose any number.</legend>
          <div className={styles.chips}>
            {interestOptions.map((o) => (
              <label key={o.id} className={styles.chip}>
                <input type="checkbox" checked={value.interests.includes(o.id)} onChange={() => onChange({ ...value, interests: toggle(value.interests, o.id) })} />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {value.interests.length > 0 && (
          <div className={styles.suggest} role="status" aria-live="polite">
            <h4>Suggested for you</h4>
            {rec.places.length + rec.experiences.length > 0 ? (
              <>
                {rec.places.length > 0 && <p><strong>Places:</strong> {rec.places.map(nameOf).join(", ")}</p>}
                {rec.experiences.length > 0 && <p><strong>Experiences:</strong> {rec.experiences.map(expName).join(", ")}</p>}
                {onApply && (
                  <button type="button" className={styles.apply} onClick={() => onApply(rec.places, rec.experiences)}>
                    Add these to my plan
                  </button>
                )}
              </>
            ) : (
              <p>Nothing in our current list matches yet. Tell us what you have in mind and we will plan it with you.</p>
            )}
            {rec.unmatched.length > 0 && rec.places.length + rec.experiences.length > 0 && (
              <p className={styles.small}>We will also keep in mind: {rec.unmatched.join(", ")}.</p>
            )}
          </div>
        )}

        <fieldset className={styles.fieldset}>
          <legend>Comfort and accessibility (optional)</legend>
          <p className={styles.small}>Tick only what applies to you. We never assume anyone needs assistance.</p>

          <div className={styles.group} role="radiogroup" aria-label="Preferred walking distance">
            <span className={styles.groupLabel}>Preferred walking distance</span>
            <div className={styles.chips}>
              {walkingOptions.map((o) => (
                <label key={o.id} className={styles.chip}>
                  <input type="radio" name={`${idPrefix}-walking`} checked={value.walking === o.id} onChange={() => onChange({ ...value, walking: o.id })} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className={styles.group} role="radiogroup" aria-label="Walking pace">
            <span className={styles.groupLabel}>Walking pace</span>
            <div className={styles.chips}>
              {paceOptions.map((o) => (
                <label key={o.id} className={styles.chip}>
                  <input type="radio" name={`${idPrefix}-pace`} checked={value.pace === o.id} onChange={() => onChange({ ...value, pace: o.id })} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </div>

          {(value.walking || value.pace) && (
            <button type="button" className={styles.clear} onClick={() => onChange({ ...value, walking: "", pace: "" })}>
              Clear walking and pace choices
            </button>
          )}

          <div className={styles.group}>
            <span className={styles.groupLabel} id={`${idPrefix}-needs`}>Anything we should plan around?</span>
            <div className={styles.chips} role="group" aria-labelledby={`${idPrefix}-needs`}>
              {needOptions.map((o) => (
                <label key={o.id} className={styles.chip}>
                  <input type="checkbox" checked={value.needs.includes(o.id)} onChange={() => onChange({ ...value, needs: toggle(value.needs, o.id) })} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </div>

          {value.needs.length > 0 && (
            <p className={styles.note} role="status">
              Thank you. We will keep this in mind when we plan routes and rest stops. Detailed accessibility information for each place will be shown only
              once it has been verified.
            </p>
          )}
        </fieldset>
      </div>
    </Disclosure>
  );
}
