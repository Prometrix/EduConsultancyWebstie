"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { courses } from "@/content/courses";
import { colleges } from "@/content/colleges";
import { site } from "@/content/site";
import { submitEnquiry, type EnquiryState } from "@/lib/enquiry";

const initial: EnquiryState = { status: "idle" };

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1.5">
      <span className="text-[1rem] font-medium text-ink">{label}</span>
      {children}
      {hint && !error ? <span className="text-[0.9375rem] text-muted">{hint}</span> : null}
      {error ? (
        <span role="alert" className="text-[0.9375rem] text-alert">
          {error}
        </span>
      ) : null}
    </label>
  );
}

const inputClass =
  "border border-rule bg-white px-3.5 py-2.5 text-[1rem] text-body placeholder:text-faint";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="bg-ink px-6 py-3 font-medium text-white hover:bg-graphite disabled:opacity-60"
    >
      {pending ? "Sending..." : "Request a callback"}
    </button>
  );
}

export function EnquiryForm({ compact = false }: { compact?: boolean }) {
  const [state, action] = useActionState(submitEnquiry, initial);
  const errors = state.status === "error" ? (state.fieldErrors ?? {}) : {};

  if (state.status === "sent") {
    return (
      <div className="border border-rule bg-white p-7">
        <h3 className="text-xl">We have your request</h3>
        <p className="measure mt-3 text-body">
          A counsellor will call you back
          {site.hours.weekdays ? ` during office hours, ${site.hours.weekdays}` : ""}. Your
          reference is <span className="font-medium text-ink">{state.reference}</span> &mdash;
          quote it if you call us first.
        </p>
        <p className="mt-4 text-[1rem] text-muted">
          In a hurry?{" "}
          <a
            href={`tel:${site.phones[0].tel}`}
            className="font-medium text-ink underline decoration-rule decoration-2 hover:decoration-ink"
          >
            Call {site.phones[0].display}
          </a>
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-5">
      {state.status === "error" ? (
        <p role="alert" className="bg-[#f6e9e9] px-4 py-3 text-[1rem] text-alert">
          {state.message}
        </p>
      ) : null}

      <div className={compact ? "grid gap-5" : "grid gap-5 sm:grid-cols-2"}>
        <Field label="Student's full name" error={errors.name}>
          <input name="name" className={inputClass} autoComplete="name" required />
        </Field>
        <Field label="Phone or WhatsApp" error={errors.phone} hint="We call back, we do not text blindly.">
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            className={inputClass}
            autoComplete="tel"
            placeholder="+91"
            required
          />
        </Field>
      </div>

      <Field label="Email (optional)" error={errors.email}>
        <input name="email" type="email" className={inputClass} autoComplete="email" />
      </Field>

      <fieldset>
        <legend className="text-[1rem] font-medium text-ink">Which admission year?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {[
            { v: "current", l: `${site.admissionSession} intake` },
            { v: "next", l: `${Number(site.admissionSession) + 1} intake` },
            { v: "undecided", l: "Still deciding" },
          ].map((o) => (
            <label
              key={o.v}
              className="micro cursor-pointer border border-rule bg-white px-4 py-2 has-checked:border-ink has-checked:bg-ink has-checked:text-white"
            >
              <input type="radio" name="intake" value={o.v} className="sr-only" required />
              {o.l}
            </label>
          ))}
        </div>
        {errors.intake ? (
          <p role="alert" className="mt-2 text-[0.9375rem] text-alert">
            {errors.intake}
          </p>
        ) : null}
      </fieldset>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Applying for" error={errors.level}>
          <select name="level" className={inputClass} defaultValue="" required>
            <option value="" disabled>
              Choose one
            </option>
            <option value="ug">Undergraduate</option>
            <option value="pg">Postgraduate</option>
            <option value="other">Something else</option>
          </select>
        </Field>

        <Field label="Course or stream">
          <select name="stream" className={inputClass} defaultValue="">
            <option value="">Not decided yet</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
        </Field>
      </div>

      <Field label="Institution you have in mind" hint="Leave it blank and we will suggest a shortlist.">
        <select name="target" className={inputClass} defaultValue="">
          <option value="">No preference yet</option>
          {colleges.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
          <option value="other">Somewhere not listed</option>
        </select>
      </Field>

      <Field label="Anything we should know? (optional)">
        <textarea
          name="message"
          rows={3}
          className={inputClass}
          placeholder="Entrance score, budget, location limits"
        />
      </Field>

      {/* Honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        className="hidden"
      />

      <label className="flex items-start gap-3 text-[1rem]">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-[#f5a524]" required />
        <span className={errors.consent ? "text-alert" : "text-body"}>
          A counsellor may call or message me about this enquiry. I have read the{" "}
          <Link href="/legal/privacy" className="underline decoration-rule decoration-2 hover:decoration-ink">
            privacy notice
          </Link>
          .
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-4">
        <Submit />
        <span className="text-[0.9375rem] text-muted">No fee is payable to send this.</span>
      </div>
    </form>
  );
}
