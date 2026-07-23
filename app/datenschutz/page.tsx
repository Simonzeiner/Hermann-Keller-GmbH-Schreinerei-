import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Datenschutz",
  description:
    "Datenschutzerklärung der Hermann Keller Schreinerei und Innenausbau GmbH.",
};

export default function Datenschutz() {
  return (
    <main className="legal-page">
      <Link className="legal-back" href="/">
        Zurück zur Startseite
      </Link>
      <h1>Datenschutz</h1>
      <p>
        Diese Datenschutzerklärung informiert darüber, welche personenbezogenen
        Daten beim Besuch dieser Website und bei der Kontaktaufnahme verarbeitet
        werden.
      </p>

      <h2>Verantwortlicher</h2>
      <p>
        Hermann Keller Schreinerei und Innenausbau GmbH
        <br />
        Rheintalstraße 22
        <br />
        55130 Mainz-Laubenheim
        <br />
        Telefon: <a href="tel:+49613186809">06131 86809</a>
        <br />
        E-Mail:{" "}
        <a href="mailto:info@hermann-keller-gmbh.de">
          info@hermann-keller-gmbh.de
        </a>
      </p>

      <h2>Hosting und Server-Logfiles</h2>
      <p>
        Beim Aufruf dieser Website verarbeitet der technische Hosting-Anbieter
        automatisch Informationen, die Ihr Browser übermittelt. Dazu können
        IP-Adresse, Datum und Uhrzeit des Zugriffs, angeforderte Datei,
        übertragene Datenmenge, Browsertyp, Betriebssystem und Referrer-URL
        gehören. Die Verarbeitung erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f
        DSGVO, um die Website sicher und zuverlässig bereitzustellen.
      </p>

      <h2>Kontaktaufnahme</h2>
      <p>
        Wenn Sie telefonisch oder per E-Mail Kontakt aufnehmen, verarbeiten wir
        die von Ihnen übermittelten Angaben zur Bearbeitung Ihrer Anfrage. Die
        Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, sofern es um
        vorvertragliche oder vertragliche Kommunikation geht, andernfalls Art. 6
        Abs. 1 lit. f DSGVO.
      </p>

      <h2>Keine Analyse-Tools und keine Tracking-Cookies</h2>
      <p>
        Diese Website verwendet keine Webanalyse, keine Marketing-Cookies und
        kein eingebettetes Kontaktformular. Externe Kartendienste werden nur als
        normaler Link geöffnet, wenn Sie diesen aktiv anklicken.
      </p>

      <h2>Externe Links</h2>
      <p>
        Die Website kann Links zu externen Angeboten enthalten, etwa zur
        Routenplanung. Erst beim Öffnen eines externen Links gelten die
        Datenschutzbestimmungen des jeweiligen Anbieters.
      </p>

      <h2>Speicherdauer</h2>
      <p>
        Personenbezogene Daten werden nur so lange gespeichert, wie es für den
        jeweiligen Zweck erforderlich ist oder gesetzliche Aufbewahrungspflichten
        bestehen.
      </p>

      <h2>Ihre Rechte</h2>
      <p>
        Sie haben nach Maßgabe der DSGVO insbesondere das Recht auf Auskunft,
        Berichtigung, Löschung, Einschränkung der Verarbeitung,
        Datenübertragbarkeit sowie Widerspruch gegen bestimmte Verarbeitungen.
        Außerdem haben Sie das Recht, sich bei einer Datenschutzaufsichtsbehörde
        zu beschweren.
      </p>

      <h2>Stand</h2>
      <p>Juli 2026</p>
    </main>
  );
}
