"use client";

import { FormEvent, KeyboardEvent, useState } from "react";

const successMessage =
  "Vielen Dank. Ihre Anfrage wurde erfolgreich uebermittelt. Wir melden uns schnellstmoeglich bei Ihnen.";
const generalErrorMessage =
  "Die Anfrage konnte aktuell nicht versendet werden. Bitte versuchen Sie es erneut.";

// Telefonnummer im internationalen Format:
// ohne Pluszeichen, ohne Leerzeichen, ohne Klammern, ohne fuehrende Null.
const whatsappNumber = "4917641711194";
const whatsappMessage = "Guten Tag, ich habe eine Frage zu World of Gourmet.";

// Die Freigabe folgt hier bewusst derselben Regional-PLZ-Logik wie auf der Seite.
const eligiblePostcodes = new Set([
  "63739",
  "63741",
  "63743",
  "63801",
  "63808",
  "63811",
  "63814",
  "63856",
  "63862",
  "63864",
  "63867",
  "63762",
  "63768",
  "63773",
  "63755",
  "63776",
  "63791",
  "63796",
  "63840"
]);

type FormErrors = {
  name?: string;
  postcode?: string;
  message?: string;
};

type FormStatus = {
  type: "success" | "error";
  message: string;
} | null;

export function RegionalContactForm() {
  const [name, setName] = useState("");
  const [postcode, setPostcode] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>(null);
  const [isSending, setIsSending] = useState(false);

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
  const showWhatsapp = eligiblePostcodes.has(postcode);

  function validate() {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name = "Bitte geben Sie Ihren Namen ein.";
    }

    if (!postcode.trim()) {
      nextErrors.postcode = "Bitte geben Sie Ihre Postleitzahl ein.";
    } else if (!/^[0-9]{5}$/.test(postcode)) {
      nextErrors.postcode = "Bitte geben Sie eine gueltige 5-stellige Postleitzahl ein.";
    }

    if (!message.trim()) {
      nextErrors.message = "Bitte geben Sie Ihre Anfrage ein.";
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
      const response = await fetch("/api/regional-contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          plz: postcode,
          message: message.trim()
        })
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setName("");
      setPostcode("");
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
    <section className="border-t border-white/10 bg-[#171817] px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[0.88fr_1.12fr]">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#a2bd45]">
            Anfrage
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-white md:text-6xl">
            Regional anfragen
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70 md:text-lg">
            Sie moechten pruefen, ob eine regionale Belieferung moeglich ist oder haben Fragen
            zu Abholung, Liefergebiet oder Ablauf? Senden Sie uns Ihre Anfrage direkt ueber
            das Formular.
          </p>
          <div className="mt-8 grid gap-3 border-y border-white/10 py-5 text-sm font-medium text-white/68 sm:grid-cols-2">
            <p>Liefergebiet und PLZ klaeren</p>
            <p>Abholung abstimmen</p>
            <p>Eventbedarf planen</p>
            <p>Gastronomiebedarf anfragen</p>
          </div>
        </div>

        <form
          className="wog-panel p-7 md:p-10"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-[1fr_180px]">
            <div>
              <label className="text-sm font-bold text-white" htmlFor="regional-contact-name">
                Name
              </label>
              <input
                id="regional-contact-name"
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setStatus(null);
                }}
                onBlur={validate}
                type="text"
                autoComplete="name"
                className={`mt-2 min-h-13 w-full rounded-[10px] border bg-white px-4 text-base text-[#171817] outline-none transition placeholder:text-[#171817]/42 focus:border-[#a2bd45] focus:ring-4 focus:ring-[#8ba631]/20 ${
                  errors.name ? "border-[#b27969]" : "border-white/15"
                }`}
              />
              <p className="mt-2 min-h-5 text-xs font-medium text-[#e4aa9d]">{errors.name}</p>
            </div>

            <div>
              <label className="text-sm font-bold text-white" htmlFor="regional-contact-postcode">
                PLZ
              </label>
              <input
                id="regional-contact-postcode"
                value={postcode}
                onChange={(event) => {
                  setPostcode(event.target.value.replace(/\D/g, "").slice(0, 5));
                  setStatus(null);
                }}
                onBlur={validate}
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                className={`mt-2 min-h-13 w-full rounded-[10px] border bg-white px-4 text-base text-[#171817] outline-none transition placeholder:text-[#171817]/42 focus:border-[#a2bd45] focus:ring-4 focus:ring-[#8ba631]/20 ${
                  errors.postcode ? "border-[#b27969]" : "border-white/15"
                }`}
              />
              <p className="mt-2 min-h-5 text-xs font-medium text-[#e4aa9d]">
                {errors.postcode}
              </p>
            </div>
          </div>

          <div className="mt-3">
            <label className="text-sm font-bold text-white" htmlFor="regional-contact-message">
              Anfragetext
            </label>
            <textarea
              id="regional-contact-message"
              value={message}
              onChange={(event) => {
                setMessage(event.target.value);
                setStatus(null);
              }}
              onBlur={validate}
              onKeyDown={handleMessageKeyDown}
              className={`mt-2 min-h-40 w-full resize-y rounded-[10px] border bg-white px-4 py-4 text-base leading-7 text-[#171817] outline-none transition placeholder:text-[#171817]/42 focus:border-[#a2bd45] focus:ring-4 focus:ring-[#8ba631]/20 ${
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

          {showWhatsapp ? (
            <div className="wog-paper-panel mt-6 p-6 text-[#1b1d19]">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d7b2f]">
                World of Gourmet WhatsApp
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#161714]">
                Direkt per WhatsApp anfragen
              </h2>
              <p className="mt-4 text-base leading-7 text-[#585c53]">
                Sie haben eine kurze Frage zu Lieferung, Abholung oder Verfuegbarkeit?
                Schreiben Sie uns direkt per WhatsApp.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wog-btn wog-btn-primary gap-3 font-bold"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-[18px] w-[18px] shrink-0 fill-current"
                  >
                    <path d="M12 2a10 10 0 0 0-8.74 14.86L2 22l5.3-1.22A10 10 0 1 0 12 2Zm0 18.18a8.16 8.16 0 0 1-4.15-1.13l-.3-.18-3.14.72.76-3.05-.2-.31A8.18 8.18 0 1 1 12 20.18Zm4.49-6.1c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.57.12-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.88-.21-.5-.42-.43-.57-.44h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09 0 1.24.9 2.43 1.02 2.6.12.17 1.76 2.68 4.26 3.76.6.26 1.06.42 1.43.54.6.19 1.14.16 1.57.1.48-.07 1.48-.61 1.69-1.2.21-.6.21-1.11.15-1.21-.06-.1-.23-.17-.48-.29Z" />
                  </svg>
                  WhatsApp-Chat starten
                </a>
                <span className="text-sm leading-6 text-[#666b60]">
                  Der Chat oeffnet sich direkt in WhatsApp oder WhatsApp Web.
                </span>
              </div>
            </div>
          ) : null}
        </form>
      </div>

      {showWhatsapp ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp-Chat starten"
          title="WhatsApp-Chat starten"
          className="fixed bottom-4 right-4 z-30 inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#171817]/10 bg-[#171817] text-white shadow-[0_16px_36px_rgba(23,24,23,0.22)] transition hover:bg-[#2a2c28] sm:bottom-5 sm:right-5"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[22px] w-[22px] fill-current">
            <path d="M12 2a10 10 0 0 0-8.74 14.86L2 22l5.3-1.22A10 10 0 1 0 12 2Zm0 18.18a8.16 8.16 0 0 1-4.15-1.13l-.3-.18-3.14.72.76-3.05-.2-.31A8.18 8.18 0 1 1 12 20.18Zm4.49-6.1c-.25-.12-1.48-.73-1.71-.81-.23-.08-.4-.12-.57.12-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.24-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.57-1.37-.78-1.88-.21-.5-.42-.43-.57-.44h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09 0 1.24.9 2.43 1.02 2.6.12.17 1.76 2.68 4.26 3.76.6.26 1.06.42 1.43.54.6.19 1.14.16 1.57.1.48-.07 1.48-.61 1.69-1.2.21-.6.21-1.11.15-1.21-.06-.1-.23-.17-.48-.29Z" />
          </svg>
        </a>
      ) : null}
    </section>
  );
}
