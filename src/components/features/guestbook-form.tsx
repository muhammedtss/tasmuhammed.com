"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowRight, Loader2 } from "lucide-react";
import { createGuestbookEntry } from "@/lib/actions";
import { useI18n } from "@/components/i18n/locale-provider";

type State = { status: "idle" | "sent" | "error" };

function Submit({ label, pending: pendingLabel }: { label: string; pending: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className="btn btn-solid w-full justify-center disabled:opacity-70">
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> {pendingLabel}
        </>
      ) : (
        <>
          {label} <ArrowRight className="h-4 w-4" />
        </>
      )}
    </button>
  );
}

export function GuestbookForm() {
  const { t } = useI18n();
  const [state, action] = useActionState<State, FormData>(async (_prev, formData) => {
    try {
      const res = await createGuestbookEntry(formData);
      return { status: res && "error" in res ? "error" : "sent" };
    } catch {
      return { status: "error" };
    }
  }, { status: "idle" });

  return (
    <div className="border-2 border-bone p-6 md:p-8" style={{ boxShadow: "8px 8px 0 0 hsl(var(--shade))" }}>
      <h2 className="display text-5xl">{t.guestbook.formTitle}</h2>
      <p className="mt-3 text-sm text-ash">{t.guestbook.formHint}</p>

      {/* Remount the form after a successful send so the fields clear. */}
      <form key={state.status === "sent" ? "sent" : "form"} action={action} className="mt-8 space-y-4">
        <label className="block">
          <span className="label text-ash">{t.guestbook.name}</span>
          <input name="author" required maxLength={40} autoComplete="nickname" className="field mt-2" />
        </label>
        <label className="block">
          <span className="label text-ash">{t.guestbook.message}</span>
          <textarea name="content" required maxLength={500} rows={5} className="field mt-2 resize-y" />
        </label>
        <Submit label={t.guestbook.submit} pending={t.guestbook.sending} />
        <p role="status" aria-live="polite" className="min-h-5 text-sm">
          {state.status === "sent" && <span className="text-bone">{t.guestbook.sent}</span>}
          {state.status === "error" && <span className="text-signal">{t.guestbook.error}</span>}
        </p>
      </form>
    </div>
  );
}
