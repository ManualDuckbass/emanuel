"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { CircleAlert } from "lucide-react";
import { BOOKING_FORM, CONTACT_INFO } from "@/lib/config";

const FIELD = "mt-2 block h-14 w-full rounded-xl border border-white/40 bg-neutral-950 px-4 text-lg text-white [color-scheme:dark] aria-[invalid=true]:border-red-300 focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white";
const SECONDARY_BUTTON = "inline-flex h-12 items-center justify-center rounded-full border border-white px-6 font-bold transition-colors hover:bg-white hover:text-black";

interface Mail {
    subject: string;
    body: string;
}

/** What is missing in a required field, in plain words */
const ERRORS: Record<string, string> = {
    name: "Bitte gib deinen Namen ein.",
    email: "Bitte gib deine E-Mail-Adresse vollständig ein, zum Beispiel name@beispiel.de.",
    place: "Bitte gib den Ort ein.",
};

type Status = "idle" | "sending" | "sent" | "failed";

export function Contact() {
    const [status, setStatus] = useState<Status>("idle");
    const [mail, setMail] = useState<Mail | null>(null);
    const [copied, setCopied] = useState(false);
    const [invalid, setInvalid] = useState<string[]>([]);

    const fieldProps = (name: string) => ({
        required: true,
        "aria-invalid": invalid.includes(name),
        "aria-describedby": invalid.includes(name) ? `booking-${name}-error` : undefined,
        onChange: (e: ChangeEvent<HTMLInputElement>) => {
            if (e.target.validity.valid) setInvalid((names) => names.filter((entry) => entry !== name));
        },
    });

    const error = (name: string) => invalid.includes(name) && (
        <span id={`booking-${name}-error`} className="mt-2 flex items-start gap-2 text-base font-normal text-red-300">
            <CircleAlert aria-hidden="true" className="mt-1 h-4 w-4 shrink-0" />
            {ERRORS[name]}
        </span>
    );

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (status === "sending") return;

        const form = e.currentTarget;
        const missing = Object.keys(ERRORS).filter((name) => {
            const field = form.elements.namedItem(name);
            return field instanceof HTMLInputElement && (!field.validity.valid || !field.value.trim());
        });
        setInvalid(missing);
        if (missing.length > 0) {
            setStatus("idle");
            form.querySelector<HTMLInputElement>(`[name="${missing[0]}"]`)?.focus();
            return;
        }

        const data = new FormData(form);
        const value = (key: string) => String(data.get(key) ?? "").trim();
        const date = value("date") ? value("date").split("-").reverse().join(".") : "noch offen";
        const subject = `Booking-Anfrage: ${value("type")}, ${date}`;
        const fields = {
            Name: value("name"),
            "E-Mail": value("email"),
            Datum: date,
            Ort: value("place"),
            "Art des Events": value("type"),
            Nachricht: value("message") || "keine",
        };

        setStatus("sending");
        setCopied(false);
        try {
            // Form data instead of JSON: the browser then sends it without a CORS preflight request
            const request = new FormData();
            request.append("access_key", BOOKING_FORM.accessKey);
            request.append("subject", subject);
            request.append("from_name", "Manual Duckbass Webseite");
            // Lets Emanuel answer the visitor directly
            request.append("replyto", value("email"));
            Object.entries(fields).forEach(([label, text]) => request.append(label, text));

            const response = await fetch(BOOKING_FORM.endpoint, {
                method: "POST",
                body: request,
                signal: AbortSignal.timeout(20000),
            });
            if (!response.ok) throw new Error(`Booking request failed: ${response.status}`);
            form.reset();
            setStatus("sent");
        } catch {
            // Keep the request usable: the visitor can still send it from their own mailbox
            setMail({ subject, body: Object.entries(fields).map(([label, text]) => `${label}: ${text}`).join("\n") });
            setStatus("failed");
        }
    };

    const mailText = mail ? `An: ${CONTACT_INFO.email}\nBetreff: ${mail.subject}\n\n${mail.body}` : "";
    const gmailUrl = mail
        ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_INFO.email)}&su=${encodeURIComponent(mail.subject)}&body=${encodeURIComponent(mail.body)}`
        : "";

    const copyMail = async () => {
        try {
            await navigator.clipboard.writeText(mailText);
            setCopied(true);
        } catch {
            // Clipboard blocked: select the text so the visitor can copy it by hand
            document.querySelector<HTMLTextAreaElement>("#booking-mail")?.select();
        }
    };

    return (
        <section id="contact" tabIndex={-1} className="focus:outline-none relative bg-black px-4 py-20 text-white md:px-8 md:py-28">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="min-w-0 space-y-6">
                    <h2 className="font-heading text-4xl font-bold uppercase md:text-6xl">Booking</h2>
                    <p className="max-w-md text-lg leading-relaxed text-neutral-400 md:text-xl">
                        Für Clubs, Events und Veranstaltungen in Detmold und Umgebung. Sag kurz, wann und wo, dann melde ich mich bei dir.
                    </p>
                    <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="inline-block max-w-full py-2 text-[clamp(1rem,5.4vw,1.75rem)] font-bold underline decoration-1 underline-offset-8"
                    >
                        {CONTACT_INFO.email}
                    </a>
                </div>

                <form noValidate onSubmit={handleSubmit} className="grid min-w-0 gap-5 font-semibold sm:grid-cols-2">
                    <div className="min-w-0">
                        <label htmlFor="booking-name">Name</label>
                        <input id="booking-name" name="name" {...fieldProps("name")} maxLength={100} autoComplete="name" className={FIELD} />
                        {error("name")}
                    </div>
                    <div className="min-w-0">
                        <label htmlFor="booking-email">E-Mail</label>
                        <input id="booking-email" name="email" type="email" {...fieldProps("email")} maxLength={150} autoComplete="email" className={FIELD} />
                        {error("email")}
                    </div>
                    <label className="min-w-0" htmlFor="booking-date">Datum <span className="font-normal text-neutral-400">(optional)</span>
                        <input id="booking-date" name="date" type="date" className={`${FIELD} appearance-none`} />
                    </label>
                    <div className="min-w-0">
                        <label htmlFor="booking-place">Ort</label>
                        <input id="booking-place" name="place" {...fieldProps("place")} maxLength={100} className={FIELD} />
                        {error("place")}
                    </div>
                    <label className="min-w-0 sm:col-span-2" htmlFor="booking-type">Art des Events
                        <select id="booking-type" name="type" className={FIELD}>
                            <option>Club oder Bar</option>
                            <option>Festival oder Event</option>
                            <option>Private Feier</option>
                            <option>Firmenfeier</option>
                            <option>Etwas anderes</option>
                        </select>
                    </label>
                    <label className="min-w-0 sm:col-span-2" htmlFor="booking-message">Nachricht <span className="font-normal text-neutral-400">(optional)</span>
                        <textarea id="booking-message" name="message" rows={4} maxLength={1000} className={`${FIELD} h-auto py-3`} />
                    </label>
                    <button type="submit" aria-disabled={status === "sending"} className="h-14 rounded-full bg-white px-8 text-lg font-bold text-black transition-colors hover:bg-neutral-200 aria-disabled:opacity-60 sm:col-span-2">
                        {status === "sending" ? "Wird gesendet …" : "Anfrage senden"}
                    </button>

                    <p className="text-sm font-normal text-neutral-400 sm:col-span-2">
                        Deine Angaben werden über den Dienst Web3Forms per E-Mail an mich geschickt. Mehr dazu unter{" "}
                        <a href="/impressum#datenschutz" className="underline hover:text-white">Datenschutz</a>.
                    </p>

                    <div role="status" className="min-w-0 font-normal sm:col-span-2">
                        {status === "sent" && (
                            <p className="text-lg font-bold">Danke! Deine Anfrage ist raus. Ich melde mich per E-Mail bei dir.</p>
                        )}
                        {status === "failed" && (
                            <p>Das hat leider nicht geklappt. Versuch es noch einmal oder schick die Anfrage selbst per E-Mail:</p>
                        )}
                        {status === "failed" && copied && <span className="sr-only">Text kopiert</span>}
                    </div>

                    {status === "failed" && mail && (
                        <div className="min-w-0 space-y-4 font-normal sm:col-span-2">
                            <div className="flex flex-wrap gap-3">
                                <a href={gmailUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY_BUTTON}>
                                    In Gmail öffnen<span className="sr-only"> (öffnet in neuem Tab)</span>
                                </a>
                                <button type="button" onClick={copyMail} className={SECONDARY_BUTTON}>
                                    {copied ? "Kopiert" : "Text kopieren"}
                                </button>
                            </div>
                            <textarea id="booking-mail" readOnly rows={9} value={mailText} aria-label="Fertige Anfrage" className={`${FIELD} h-auto py-3 text-base`} />
                        </div>
                    )}
                </form>
            </div>
        </section>
    );
}
