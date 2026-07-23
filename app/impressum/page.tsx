import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Impressum",
  description:
    "Impressum der Hermann Keller Schreinerei und Innenausbau GmbH in Mainz-Laubenheim.",
};

export default function Impressum() {
  return (
    <main className="legal-page">
      <Link className="legal-back" href="/">
        Zurück zur Startseite
      </Link>
      <h1>Impressum</h1>
      <p>Angaben gemäß § 5 DDG</p>

      <h2>Hermann Keller Schreinerei und Innenausbau GmbH</h2>
      <p>
        Rheintalstraße 22
        <br />
        55130 Mainz-Laubenheim
        <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>
      <p>
        Telefon: <a href="tel:+49613186809">06131 86809</a>
        <br />
        Fax: 06131 883257
        <br />
        E-Mail:{" "}
        <a href="mailto:info@hermann-keller-gmbh.de">
          info@hermann-keller-gmbh.de
        </a>
      </p>

      <h2>Registereintrag</h2>
      <p>
        Handelsregister: Amtsgericht Mainz
        <br />
        Registernummer: HRB 1193
      </p>

      <h2>Vertretungsberechtigte Geschäftsführung</h2>
      <p>Hans Markus Keller</p>

      <h2>Umsatzsteuer-ID</h2>
      <p>
        Die Umsatzsteuer-Identifikationsnummer wird ergänzt, sobald sie vom
        Unternehmen bestätigt wurde.
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht verpflichtet und nicht bereit, an Streitbeilegungsverfahren
        vor einer Verbraucherschlichtungsstelle teilzunehmen.
      </p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Als Diensteanbieter sind wir gemäß den allgemeinen Gesetzen für eigene
        Inhalte auf diesen Seiten verantwortlich. Wir sind jedoch nicht
        verpflichtet, übermittelte oder gespeicherte fremde Informationen zu
        überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige
        Tätigkeit hinweisen.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Website enthält Links zu externen Websites Dritter. Auf deren
        Inhalte haben wir keinen Einfluss. Für die Inhalte der verlinkten Seiten
        ist stets der jeweilige Anbieter oder Betreiber verantwortlich.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die durch die Seitenbetreiber erstellten Inhalte und Werke auf dieser
        Website unterliegen dem deutschen Urheberrecht. Beiträge Dritter werden
        als solche gekennzeichnet. Die Vervielfältigung, Bearbeitung,
        Verbreitung und jede Art der Verwertung außerhalb der Grenzen des
        Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen
        Rechteinhabers.
      </p>
    </main>
  );
}
