"use client";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { budgets, contactSchema, projectTypes, timelines, type ContactInput } from "@/lib/validations";
import { siteConfig, whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

type Status = { state: "idle" } | { state: "submitting" } | { state: "success" } | { state: "error"; message: string; fallback?: boolean };
type FormValues = Omit<ContactInput, "startedAt">;

const field = "peer h-11 font-[inherit] w-full rounded-lg border border-line bg-surface px-3.5 text-[0.95rem] outline-none transition-colors placeholder:text-muted/70 hover:border-fg/40 focus:border-accent-ink focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-600";

function Field({ id, label, children, error }: { id: string; label: string; children: React.ReactNode; error?: string }) {
  return (
    <div className="relative">
      <label htmlFor={id} className="mb-1.5 block text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">{label}</label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">{error}</p>}
    </div>
  );
}

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

async function relayToInbox(v: { fullName: string; email: string; phone: string; projectType: string; budget: string; location: string; timeline: string; message: string }, type: string): Promise<boolean> {
  if (!WEB3FORMS_KEY) {
    console.error("[contact] NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY is not set — enquiry was not emailed. Restart the dev server after editing .env.local.");
    return false;
  }
  try {
    // FormData keeps this a simple CORS request (no preflight), which is what Web3Forms expects from browsers.
    const fd = new FormData();
    const fields: Record<string, string> = {
      access_key: WEB3FORMS_KEY, subject: `New ${type} request — ${v.fullName}`, from_name: "The Fine Arch website",
      name: v.fullName, email: v.email, phone: v.phone, project_type: v.projectType, budget: v.budget, location: v.location, timeline: v.timeline, message: v.message,
    };
    for (const [k, val] of Object.entries(fields)) fd.append(k, val);
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: fd, headers: { Accept: "application/json" } });
    const j = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
    if (!res.ok || !j.success) console.error("[contact] Web3Forms did not accept the enquiry:", res.status, j.message);
    return res.ok && Boolean(j.success);
  } catch (e) {
    console.error("[contact] Could not reach Web3Forms (blocked by browser, ad-blocker or network):", e);
    return false;
  }
}

export function ContactForm() {
  const startedAt = useRef(0);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const {
    register, handleSubmit, setError, setValue, control, reset,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(contactSchema.omit({ startedAt: true })), defaultValues: { inquiryType: "contact", website: "" }, mode: "onTouched" });
  const type = useWatch({ control, name: "inquiryType" });

  useEffect(() => {
    startedAt.current = Date.now();
    if (window.location.hash === "#consultation") setValue("inquiryType", "consultation");
    const onHash = () => setValue("inquiryType", window.location.hash === "#consultation" ? "consultation" : "contact");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [setValue]);

  async function onSubmit(values: FormValues) {
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...values, startedAt: startedAt.current }) });
      const body = (await res.json().catch(() => ({}))) as { error?: string; fieldErrors?: Record<string, string[]>; stored?: boolean };
      if (res.ok) {
        // Email the enquiry to the studio inbox via Web3Forms (browser-only on the free plan).
        const emailed = await relayToInbox(values, type);
        if (!emailed && !body.stored) {
          setStatus({ state: "error", message: "We couldn't send your message. Please try again or contact us directly.", fallback: true });
          return;
        }
        setStatus({ state: "success" }); reset(); return;
      }
      if (body.fieldErrors) for (const [k, v] of Object.entries(body.fieldErrors)) setError(k as keyof FormValues, { message: v[0] });
      setStatus({ state: "error", message: body.error ?? "Something went wrong. Please try again.", fallback: res.status === 503 });
    } catch {
      setStatus({ state: "error", message: "Network error. Please check your connection and try again.", fallback: true });
    }
  }

  if (status.state === "success") {
    return (
      <div role="status" className="flex min-h-[24rem] flex-col items-start justify-center gap-6">
        <CheckCircle2 className="size-10 text-accent-ink" aria-hidden />
        <h3 className="t-h2">Thank you.</h3>
        <p className="t-lead max-w-md text-muted">Your {type === "consultation" ? "consultation request" : "message"} has been received. A member of our team will reply within two working days.</p>
        <button type="button" onClick={() => setStatus({ state: "idle" })} className="link-underline text-sm uppercase tracking-[0.16em]">Send another message</button>
      </div>
    );
  }

  const err = (k: keyof FormValues) => errors[k]?.message as string | undefined;
  const aria = (k: keyof FormValues) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `${k}-error` : undefined }) as const;

  return (
    <form onSubmit={(e) => void handleSubmit(onSubmit)(e)} noValidate className="space-y-6" aria-label="Contact form">
      <fieldset className="flex gap-2" aria-label="Type of request">
        {(["contact", "consultation"] as const).map((t) => (
          <label key={t} className={cn("min-h-11 cursor-pointer rounded-full border px-5 py-3 text-[0.74rem] uppercase tracking-[0.15em] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent", type === t ? "border-fg bg-fg text-bg" : "border-line hover:border-fg")}>
            <input type="radio" value={t} {...register("inquiryType")} className="sr-only" />
            {t === "contact" ? "Project enquiry" : "Book a consultation"}
          </label>
        ))}
      </fieldset>

      {/* Honeypot — hidden from people and assistive tech; bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Website<input type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>

      <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
        <Field id="fullName" label="Full name" error={err("fullName")}><input id="fullName" autoComplete="name" className={field} {...aria("fullName")} {...register("fullName")} /></Field>
        <Field id="email" label="Email" error={err("email")}><input id="email" type="email" autoComplete="email" inputMode="email" className={field} {...aria("email")} {...register("email")} /></Field>
        <Field id="phone" label="Phone number" error={err("phone")}><input id="phone" type="tel" autoComplete="tel" inputMode="tel" className={field} {...aria("phone")} {...register("phone")} /></Field>
        <Field id="location" label="Project location" error={err("location")}><input id="location" autoComplete="off" className={field} {...aria("location")} {...register("location")} /></Field>
        <Field id="projectType" label="Project type" error={err("projectType")}>
          <select id="projectType" defaultValue="" className={field} {...aria("projectType")} {...register("projectType")}>
            <option value="" disabled>Select…</option>{projectTypes.map((o) => <option key={o} value={o} className="text-[#1a1a1a]">{o}</option>)}
          </select>
        </Field>
        <Field id="budget" label="Estimated budget" error={err("budget")}>
          <select id="budget" defaultValue="" className={field} {...aria("budget")} {...register("budget")}>
            <option value="" disabled>Select…</option>{budgets.map((o) => <option key={o} value={o} className="text-[#1a1a1a]">{o}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="timeline" label="Expected timeline" error={err("timeline")}>
            <select id="timeline" defaultValue="" className={field} {...aria("timeline")} {...register("timeline")}>
              <option value="" disabled>Select…</option>{timelines.map((o) => <option key={o} value={o} className="text-[#1a1a1a]">{o}</option>)}
            </select>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="Project description" error={err("message")}><textarea id="message" rows={4} className={cn(field, "h-auto min-h-28 resize-y py-2.5")} {...aria("message")} {...register("message")} /></Field>
        </div>
      </div>

      {status.state === "error" && (
        <div role="alert" className="flex gap-3 border border-red-600/40 bg-red-600/5 p-4 text-sm">
          <AlertCircle className="mt-0.5 size-4 shrink-0 text-red-600" aria-hidden />
          <div>
            <p>{status.message}</p>
            {status.fallback && (
              <p className="mt-2 text-muted">You can also reach us at <a className="underline" href={`mailto:${siteConfig.contact.email}`}>{siteConfig.contact.email}</a> or via <a className="underline" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-6">
        <Button type="submit" disabled={status.state === "submitting"} icon={status.state !== "submitting"}>
          {status.state === "submitting" ? <span className="inline-flex items-center gap-2"><Loader2 className="size-4 animate-spin" aria-hidden /> Sending…</span> : type === "consultation" ? "Request consultation" : "Send message"}
        </Button>
        <p className="max-w-xs text-xs text-muted">By submitting you agree to be contacted about your project. We never share your details.</p>
      </div>
    </form>
  );
}
