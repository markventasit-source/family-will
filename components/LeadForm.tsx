"use client";

import { useRef, useState, type FormEvent } from "react";
import PhoneInput, { isValidPhoneNumber } from "react-phone-number-input";
import "react-phone-number-input/style.css";

type FieldErrors = {
  name?: boolean;
  phone?: boolean;
  need?: boolean;
};

export function LeadForm() {
  const [ok, setOk] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [phone, setPhone] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const okRef = useRef<HTMLDivElement>(null);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const need = String(data.get("need") ?? "");
    const message = String(data.get("message") ?? "").trim();

    const next: FieldErrors = {
      name: name.length < 2,
      phone: !phone || !isValidPhoneNumber(phone),
      need: need === "",
    };
    setErrors(next);
    setSubmitError(null);

    if (next.name || next.phone || next.need) {
      const firstBad = form.querySelector(
        ".bad input, .bad select, .bad .PhoneInputInput",
      ) as HTMLElement | null;
      firstBad?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/leads/public", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          phone,
          contact_number: phone,
          need,
          message,
          source: "FamilyWill",
          // honeypot field — leave empty
          website: "",
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
      };

      if (!response.ok) {
        setSubmitError(
          payload.message || "Could not submit right now. Please try again.",
        );
        return;
      }

      setOk(true);
      form.reset();
      setPhone(undefined);
      setErrors({});
      okRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    } catch {
      setSubmitError("Could not submit right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form id="leadForm" ref={formRef} noValidate onSubmit={onSubmit}>
      <div
        id="formOk"
        ref={okRef}
        className={ok ? "is-visible" : undefined}
        style={{ display: ok ? "block" : undefined }}
      >
        Thank you. We have your details and will call you within one working
        day.
      </div>
      {submitError ? (
        <div className="form-error" role="alert">
          {submitError}
        </div>
      ) : null}
      <div className={`inp${errors.name ? " bad" : ""}`}>
        <label htmlFor="f-name">Your name</label>
        <input
          id="f-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Full name"
        />
        <div className="err">Please tell us your name.</div>
      </div>
      <div className={`inp phone-inp${errors.phone ? " bad" : ""}`}>
        <label htmlFor="f-phone">Mobile / WhatsApp number</label>
        <PhoneInput
          international
          defaultCountry="IN"
          countryCallingCodeEditable={false}
          value={phone}
          onChange={setPhone}
          placeholder="98470 00000"
          numberInputProps={{
            id: "f-phone",
            name: "phone",
            autoComplete: "tel-national",
          }}
        />
        <div className="err">
          Please enter a valid phone number for the selected country.
        </div>
      </div>
      <div className={`inp${errors.need ? " bad" : ""}`}>
        <label htmlFor="f-need">What do you need?</label>
        <select id="f-need" name="need" defaultValue="">
          <option value="">Choose one</option>
          <option>A Will for myself</option>
          <option>A joint or mirror Will for me and my spouse</option>
          <option>Power of Attorney</option>
          <option>A legal consultation first</option>
          <option>I am an NRI with assets in India</option>
          <option>Something else</option>
        </select>
        <div className="err">Please pick an option.</div>
      </div>
      <div className="inp">
        <label htmlFor="f-msg">
          Anything we should know{" "}
          <span
            style={{
              textTransform: "none",
              letterSpacing: 0,
              fontWeight: 500,
            }}
          >
            (optional)
          </span>
        </label>
        <textarea
          id="f-msg"
          name="message"
          rows={3}
          placeholder="e.g. two properties in Kerala, one child abroad"
        />
      </div>
      {/* Honeypot for bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: 1,
          height: 1,
          opacity: 0,
        }}
      />
      <button
        className="btn btn-clay"
        type="submit"
        style={{ width: "100%" }}
        disabled={submitting}
        data-loading={submitting || undefined}
      >
        {submitting ? "Sending…" : "Request a callback"}
      </button>
      <p className="form-note">
        Or message us on{" "}
        <a
          href="https://wa.me/917592912300?text=Hi%2C%20I%20want%20to%20make%20a%20Will"
          target="_blank"
          rel="noopener"
        >
          WhatsApp
        </a>
        , usually faster.
      </p>
    </form>
  );
}
