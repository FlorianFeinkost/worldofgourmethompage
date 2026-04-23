"use client";

import { FormEvent, KeyboardEvent, useState } from "react";

const successMessage =
  "Vielen Dank. Ihre Anfrage wurde erfolgreich uebermittelt. Wir melden uns schnellstmoeglich bei Ihnen.";
const generalErrorMessage =
  "Die Anfrage konnte aktuell nicht versendet werden. Bitte versuchen Sie es erneut.";

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type FormStatus = {
  type: "success" | "error";
  message: string;
} | null;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>(null);
  const [isSending, setIsSending] = useState(false);

  function validate() {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Bitte geben Sie Ihren Namen ein.";
    }

    if (!email.trim()) {
      nextErrors.email = "Bitte geben Sie Ihre E-Mail-Adresse ein.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Bitte geben Sie eine gueltige E-Mail-Adresse ein.";
    }

    if (!message.trim()) {
      nextErrors.message = "Bitte geben Sie Ihre Nachricht ein.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);

    if (!validate()) {
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim()
        })
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
      setStatus({
        type: "success",
        message: successMessage
      });
    } catch {
      setStatus({
        type: "error",
        message: generalErrorMessage
      });
    } finally {
      setIsSending(false);
    }
  }

  function handleMessageKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.stopPropagation();
    }
  }

  return (
    <section className="border-t border-[#8ba631]/70 bg-gourmet-black px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.88fr_1.12fr]">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#a2bd45]">
            Kontakt
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-gourmet-paper md:text-6xl">
            Allgemeine Anfrage
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-gourmet-muted md:text-lg">
            Sie haben Fragen zu Sortiment, Verwendung, Einkauf oder zum Ablauf im Shop?
            Schreiben Sie uns direkt. Wir melden uns schnellstmoeglich zurueck.
          </p>
          <div className="mt-8 grid gap-3 border-y border-white/10 py-5 text-sm font-medium text-white/68 sm:grid-cols-2">
            <p>Fragen vor der Bestellung</p>
            <p>Sortiment und Orientierung</p>
            <p>Allgemeine Anliegen</p>
            <p>Direkter Kontakt zum Shop</p>
          </div>
        </div>

        <form
          className="wog-panel p-7 md:p-10"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-bold text-white" htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setStatus(null);
                }}
                onBlur={validate}
                type="text"
                autoComplete="name"
                className={`mt-2 min-h-13 w-full rounded-[10px] border bg-white px-4 text-base text-[#171817] outline-none transition focus:border-[#a2bd45] focus:ring-4 focus:ring-[#8ba631]/20 ${
                  errors.name ? "border-[#b27969]" : "border-white/15"
                }`}
              />
              <p className="mt-2 min-h-5 text-xs font-medium text-[#e4aa9d]">{errors.name}</p>
            </div>

            <div>
              <label className="text-sm font-bold text-white" htmlFor="contact-email">
                E-Mail
              </label>
              <input
                id="contact-email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setStatus(null);
                }}
                onBlur={validate}
                type="email"
                autoComplete="email"
                className={`mt-2 min-h-13 w-full rounded-[10px] border bg-white px-4 text-base text-[#171817] outline-none transition focus:border-[#a2bd45] focus:ring-4 focus:ring-[#8ba631]/20 ${
                  errors.email ? "border-[#b27969]" : "border-white/15"
                }`}
              />
              <p className="mt-2 min-h-5 text-xs font-medium text-[#e4aa9d]">{errors.email}</p>
            </div>
          </div>

          <div className="mt-3">
            <label className="text-sm font-bold text-white" htmlFor="contact-message">
              Nachricht
            </label>
            <textarea
              id="contact-message"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                setStatus(null);
              }}
              onBlur={validate}
              onKeyDown={handleMessageKeyDown}
              className={`mt-2 min-h-40 w-full resize-y rounded-[10px] border bg-white px-4 py-4 text-base leading-7 text-[#171817] outline-none transition focus:border-[#a2bd45] focus:ring-4 focus:ring-[#8ba631]/20 ${
                errors.message ? "border-[#b27969]" : "border-white/15"
              }`}
            />
            <p className="mt-2 min-h-5 text-xs font-medium text-[#e4aa9d]">{errors.message}</p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
            <button
              type="submit"
              disabled={isSending}
              className="wog-btn wog-btn-primary min-h-13 px-7 font-bold disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSending ? "Wird gesendet..." : "Anfrage senden"}
            </button>

            {status ? (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-[12px] border p-4 text-sm font-semibold leading-6 ${
                  status.type === "success"
                    ? "border-[#8ba631]/45 bg-[#8ba631]/12 text-white"
                    : "border-[#b27969]/35 bg-[#7a392f]/18 text-white"
                }`}
              >
                {status.message}
              </div>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
