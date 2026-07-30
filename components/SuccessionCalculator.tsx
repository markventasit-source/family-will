"use client";

import { useMemo, useState } from "react";
import {
  type CalcState,
  type Faith,
  type Gender,
  computeSuccession,
  fmtPct,
} from "@/lib/succession";

const FAITH_OPTIONS: { value: Faith; label: string }[] = [
  { value: "hindu", label: "Hindu / Sikh / Jain / Buddhist" },
  { value: "muslim", label: "Muslim" },
  { value: "christian", label: "Christian" },
  { value: "parsi", label: "Parsi" },
];

export function SuccessionCalculator() {
  const [state, setState] = useState<CalcState>({
    faith: "hindu",
    gender: "male",
    spouse: true,
    sons: 1,
    daughters: 1,
    mother: false,
  });

  const result = useMemo(() => computeSuccession(state), [state]);

  function step(key: "sons" | "daughters", delta: number) {
    setState((s) => ({
      ...s,
      [key]: Math.max(0, Math.min(6, s[key] + delta)),
    }));
  }

  return (
    <section className="calc-sec" id="check">
      <div className="wrap">
        <p className="eyebrow">Free 30-second succession tool</p>
        <h2>If you died tonight, who would the law give your assets to?</h2>
        <p className="lede">
          Without a Will, your religion decides your heirs, not you. Pick your
          situation and see the split.
        </p>
        <div className="calc">
          <div className="calc-panel">
            <h3>Tell us about your family</h3>
            <div className="field">
              <label id="lbl-faith">Personal law that applies to you</label>
              <div
                className="chips"
                role="group"
                aria-labelledby="lbl-faith"
              >
                {FAITH_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="chip"
                    aria-pressed={state.faith === opt.value}
                    onClick={() => setState((s) => ({ ...s, faith: opt.value }))}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label id="lbl-gender">You are</label>
              <div
                className="chips"
                role="group"
                aria-labelledby="lbl-gender"
              >
                {(
                  [
                    { value: "male" as Gender, label: "Male" },
                    { value: "female" as Gender, label: "Female" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    className="chip"
                    aria-pressed={state.gender === opt.value}
                    onClick={() =>
                      setState((s) => ({ ...s, gender: opt.value }))
                    }
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="field">
              <label>Who would survive you</label>
              <div className="steppers">
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={state.spouse}
                    onChange={(e) =>
                      setState((s) => ({ ...s, spouse: e.target.checked }))
                    }
                  />{" "}
                  Husband / wife is alive
                </label>
                <div className="stepper">
                  <span>Sons</span>
                  <div>
                    <button
                      type="button"
                      aria-label="One less son"
                      onClick={() => step("sons", -1)}
                    >
                      −
                    </button>
                    <output>{state.sons}</output>
                    <button
                      type="button"
                      aria-label="One more son"
                      onClick={() => step("sons", 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="stepper">
                  <span>Daughters</span>
                  <div>
                    <button
                      type="button"
                      aria-label="One less daughter"
                      onClick={() => step("daughters", -1)}
                    >
                      −
                    </button>
                    <output>{state.daughters}</output>
                    <button
                      type="button"
                      aria-label="One more daughter"
                      onClick={() => step("daughters", 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <label className="toggle">
                  <input
                    type="checkbox"
                    checked={state.mother}
                    onChange={(e) =>
                      setState((s) => ({ ...s, mother: e.target.checked }))
                    }
                  />{" "}
                  Your mother is alive
                </label>
              </div>
            </div>
          </div>
          <div className="result" aria-live="polite">
            <div className="result-head">
              <div>
                <h3>Without a Will, the law splits it like this</h3>
                <p>{result.law}</p>
              </div>
              <span className="pill">Indicative</span>
            </div>
            <div>
              {result.rows.map((r) => (
                <div
                  key={r.name}
                  className={`share${r.danger ? " stranger" : ""}`}
                >
                  <div className="share-top">
                    <b>{r.name}</b>
                    <i>{fmtPct(r.pct)}</i>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${Math.max(1.5, r.pct * 100)}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="vs">
              <b>With a Will:</b> 100% goes exactly where you decide, in the
              proportions you choose, to the people you choose, with a guardian
              for your children and someone you trust in charge.
              {result.note ? (
                <>
                  <br />
                  <br />
                  {result.note}
                </>
              ) : null}
            </div>
            <p className="calc-note">
              This is a simplified illustration of intestate succession for a
              common family situation. Real outcomes depend on the full list of
              surviving relatives, the type of property (self-acquired,
              ancestral, joint family), state amendments and case law. It is not
              legal advice. Talk to one of our lawyers before you act on it.
            </p>
            <a
              className="btn btn-clay"
              href="#start"
              style={{ marginTop: "1.2rem" }}
            >
              Decide it yourself, book a consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
