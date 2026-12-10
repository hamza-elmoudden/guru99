"use client";

import { useActionState, useEffect, useState } from "react";
import { createSubmission, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";
import { IconWhatsApp } from "@/components/Icons";
import { PhoneField } from "@/components/PhoneField";
import { btnPrimary, FREE_TRIAL_HASH, fieldInput, fieldTextarea, fieldLabel, formCard, formGrid, formMsgErr, formMsgOk, honeypot } from "@/lib/ui";

type ContactState = FormState & { waTrialHref?: string };

const initial: ContactState = { status: "idle", message: "" };

type Props = {
  locale: Locale;
  labels: Dict["contact"];
  /** Bare wa.me link; a free-trial request is also sent there (full name + email) once saved. */
  whatsappBase?: string | null;
};

export function ContactForm({ locale, labels, whatsappBase }: Props) {
  const ui = { contact: labels };
  const [state, action, pending] = useActionState(async (prev: ContactState, form: FormData): Promise<ContactState> => {
    const res = await createSubmission(prev, form);
    if (res.status !== "success" || !whatsappBase || form.get("trial") !== "1") return res;
    const text = labels.trialWaMessage
      .replace("{name}", String(form.get("fullname") ?? "").trim())
      .replace("{email}", String(form.get("email") ?? "").trim());
    return { ...res, waTrialHref: `${whatsappBase}?text=${encodeURIComponent(text)}` };
  }, initial);
  // Arriving from the home page "free 24h trial" CTA (/contact#free-trial) pre-fills the subject.
  const [trial, setTrial] = useState(false);

  useEffect(() => {
    const sync = () => setTrial(window.location.hash === `#${FREE_TRIAL_HASH}`);
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  // Open WhatsApp with the trial request once it is saved. Browsers may block this pop-up
  // (it follows an async request), so the success message also shows a button for it.
  useEffect(() => {
    if (state.waTrialHref) window.open(state.waTrialHref, "_blank", "noopener,noreferrer");
  }, [state.waTrialHref]);

  if (state.status === "success") {
    return (
      <div id={FREE_TRIAL_HASH} className={`${formCard} scroll-mt-28`}>
        <p className={formMsgOk} role="status">
          {state.message}
          {state.waTrialHref && (
            <a href={state.waTrialHref} className={`${btnPrimary} mt-4 w-full`} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={18} /> {ui.contact.trialWaSend}
            </a>
          )}
        </p>
      </div>
    );
  }

  return (
    <div id={FREE_TRIAL_HASH} className={`${formCard} scroll-mt-28`}>
      <h2 className="sr-only">{ui.contact.title}</h2>
      {trial && (
        <p className={`${formMsgOk} mb-5`} role="status">
          {ui.contact.trialNote}
        </p>
      )}
      <form action={action} className={formGrid}>
        <input type="hidden" name="locale" value={locale} />
        <input type="hidden" name="trial" value={trial ? "1" : "0"} />
        <div className={honeypot} aria-hidden>
          <label>
            Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-fullname">{ui.contact.fullname} *</label>
          <input className={fieldInput} id="c-fullname" name="fullname" required autoComplete="name" maxLength={200} />
        </div>
        <PhoneField id="c-phone" label={ui.contact.phone} codeLabel={ui.contact.phoneCode} />
        <div>
          <label className={fieldLabel} htmlFor="c-email">{ui.contact.email} *</label>
          <input className={fieldInput} id="c-email" name="email" type="email" required autoComplete="email" maxLength={200} />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-title">{ui.contact.subject} *</label>
          <input
            key={trial ? "trial" : "contact"}
            className={fieldInput}
            id="c-title"
            name="title"
            required
            maxLength={200}
            defaultValue={trial ? ui.contact.trialSubject : undefined}
          />
        </div>
        <div>
          <label className={fieldLabel} htmlFor="c-description">{ui.contact.message}</label>
          <textarea className={fieldTextarea} id="c-description" name="description" maxLength={5000} />
        </div>

        {state.status === "error" && (
          <p className={formMsgErr} role="alert">
            {state.message}
          </p>
        )}

        <button type="submit" className={`${btnPrimary} mt-1 w-full`} disabled={pending}>
          {pending ? ui.contact.sending : ui.contact.submit}
        </button>
      </form>
    </div>
  );
}
