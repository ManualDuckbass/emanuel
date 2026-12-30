import type { ReactNode } from "react";
import Link from "next/link";
import { Footer } from "@/components/ui/footer";
import { CONTACT_INFO } from "@/lib/config";

export const metadata = {
    title: "Barrierefreiheit",
    description: "Was auf der Webseite von Manual Duckbass für Barrierefreiheit umgesetzt ist, wo es noch Grenzen gibt und wie du Probleme meldest.",
};

const DONE = [
    { title: "Tastatur", text: "Alle eigenen Bereiche lassen sich ohne Maus bedienen. Ein weißer Rahmen zeigt, wo du gerade bist. Menü und Player reagieren auf die Escape-Taste." },
    { title: "Vorleseprogramme", text: "Bilder, Knöpfe und Formularfelder haben Beschreibungen. Überschriften und Bereiche sind so ausgezeichnet, dass du direkt zu ihnen springen kannst." },
    { title: "Lesbarkeit", text: "Texte heben sich deutlich vom Hintergrund ab. Du kannst die Seite stark vergrößern, ohne seitlich scrollen zu müssen." },
    { title: "Bewegung", text: "Animationen lassen sich mit dem Pause-Knopf anhalten. Ist auf deinem Gerät weniger Bewegung eingestellt, stehen sie von Anfang an still." },
    { title: "Formular", text: "Freiwillige Felder sind gekennzeichnet. Fehlt etwas, steht direkt am Feld, was du eintragen musst." },
    { title: "Musik", text: "Kein Set und keine Playlist startet von allein." },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="space-y-4">
            <h2 className="text-2xl font-bold text-white">{title}</h2>
            {children}
        </section>
    );
}

export default function BarrierefreiheitPage() {
    return (
        <div className="min-h-screen bg-black text-white">
            <main className="px-6 py-24">
                <div className="mx-auto max-w-4xl">
                    <h1 className="mb-8 hyphens-auto break-words font-heading text-[clamp(1.75rem,8.5vw,4.5rem)] font-black uppercase leading-none">
                        Barrierefreiheit
                    </h1>

                    <div className="max-w-3xl space-y-12 text-lg leading-relaxed text-neutral-300">
                        <p className="text-xl">
                            Diese Webseite soll für möglichst alle Menschen gut nutzbar sein, auch mit
                            Sehschwäche, ohne Maus oder mit einem Vorleseprogramm.
                        </p>

                        <Section title="Das ist umgesetzt">
                            <ul className="list-disc space-y-3 pl-6">
                                {DONE.map(({ title, text }) => (
                                    <li key={title}>
                                        <strong className="text-white">{title}:</strong> {text}
                                    </li>
                                ))}
                            </ul>
                        </Section>

                        <Section title="Daran orientiert sich die Seite">
                            <p>
                                Maßstab sind die internationalen{" "}
                                <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener noreferrer" className="text-white underline hover:no-underline">
                                    Richtlinien für barrierefreie Webinhalte (WCAG 2.2)
                                    <span className="sr-only"> (auf Englisch, öffnet in neuem Tab)</span>
                                </a>
                                , Stufe AA. Auf den WCAG bauen auch die deutschen Vorgaben auf.
                            </p>
                            <p>
                                Geprüft wurde die Seite mit automatischen Tests und einer eigenen Kontrolle, nicht
                                von einer unabhängigen Prüfstelle. Ein Test mit einem echten Vorleseprogramm steht noch aus.
                            </p>
                        </Section>

                        <Section title="Bekannte Einschränkungen">
                            <ul className="list-disc space-y-3 pl-6">
                                <li>
                                    Die Player von SoundCloud und Spotify stammen von anderen Anbietern. Auf ihre
                                    Barrierefreiheit habe ich keinen Einfluss. Du kannst die Musik auch direkt bei
                                    SoundCloud und Spotify öffnen, die Links stehen daneben.
                                </li>
                                <li>Die Inhalte gibt es noch nicht in Leichter Sprache oder Gebärdensprache.</li>
                            </ul>
                        </Section>

                        <Section title="Etwas funktioniert nicht?">
                            <p>
                                Schreib mir an{" "}
                                <a href={`mailto:${CONTACT_INFO.email}?subject=Barriere%20auf%20der%20Webseite`} className="break-words text-white underline hover:no-underline">
                                    {CONTACT_INFO.email}
                                </a>
                                . Am besten sagst du kurz, was nicht klappt und welches Gerät du benutzt. Ich kümmere mich darum.
                            </p>
                        </Section>

                        <p className="text-base text-neutral-400">
                            Stand: <time dateTime="2026-12-30">30. Dezember 2026</time>
                        </p>
                    </div>

                    <Link
                        href="/"
                        className="mt-12 inline-block rounded-full bg-white px-8 py-4 font-bold uppercase tracking-widest text-black transition-colors hover:bg-neutral-200"
                    >
                        Zurück zur Startseite
                    </Link>
                </div>
            </main>
            <Footer />
        </div>
    );
}
