"use client";

import { useActionState, useEffect } from "react";
import { createOrder, type FormState } from "@/app/actions";
import type { Dict, Locale } from "@/lib/i18n";
import { IconChat, IconWhatsApp } from "@/components/Icons";
import { PhoneField } from "@/components/PhoneField";
import { btnOutline, btnPrimary, fieldInput, fieldLabel, formCard, formGrid, formMsgErr, formMsgOk, honeypot } from "@/lib/ui";

type OrderState = FormState & { waOrderHref?: string };

const initial: OrderState = { status: "idle", message: "" };

type Props = {
  planId: string;
  planTitle: string;
  /** Generic "message us" link (pre-filled with the plan). */
  whatsappHref?: string | null;
  /** Bare wa.me link; the order summary is appended as `?text=` after a successful order. */
  whatsappBase?: string | null;
  locale: Locale;
  labels: Dict["order"];
};

export function OrderForm({ planId, planTitle, whatsappHref, whatsappBase, locale, labels }: Props) {
  const ui = { order: labels };
  const [state, action, pending] = useActionState(async (prev: OrderState, form: FormData): Promise<OrderState> => {
    const res = await createOrder(prev, form);
    if (res.status !== "success" || !whatsappBase) return res;
    // Same details the order stored in Sanity: full name, email and the plan title.
    const text = labels.waMessage
      .replace("{plan}", planTitle)
      .replace("{name}", String(form.get("fullname") ?? "").trim())
      .replace("{email}", String(form.get("email") ?? "").trim());
    return { ...res, waOrderHref: `${whatsappBase}?text=${encodeURIComponent(text)}` };
  }, initial);

  // Open WhatsApp with the order summary once the order is saved. Browsers may block this
  // pop-up (it follows an async request), so the success message also shows a button for it.
  useEffect(() => {
    if (state.waOrderHref) window.open(state.waOrderHref, "_blank", "noopener,noreferrer");
  }, [state.waOrderHref]);

  return (
    <div className={formCard}>
      <h2 className="mb-2 text-[1.35rem] font-semibold tracking-[-0.02em] text-heading">{ui.order.title}</h2>
      <p className="mb-7 text-[0.92rem] leading-[1.7] text-muted">{ui.order.sub}</p>

      {state.status === "success" ? (
        <div className={formMsgOk} role="status">
          {state.message}
          {state.waOrderHref ? (
            <a href={state.waOrderHref} className={`${btnPrimary} mt-4 w-full`} target="_blank" rel="noopener noreferrer">
              <IconWhatsApp size={18} /> {ui.order.waSend}
            </a>
          ) : whatsappHref && (
            <>
              {" "}
              <a href={whatsappHref} className="font-semibold text-heading underline decoration-secondary/40 underline-offset-4 hover:decoration-secondary" target="_blank" rel="noopener noreferrer">
                {ui.order.whatsapp} →
              </a>
            </>
          )}
        </div>
      ) : (
        <form action={action} className={formGrid}>
          <input type="hidden" name="planId" value={planId} />
          <input type="hidden" name="locale" value={locale} />
          <div className={honeypot} aria-hidden>
            <label>
              Website <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <div>
            <label className={fieldLabel} htmlFor="order-fullname">{ui.order.fullname} *</label>
            <input className={fieldInput} id="order-fullname" name="fullname" required autoComplete="name" maxLength={200} />
          </div>
          <PhoneField id="order-phone" label={ui.order.phone} codeLabel={ui.order.phoneCode} />
          <div>
            <label className={fieldLabel} htmlFor="order-email">{ui.order.email} *</label>
            <input className={fieldInput} id="order-email" name="email" type="email" required autoComplete="email" maxLength={200} />
          </div>

          {state.status === "error" && (
            <p className={formMsgErr} role="alert">
              {state.message}
            </p>
          )}

          <button type="submit" className={`${btnPrimary} mt-1 w-full`} disabled={pending}>
            {pending ? ui.order.sending : ui.order.submit}
          </button>
          {whatsappHref && (
            <a href={whatsappHref} className={`${btnOutline} w-full`} target="_blank" rel="noopener noreferrer">
              <IconChat size={17} /> {ui.order.whatsapp}
            </a>
          )}
        </form>
      )}
    </div>
  );
}
