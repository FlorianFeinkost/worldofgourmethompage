"use client";

import { FormEvent, useState } from "react";

const allowedPostcodes = new Set([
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

// Telefonnummer im internationalen Format:
// ohne Pluszeichen, ohne Leerzeichen, ohne Klammern, ohne fuehrende Null.
const whatsappNumber = "4917641711194";
const whatsappMessage = "Guten Tag, ich habe eine Frage zu World of Gourmet.";

type Result = {
  type: "success" | "error" | "hint";
  message: string;
  subline?: string;
};

export function PlzChecker() {
  const [postcode, setPostcode] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  function checkPostcode(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    if (!/^[0-9]{5}$/.test(postcode)) {
      setResult({
        type: "hint",
        message: "Bitte geben Sie eine gueltige 5-stellige Postleitzahl ein."
      });
      return;
    }

    if (allowedPostcodes.has(postcode)) {
      setResult({
        type: "success",
        message: "Ja - Ihre Postleitzahl liegt in unserem Regionalgebiet.",
        subline:
          "Ab 150 EUR Bestellwert liefern wir mit unserer eigenen Kuehlfahrzeugflotte."
      });
      return;
    }

    setResult({
      type: "error",
      message: "Diese Postleitzahl liegt aktuell ausserhalb unseres Regional-Liefergebiets.",
      subline: "Eine Abholung im Lager ist nach Absprache weiterhin moeglich."
    });
  }

  const resultClassName = result
    ? {
        success: "border-[#8ba631]/45 bg-[#8ba631]/12 text-white",
        error: "border-[#b27969]/35 bg-[#7a392f]/18 text-white",
        hint: "border-white/18 bg-white/[0.045] text-white"
      }[result.type]
    : "";

  return (
    <section className="border-t border-white/10 bg-[#171817] px-5 py-16 text-white md:px-8 md:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-[#a2bd45]">
            Liefergebiet
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight text-white md:text-6xl">
            PLZ pruefen und regionale Lieferung planen
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70 md:text-lg">
            Der Check basiert auf unserem festen Regionalgebiet. Geben Sie Ihre
            Postleitzahl ein und sehen Sie sofort, ob eine gekuehlte Lieferung ab
            150 EUR Bestellwert moeglich ist.
          </p>
          <div className="mt-8 grid gap-3 border-y border-white/10 py-5 text-sm font-medium text-white/68 sm:grid-cols-2">
            <p>Eigene Kuehlfahrzeugflotte</p>
            <p>Planbare Uebergabe</p>
            <p>Abholung weiterhin moeglich</p>
            <p>Fuer Events, Firmen und Gastronomie</p>
          </div>
        </div>

        <div className="wog-panel p-7 md:p-10">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#a2bd45]">
            World of Gourmet Regional
          </p>
          <h2 className="font-serif text-3xl font-semibold leading-tight text-white md:text-5xl">
            Pruefen Sie Ihr Liefergebiet
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/68 md:text-lg">
            Geben Sie Ihre 5-stellige Postleitzahl ein und erfahren Sie sofort, ob eine
            regionale Lieferung mit unserer eigenen Kuehlfahrzeugflotte moeglich ist.
          </p>

          <form className="mt-8 grid gap-3" onSubmit={checkPostcode} noValidate>
            <label className="text-sm font-bold text-white" htmlFor="regional-postcode">
              Postleitzahl
            </label>
            <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
              <input
                id="regional-postcode"
                value={postcode}
                onChange={(event) => {
                  setPostcode(event.target.value.replace(/\D/g, "").slice(0, 5));
                }}
                type="text"
                inputMode="numeric"
                autoComplete="postal-code"
                maxLength={5}
                placeholder="z. B. 63739"
                aria-describedby="regional-postcode-result"
                className="min-h-13 w-full rounded-[8px] border border-white/15 bg-white px-4 text-lg text-[#171817] outline-none transition placeholder:text-[#171817]/42 focus:border-[#a2bd45] focus:ring-4 focus:ring-[#8ba631]/20"
              />
              <button
                type="submit"
                className="wog-btn wog-btn-primary min-h-13 font-bold sm:min-w-40"
              >
                Jetzt pruefen
              </button>
            </div>
          </form>

          <div
            id="regional-postcode-result"
            role="status"
            aria-live="polite"
            className={`mt-6 rounded-[12px] border p-5 text-sm font-semibold leading-7 ${
              result ? resultClassName : "hidden"
            }`}
          >
            {result ? (
              <>
                <p>{result.message}</p>
                {result.subline ? <p>{result.subline}</p> : null}
                {result.type === "success" ? (
                  <>
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      <a
                        href="/regional/kontakt"
                        className="wog-btn wog-btn-primary font-bold"
                      >
                        Kontakt aufnehmen
                      </a>
                      <a
                        href="https://worldofgourmet.de"
                        className="wog-btn wog-btn-secondary font-bold"
                      >
                        Shop besuchen
                      </a>
                    </div>

                    <div className="wog-paper-panel mt-6 p-6 text-[#1b1d19]">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#6d7b2f]">
                        World of Gourmet WhatsApp
                      </p>
                      <h3 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#161714]">
                        Direkt per WhatsApp anfragen
                      </h3>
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
                  </>
                ) : null}
              </>
            ) : null}
          </div>
        </div>
      </div>

      {result?.type === "success" ? (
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
