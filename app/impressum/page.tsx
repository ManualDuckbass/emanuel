import { Footer } from "@/components/ui/footer";
export const metadata = {
    title: "Impressum",
    description: "Impressum und rechtliche Informationen",
};

export default function ImpressumPage() {
    return (
        <div className="min-h-screen bg-black text-white">
        <main className="py-24 px-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-[clamp(2rem,11vw,3rem)] md:text-7xl font-black font-heading uppercase mb-12">
                    Impressum
                </h1>

                <div className="space-y-10 text-neutral-300">
                    {/* Angaben gemäß § 5 TMG */}
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            Angaben gemäß § 5 TMG
                        </h2>

                        <p className="leading-relaxed">
                            <strong>ManualDuckbass – Emanuel Priss</strong>
                            <br />
                            DJ &amp; Producer
                            <br />
                            <br />

                            <strong>Anschrift:</strong>
                            <br />
                            Im Meierbruch 2
                            <br />
                            32756 Detmold
                            <br />
                            Deutschland
                            <br />
                            <br />

                            <strong>Kontakt:</strong>
                            <br />
                            E-Mail:{" "}
                            <a
                                href="mailto:manualduckbass@hotmail.com"
                                className="text-white underline hover:no-underline"
                            >
                                manualduckbass@hotmail.com
                            </a>
                        </p>
                    </section>

                    {/* Verantwortlich für den Inhalt */}
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
                        </h2>
                        <p className="leading-relaxed">
                            Emanuel Priss
                            <br />
                            Im Meierbruch 2
                            <br />
                            32756 Detmold
                        </p>
                    </section>

                    {/* Haftungsausschluss */}
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            Haftungsausschluss
                        </h2>

                        <h3 className="text-xl font-semibold text-white mt-6 mb-2">
                            Haftung für Inhalte
                        </h3>
                        <p className="leading-relaxed">
                            Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt.
                            Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte
                            können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind
                            wir gemäß § 7 Abs. 1 TMG für eigene Inhalte auf diesen Seiten nach
                            den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind
                            wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte
                            oder gespeicherte fremde Informationen zu überwachen oder nach
                            Umständen zu forschen, die auf eine rechtswidrige Tätigkeit
                            hinweisen.
                        </p>

                        <h3 className="text-xl font-semibold text-white mt-6 mb-2">
                            Haftung für Links
                        </h3>
                        <p className="leading-relaxed">
                            Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren
                            Inhalte wir keinen Einfluss haben. Deshalb können wir für diese
                            fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der
                            verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber
                            der Seiten verantwortlich. Die verlinkten Seiten wurden zum
                            Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft.
                            Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht
                            erkennbar.
                        </p>

                        <h3 className="text-xl font-semibold text-white mt-6 mb-2">
                            Urheberrecht
                        </h3>
                        <p className="leading-relaxed">
                            Die durch die Seitenbetreiber erstellten Inhalte und Werke auf
                            diesen Seiten unterliegen dem deutschen Urheberrecht. Die
                            Vervielfältigung, Bearbeitung, Verbreitung und jede Art der
                            Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der
                            schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
                            Downloads und Kopien dieser Seite sind nur für den privaten, nicht
                            kommerziellen Gebrauch gestattet.
                        </p>
                    </section>

                    {/* Datenschutz (Kurzinfo) */}
                    <section id="datenschutz">
                        <h2 className="text-2xl font-bold text-white mb-4">Datenschutz</h2>
                        <p className="leading-relaxed">
                            Die Nutzung dieser Website ist in der Regel ohne Angabe
                            personenbezogener Daten möglich. Soweit auf unseren Seiten
                            personenbezogene Daten erhoben werden, erfolgt dies – soweit
                            möglich – stets auf freiwilliger Basis. Diese Daten werden ohne
                            Ihre ausdrückliche Zustimmung nicht an Dritte weitergegeben.
                            Für das Booking-Formular und die Spotify-Playlist gelten die folgenden
                            Absätze.
                        </p>

                        <h3 className="text-xl font-semibold text-white mt-6 mb-2">
                            Booking-Formular
                        </h3>
                        <p className="leading-relaxed">
                            Wenn Sie das Booking-Formular absenden, werden Ihre Angaben (Name,
                            E-Mail-Adresse, Datum, Ort, Art des Events und Nachricht) über den
                            Dienst Web3Forms per E-Mail an uns übermittelt. Web3Forms speichert
                            die Anfrage und kann dabei auch IP-Adresse, Browserkennung, Zeitpunkt
                            und die aufrufende Seite erfassen. Die Verarbeitung findet unter
                            anderem in Indien und den USA statt. Wir verwenden die Angaben nur, um
                            Ihre Anfrage zu beantworten. Alternativ können Sie uns direkt per
                            E-Mail schreiben.
                        </p>

                        <h3 className="text-xl font-semibold text-white mt-6 mb-2">
                            Spotify-Playlist
                        </h3>
                        <p className="leading-relaxed">
                            Auf der Startseite können Sie eine Playlist von Spotify anhören. Der
                            Player wird erst geladen, wenn Sie ihn per Klick öffnen. Dann baut Ihr
                            Browser eine Verbindung zu Spotify (Spotify AB, Schweden) auf. Spotify
                            erhält dabei unter anderem Ihre IP-Adresse und Browserdaten und kann
                            Cookies setzen. Sind Sie bei Spotify angemeldet, kann Spotify den Besuch
                            Ihrem Konto zuordnen. Mehr dazu in der{" "}
                            <a
                                href="https://www.spotify.com/de/legal/privacy-policy/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white underline hover:no-underline"
                            >
                                Datenschutzerklärung von Spotify
                            </a>
                            .
                        </p>
                        <p className="leading-relaxed mt-4">
                            Wir weisen darauf hin, dass die Datenübertragung im Internet (z. B.
                            bei der Kommunikation per E-Mail) Sicherheitslücken aufweisen kann.
                            Ein lückenloser Schutz der Daten vor dem Zugriff durch Dritte ist
                            nicht möglich.
                        </p>
                    </section>

                    {/* Online-Streitbeilegung */}
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-4">
                            Online-Streitbeilegung
                        </h2>
                        <p className="leading-relaxed">
                            Die Europäische Kommission stellt eine Plattform zur
                            Online-Streitbeilegung (OS) bereit:{" "}
                            <a
                                href="https://ec.europa.eu/consumers/odr"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="break-words text-white underline hover:no-underline"
                            >
                                https://ec.europa.eu/consumers/odr
                            </a>
                        </p>
                        <p className="leading-relaxed mt-4">
                            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren
                            vor einer Verbraucherschlichtungsstelle teilzunehmen.
                        </p>
                    </section>
                </div>

                {/* Back to Home */}
                <div className="mt-12">
                    <a
                        href="/"
                        className="inline-block px-8 py-4 bg-white text-black font-bold uppercase tracking-widest rounded-full rounded-full hover:bg-neutral-200 transition-colors"
                    >
                        Zurück zur Startseite
                    </a>
                </div>
            </div>
        </main>
        <Footer />
        </div>
    );
}
