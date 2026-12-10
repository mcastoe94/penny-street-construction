"use client";

import { useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { ButtonLink } from "@/components/site/ButtonLink";
import { COMPANY } from "@/lib/company";
import { submitEstimateRequest } from "@/lib/web3forms";

type FormError = {
  message: string;
  fallback: boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function fieldValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<FormError | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (pending) return;

    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = fieldValue(formData, "name");
    const email = fieldValue(formData, "email");
    const phone = fieldValue(formData, "phone");
    const message = fieldValue(formData, "message");
    const botcheck = formData.get("botcheck") != null;

    if (!name || !email || !message) {
      setError({
        message: "Please fill in your name, email, and project details.",
        fallback: false,
      });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setError({
        message: "Please enter a valid email address so we can reply.",
        fallback: false,
      });
      return;
    }

    setPending(true);

    try {
      const result = await submitEstimateRequest({
        name,
        email,
        phone,
        message,
        botcheck,
      });

      if (!result.success) {
        console.error("Web3Forms error:", result.message);
        setError({
          message: "We couldn't send your request.",
          fallback: true,
        });
        return;
      }

      window.dataLayer = window.dataLayer ?? [];
      sendGAEvent("event", "generate_lead", {
        form_name: "request_free_estimate",
        method: "web3forms",
      });
      setSent(true);
      form.reset();
    } catch (err) {
      console.error("Estimate form error:", err);
      setError({
        message: "We couldn't send your request.",
        fallback: true,
      });
    } finally {
      setPending(false);
    }
  }

  if (sent) {
    return (
      <div className="border border-bronze/30 bg-charcoal p-10 text-center" role="status">
        <p className="font-serif text-2xl text-white">Thank you — we&apos;ll be in touch soon.</p>
        <button
          type="button"
          className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-bronze"
          onClick={() => setSent(false)}
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="border border-bronze/30 bg-charcoal p-7 sm:p-9" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
            Name
          </span>
          <input
            required
            name="name"
            disabled={pending}
            className="mt-2 w-full rounded-md border border-white/15 bg-black/40 px-4 py-3.5 text-white outline-none focus:border-bronze disabled:opacity-60"
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
            Phone
          </span>
          <input
            name="phone"
            type="tel"
            disabled={pending}
            className="mt-2 w-full rounded-md border border-white/15 bg-black/40 px-4 py-3.5 text-white outline-none focus:border-bronze disabled:opacity-60"
          />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
          Email
        </span>
        <input
          required
          name="email"
          type="email"
          disabled={pending}
          className="mt-2 w-full rounded-md border border-white/15 bg-black/40 px-4 py-3.5 text-white outline-none focus:border-bronze disabled:opacity-60"
        />
      </label>
      <label className="mt-5 block">
        <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">
          Project details
        </span>
        <textarea
          required
          name="message"
          rows={5}
          disabled={pending}
          className="mt-2 w-full resize-y rounded-md border border-white/15 bg-black/40 px-4 py-3.5 text-white outline-none focus:border-bronze disabled:opacity-60"
        />
      </label>
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        style={{ display: "none" }}
      />
      {error ? (
        <p className="mt-4 text-sm text-red-400" role="alert">
          {error.message}
          {error.fallback ? (
            <>
              {" "}
              Please call{" "}
              <a href={`tel:${COMPANY.phoneTel}`} className="font-medium text-bronze hover:underline">
                {COMPANY.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${COMPANY.email}`} className="font-medium text-bronze hover:underline">
                {COMPANY.email}
              </a>
              .
            </>
          ) : null}
        </p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        aria-busy={pending}
        className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-md bg-bronze px-6 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-bronze-dark disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Sending…" : "Request a Free Estimate"}
      </button>
      <p className="mt-4 text-sm text-white/55">
        Prefer to talk?{" "}
        <a href={`tel:${COMPANY.phoneTel}`} className="text-bronze hover:underline">
          Call {COMPANY.phoneDisplay}
        </a>
      </p>
    </form>
  );
}

export function ContactAside() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze">Call or text</p>
        <a
          href={`tel:${COMPANY.phoneTel}`}
          className="mt-2 block font-serif text-3xl text-white transition hover:text-bronze"
        >
          {COMPANY.phoneDisplay}
        </a>
      </div>
      <dl className="space-y-6 border border-bronze/25 bg-charcoal p-6">
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Owner</dt>
          <dd className="mt-1 text-white">{COMPANY.owner}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Company</dt>
          <dd className="mt-1 text-white">{COMPANY.legalName}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${COMPANY.email}`} className="text-white hover:text-bronze">
              {COMPANY.email}
            </a>
          </dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">
            Service area
          </dt>
          <dd className="mt-1 text-white">{COMPANY.serviceArea}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">Hours</dt>
          <dd className="mt-1 text-white">{COMPANY.hours}</dd>
        </div>
        <div>
          <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/45">License</dt>
          <dd className="mt-1 text-white">{COMPANY.licenseFull}</dd>
        </div>
      </dl>
      <ButtonLink href={`tel:${COMPANY.phoneTel}`} className="w-full">
        Call Now
      </ButtonLink>
    </div>
  );
}
