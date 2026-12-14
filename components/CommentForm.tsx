"use client";

import { startTransition, useActionState } from "react";
import { createComment, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";
import { btnOutline, btnPrimary, fieldInput, fieldLabel, fieldTextarea, formCard, formGrid, formMsgErr, formMsgOk, honeypot } from "@/lib/ui";

const initial: FormState = { status: "idle", message: "" };

type Option = { value: string; label: string };

type Props = {
  locale: Locale;
  labels: Dict["testimonials"];
  countries: Option[];
  plans: Option[];
  /** Plan preselected in the list (plan pages). */
  planId?: string;
};

/** "Write a review" button that opens the form. Reviews are moderated in the Studio before they show. */
export function CommentForm({ locale, labels, countries, plans, planId }: Props) {
  const [state, action, pending] = useActionState(createComment, initial);

  if (state.status === "success") {
    return (
      <p className={formMsgOk} role="status">
        {state.message}
      </p>
    );
  }

  return (
    <details className="group text-center">
      <summary className={`${btnOutline} list-none [&::-webkit-details-marker]:hidden`}>{labels.write}</summary>
      <div className={`${formCard} mt-6 text-left`}>
        <p className="mb-6 text-[0.92rem] leading-[1.7] text-muted">{labels.formNote}</p>
        <form
          action={action}
          // Submitting by hand keeps what was typed if the server returns an error (`action` alone resets the form).
          onSubmit={(e) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            startTransition(() => action(data));
          }}
          className={formGrid}
        >
          <input type="hidden" name="locale" value={locale} />
          <div className={honeypot} aria-hidden>
            <label>
              Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          <fieldset>
            <legend className={fieldLabel}>{labels.stars} *</legend>
            {/* Reversed so that hovering or checking a star also fills the ones before it. */}
            <div className="flex w-max flex-row-reverse">
              {[5, 4, 3, 2, 1].map((n) => (
                <label
                  key={n}
                  className="peer cursor-pointer px-0.5 text-[1.8rem] leading-none text-line-bold peer-hover:text-accent peer-has-checked:text-accent hover:text-accent has-checked:text-accent has-focus-visible:outline-2 has-focus-visible:outline-secondary"
                >
                  <input type="radio" name="stars" value={n} required className="sr-only" aria-label={labels.rating.replace("{n}", String(n))} />
                  <span aria-hidden>★</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label className={fieldLabel} htmlFor="comment-fullname">{labels.fullname} *</label>
            <input className={fieldInput} id="comment-fullname" name="fullname" required autoComplete="name" maxLength={80} />
          </div>
          <div>
            <label className={fieldLabel} htmlFor="comment-country">{labels.country} *</label>
            <select className={fieldInput} id="comment-country" name="country" required defaultValue="">
              <option value="" disabled>{labels.chooseCountry}</option>
              {countries.map((c) => (
                <option key={c.value} value={c.value} className="bg-panel text-fg">{c.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={fieldLabel} htmlFor="comment-plan">{labels.plan}</label>
            <select className={fieldInput} id="comment-plan" name="planId" defaultValue={planId ?? ""}>
              <option value="">{labels.noPlan}</option>
              {plans.map((p) => (
                <option key={p.value} value={p.value} className="bg-panel text-fg">{p.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={fieldLabel} htmlFor="comment-text">{labels.comment} *</label>
            <textarea className={fieldTextarea} id="comment-text" name="comment" required maxLength={1000} />
          </div>

          {state.status === "error" && (
            <p className={formMsgErr} role="alert">
              {state.message}
            </p>
          )}

          <button type="submit" className={`${btnPrimary} mt-1 w-full`} disabled={pending}>
            {pending ? labels.sending : labels.submit}
          </button>
        </form>
      </div>
    </details>
  );
}
