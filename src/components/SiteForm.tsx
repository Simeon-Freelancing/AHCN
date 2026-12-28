"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { CONSENT, FORMS, HONEYPOT, validate, type Field, type FormId } from "@/lib/forms";
import { sendForm, type SendResult } from "@/lib/send-form";

export function SiteForm({ id }: { id: FormId }) {
  const def = FORMS[id];
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SendResult | null>(null);
  const [pending, start] = useTransition();
  const done = useRef<HTMLDivElement>(null);
  const finished = result?.status === "sent" || result?.status === "preview";

  useEffect(() => {
    if (finished) done.current?.focus();
  }, [finished]);

  function focusFirst(form: HTMLFormElement, found: Record<string, string>) {
    const first = Object.keys(found)[0];
    if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(id, data);
    setErrors(found);
    setResult(null);
    if (Object.keys(found).length) return focusFirst(form, found);
    start(async () => {
      try {
        const outcome = await sendForm(id, data);
        if (outcome.status === "invalid") setErrors(outcome.errors);
        setResult(outcome);
      } catch {
        setResult({ status: "failed" });
      }
    });
  }

  if (finished) {
    return (
      <div className="done" tabIndex={-1} ref={done}>
        <h2>{def.doneTitle}</h2>
        <p>{def.doneText}</p>
        {result?.status === "preview" && <p className="note">Preview only: email is not set up on this computer, so nothing was sent.</p>}
        <div className="btns">
          <button className="btn go" type="button" onClick={() => setResult(null)}>Back to the form</button>
        </div>
      </div>
    );
  }

  const described = (name: string) => ({
    id: `${id}-${name}`,
    name,
    "aria-describedby": `${id}-${name}-error`,
    "aria-invalid": errors[name] ? true : undefined,
    onChange: () => errors[name] && setErrors(({ [name]: _, ...rest }) => rest),
  });
  const error = (name: string) => <div className="err" id={`${id}-${name}-error`}>{errors[name]}</div>;

  return (
    <form noValidate onSubmit={submit}>
      {(def.fields as Field[]).map((f) => (
        <div key={f.name} className={f.wide ? "wide" : undefined}>
          <label htmlFor={`${id}-${f.name}`}>
            {f.label} {f.optional && <i>(optional)</i>}
          </label>
          {f.type === "textarea" ? (
            <textarea {...described(f.name)} required={!f.optional} />
          ) : f.type === "select" ? (
            <select {...described(f.name)} required={!f.optional} defaultValue="">
              <option value="">Choose one</option>
              {f.options?.map((o) => <option key={o}>{o}</option>)}
            </select>
          ) : (
            <input {...described(f.name)} type={f.type} autoComplete={f.autoComplete} required={!f.optional} />
          )}
          {error(f.name)}
        </div>
      ))}
      <div className="honey" aria-hidden="true">
        <label>Leave this empty<input name={HONEYPOT} tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="wide">
        <label className="tick">
          <input type="checkbox" {...described(CONSENT)} required />
          <span>I have read the <Link href="/privacy" target="_blank">privacy notice</Link> and agree that ACHN may use these details to review and answer my request.</span>
        </label>
        {error(CONSENT)}
      </div>
      <div className="wide">
        {result?.status === "failed" && <p className="err" role="alert">Sorry, that did not send. What you typed is still here, so please try again in a few minutes.</p>}
        <button className="btn go" disabled={pending}>{pending ? "Sending…" : def.button}</button>
      </div>
    </form>
  );
}
