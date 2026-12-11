"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/Icon";
import { ENQUIRY_TOPICS } from "@/lib/content";
import { FIELDS, readEnquiry, validateField, type EnquiryValues, type Field, type FieldErrors } from "@/lib/enquiry/validation";
import { submitEnquiry, type ContactFormState } from "./actions";

// The consent checkbox is checked on the server only: jQuery unobtrusive validation on the original site
// skipped "required" on checkboxes, so its error appeared after submitting.
const CLIENT_FIELDS = FIELDS.filter((f) => f !== "Consent");

/**
 * The enquiry form. Works without JavaScript (the server action validates and re-renders the form);
 * with JavaScript, fields are validated as the visitor goes, the way jQuery unobtrusive validation
 * behaved on the original site (same markup classes and messages).
 */
export function ContactForm({ initialTopic }: { initialTopic: string }) {
  const initial: ContactFormState = {
    values: { Name: "", BusinessName: "", Email: "", Phone: "", Website: "", Topic: initialTopic, Message: "", Consent: false },
    errors: {},
    version: 0,
  };
  const [state, formAction, pending] = useActionState(submitEnquiry, initial);
  const [errors, setErrors] = useState<FieldErrors>(state.errors);
  const submitted = useRef<Set<Field>>(new Set());
  const formRef = useRef<HTMLFormElement>(null);

  // A server response (validation result or form-level error) replaces the client-side errors.
  const [seenVersion, setSeenVersion] = useState(state.version);
  if (state.version !== seenVersion) {
    setSeenVersion(state.version);
    setErrors(state.errors);
  }
  useEffect(() => {
    if (state.version === 0) return;
    FIELDS.forEach((f) => submitted.current.add(f));
    focusFirstInvalid(state.errors);
  }, [state]);

  const currentValues = (): EnquiryValues => readEnquiry(new FormData(formRef.current!));

  function focusFirstInvalid(errs: FieldErrors) {
    const first = FIELDS.find((f) => errs[f]);
    if (first) document.getElementById(first)?.focus();
  }

  function check(field: Field) {
    const message = validateField(field, currentValues());
    setErrors((prev) => (prev[field] === message ? prev : { ...prev, [field]: message }));
  }

  // Validate on blur once a field has a value or the form was submitted; re-check while typing once it is invalid.
  const onBlur = (field: Field) => (e: { currentTarget: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement }) => {
    if (submitted.current.has(field) || e.currentTarget.value !== "") check(field);
  };
  const onInput = (field: Field) => () => {
    if (submitted.current.has(field) || errors[field]) check(field);
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;
    const form = e.currentTarget;
    const values = readEnquiry(new FormData(form));
    const next: FieldErrors = {};
    CLIENT_FIELDS.forEach((f) => {
      submitted.current.add(f);
      const m = validateField(f, values);
      if (m) next[f] = m;
    });
    setErrors(next);
    if (Object.keys(next).length > 0) {
      focusFirstInvalid(next);
      return;
    }
    const data = new FormData(form);
    startTransition(() => formAction(data));
  }

  const v = state.values;
  const inputClass = (base: string, f: Field) => (errors[f] ? `${base} input-validation-error` : base);
  const invalid = (f: Field) => (errors[f] ? true : undefined);
  const message = (f: Field) =>
    errors[f] ? (
      <span className="field-validation-error" data-valmsg-for={f} data-valmsg-replace="true">
        <span id={`${f}-error`}>{errors[f]}</span>
      </span>
    ) : (
      <span className="field-validation-valid" data-valmsg-for={f} data-valmsg-replace="true"></span>
    );

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate key={state.version}>
      {state.formError && (
        <div className="validation-summary-errors" role="alert" data-valmsg-summary="true">
          <ul>
            <li>{state.formError}</li>
          </ul>
        </div>
      )}

      <div className="form-grid">
        <div className="field">
          <label htmlFor="Name">Full name<span className="req" aria-hidden="true">*</span></label>
          <input
            className={inputClass("input", "Name")}
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={invalid("Name")}
            type="text"
            id="Name"
            maxLength={100}
            name="Name"
            defaultValue={v.Name}
            onBlur={onBlur("Name")}
            onInput={onInput("Name")}
          />
          {message("Name")}
        </div>
        <div className="field">
          <label htmlFor="BusinessName">Business name</label>
          <input
            className={inputClass("input", "BusinessName")}
            autoComplete="organization"
            aria-invalid={invalid("BusinessName")}
            type="text"
            id="BusinessName"
            maxLength={150}
            name="BusinessName"
            defaultValue={v.BusinessName}
            onBlur={onBlur("BusinessName")}
            onInput={onInput("BusinessName")}
          />
          {message("BusinessName")}
        </div>
        <div className="field">
          <label htmlFor="Email">Work email<span className="req" aria-hidden="true">*</span></label>
          <input
            className={inputClass("input", "Email")}
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={invalid("Email")}
            id="Email"
            maxLength={254}
            name="Email"
            defaultValue={v.Email}
            onBlur={onBlur("Email")}
            onInput={onInput("Email")}
          />
          {message("Email")}
        </div>
        <div className="field">
          <label htmlFor="Phone">Phone number</label>
          <input
            className={inputClass("input", "Phone")}
            type="tel"
            autoComplete="tel"
            aria-describedby="phone-hint"
            aria-invalid={invalid("Phone")}
            id="Phone"
            maxLength={20}
            name="Phone"
            defaultValue={v.Phone}
            onBlur={onBlur("Phone")}
            onInput={onInput("Phone")}
          />
          <span className="hint" id="phone-hint">Optional. 10-digit number, e.g. 98765 43210. Outside India, start with + and your country code.</span>
          {message("Phone")}
        </div>
        <div className="field span-2">
          <label htmlFor="Website">Business website</label>
          <input
            className={inputClass("input", "Website")}
            type="url"
            autoComplete="url"
            placeholder="https://"
            aria-describedby="website-hint"
            aria-invalid={invalid("Website")}
            id="Website"
            maxLength={200}
            name="Website"
            defaultValue={v.Website}
            onBlur={onBlur("Website")}
            onInput={onInput("Website")}
          />
          <span className="hint" id="website-hint">Optional. The website or app where you sell, if you have one.</span>
          {message("Website")}
        </div>
        <div className="field span-2">
          <label htmlFor="Topic">What can we help with?<span className="req" aria-hidden="true">*</span></label>
          <select
            className={inputClass("select", "Topic")}
            required
            aria-required="true"
            aria-invalid={invalid("Topic")}
            id="Topic"
            name="Topic"
            defaultValue={v.Topic}
            onBlur={onBlur("Topic")}
            onChange={onInput("Topic")}
          >
            {ENQUIRY_TOPICS.map((t) => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
          {message("Topic")}
        </div>
        <div className="field span-2">
          <label htmlFor="Message">Your message<span className="req" aria-hidden="true">*</span></label>
          <textarea
            className={inputClass("textarea", "Message")}
            rows={6}
            required
            aria-required="true"
            aria-describedby="message-hint"
            aria-invalid={invalid("Message")}
            id="Message"
            maxLength={2000}
            name="Message"
            defaultValue={v.Message}
            onBlur={onBlur("Message")}
            onInput={onInput("Message")}
          />
          <span className="hint" id="message-hint">Between 10 and 2,000 characters. Tell us what you sell and how you&apos;d like to get paid.</span>
          {message("Message")}
        </div>
        <div className="field span-2">
          <label className="check">
            <input
              type="checkbox"
              id="Consent"
              name="Consent"
              value="true"
              className={errors.Consent ? "input-validation-error" : undefined}
              aria-invalid={invalid("Consent")}
              defaultChecked={v.Consent}
            />
            <span>
              I agree that Windype may use these details to respond to my enquiry, as described in the <Link href="/policies/privacy-policy">Privacy Policy</Link>.
              <span className="req" aria-hidden="true">*</span>
            </span>
          </label>
          {message("Consent")}
        </div>
      </div>

      <div className="hp-field" aria-hidden="true">
        <label htmlFor="Fax">Leave this field empty</label>
        <input tabIndex={-1} autoComplete="off" type="text" id="Fax" name="Fax" defaultValue="" />
      </div>

      <div style={{ marginTop: "var(--s-6)" }}>
        <button className="btn btn-primary btn-lg" type="submit" aria-disabled={pending || undefined}>
          Send enquiry <Icon name="send" className="icon--sm" />
        </button>
      </div>
      <p className="xsmall muted" style={{ marginTop: "var(--s-4)" }}>
        We store your enquiry securely so our team can respond. Please don&apos;t include card numbers, OTPs, passwords or UPI PINs.
      </p>
      {/* Unticked-checkbox value, as ASP.NET posted it. Keeping a trailing element also keeps the note above from
          matching ":last-child" rules, so its bottom margin (and the card height) match the original page. */}
      <input name="Consent" type="hidden" value="false" />
    </form>
  );
}
