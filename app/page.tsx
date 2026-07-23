import Image from "next/image";
import Link from "next/link";

const phoneDisplay = "06131 86809";
const phoneHref = "tel:+49613186809";
const mail = "info@hermann-keller-gmbh.de";
const mailHref = `mailto:${mail}`;
const address = "Rheintalstraße 22, 55130 Mainz-Laubenheim";
const routeUrl =
  "https://www.google.com/maps/search/?api=1&query=Hermann%20Keller%20Schreinerei%20und%20Innenausbau%20GmbH%20Rheintalstra%C3%9Fe%2022%2055130%20Mainz";

const services = [
  {
    title: "Möbel nach Maß",
    text: "Einbauschränke, Einzelmöbel, Stauraumlösungen und passgenaue Unikate für Räume mit besonderen Anforderungen.",
  },
  {
    title: "Innenausbau",
    text: "Wandverkleidungen, Raumteiler, Dachschrägen, Nischen und hochwertige Lösungen für private und gewerbliche Räume.",
  },
  {
    title: "Küchen & Fronten",
    text: "Ergänzungen, Anpassungen, Küchenmontage und klare Schreinerlösungen, wenn Standardmaße nicht weiterhelfen.",
  },
  {
    title: "Türen, Fenster & Böden",
    text: "Fachgerechte Arbeiten rund um Türen, Fenster, Parkett, Laminat und langlebige Holzoberflächen.",
  },
  {
    title: "Reparatur & Anpassung",
    text: "Saubere Zuschnitte, Instandsetzung, Umbau und pragmatische Hilfe, wenn vorhandene Bauteile wieder funktionieren sollen.",
  },
  {
    title: "Gewerblicher Ausbau",
    text: "Ladenbau, Praxis- und Büroausbau mit verlässlicher Abstimmung, belastbaren Materialien und präziser Ausführung.",
  },
];

const steps = [
  ["01", "Anliegen klären", "Kurzer Erstkontakt, Terminabstimmung und Blick auf Maße, Nutzung, Materialwunsch und Budgetrahmen."],
  ["02", "Lösung entwickeln", "Fachliche Beratung, Materialauswahl und eine nachvollziehbare Empfehlung für die beste Ausführung."],
  ["03", "Sauber fertigen", "Zuschnitt, Werkstattarbeit und Montage mit handwerklicher Sorgfalt und verlässlicher Kommunikation."],
];

const reviews = [
  {
    quote:
      "Sehr professionell, sehr zuvorkommend und gerne freue ich mich auf meinen nächsten Besuch.",
    author: "W. Baig",
    source: "Google-Rezension",
  },
  {
    quote:
      "Zuverlässig und sehr fachmännig. Verhältnis Preis/Leistung stimmt. Jederzeit wieder.",
    author: "Stefan Ehleiter",
    source: "Google-Rezension",
  },
];

const hours = [
  ["Montag", "07:00-16:00 Uhr"],
  ["Dienstag", "07:00-16:00 Uhr"],
  ["Mittwoch", "07:00-16:00 Uhr"],
  ["Donnerstag", "07:00-16:00 Uhr"],
  ["Freitag", "07:00-16:00 Uhr"],
  ["Samstag", "Geschlossen"],
  ["Sonntag", "Geschlossen"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://hermann-keller-gmbh-schreinerei.de/#business",
  name: "Hermann Keller Schreinerei und Innenausbau GmbH",
  alternateName: "Hermann Keller GmbH Schreinerei",
  description:
    "Schreinerei und Innenausbau in Mainz-Laubenheim für Möbelbau, Maßanfertigungen, Innenausbau, Parkett, Türen und Holzarbeiten.",
  image: "/images/werkstatt-hero.png",
  telephone: "+49613186809",
  faxNumber: "+496131883257",
  email: mail,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rheintalstraße 22",
    postalCode: "55130",
    addressLocality: "Mainz",
    addressRegion: "Rheinland-Pfalz",
    addressCountry: "DE",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "16:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "2",
  },
  areaServed: ["Mainz", "Mainz-Laubenheim", "Rheinhessen"],
  knowsAbout: [
    "Möbelbau",
    "Innenausbau",
    "Schreinerarbeiten",
    "Parkett",
    "Küchenmontage",
    "Maßanfertigung",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="site-header" aria-label="Hauptnavigation">
        <Link className="brand" href="/" aria-label="Startseite Hermann Keller">
          <span className="brand-mark" aria-hidden="true">
            HK
          </span>
          <span className="brand-text">
            <strong>Hermann Keller</strong>
            <small>Schreinerei & Innenausbau GmbH</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Seitennavigation">
          <a href="#leistungen">Leistungen</a>
          <a href="#qualitaet">Qualität</a>
          <a href="#ablauf">Ablauf</a>
          <a href="#kontakt">Kontakt</a>
        </nav>

        <details className="mobile-nav">
          <summary aria-label="Menü öffnen">
            <span />
            <span />
            <span />
          </summary>
          <div>
            <a href="#leistungen">Leistungen</a>
            <a href="#qualitaet">Qualität</a>
            <a href="#ablauf">Ablauf</a>
            <a href="#kontakt">Kontakt</a>
            <a href={phoneHref}>Anrufen</a>
          </div>
        </details>

        <a className="header-cta" href={phoneHref}>
          Anrufen
        </a>
      </header>

      <main>
        <section className="hero" id="start">
          <Image
            src="/images/werkstatt-hero.png"
            alt="Hochwertige Schreinerwerkstatt mit Holzmustern und maßgefertigten Möbelteilen"
            fill
            priority
            unoptimized
            sizes="100vw"
            className="hero-image"
          />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow">Schreinerei in Mainz-Laubenheim</p>
            <h1>Innenausbau und Möbel nach Maß, gefertigt mit ruhiger Präzision.</h1>
            <p className="hero-copy">
              Hermann Keller Schreinerei und Innenausbau GmbH verbindet
              traditionelles Handwerk mit klarer Planung: für passgenaue
              Möbel, hochwertige Holzarbeiten und Lösungen, die im Alltag
              wirklich funktionieren.
            </p>
            <div className="hero-actions" aria-label="Schnellkontakt">
              <a className="button primary" href={phoneHref}>
                Projekt telefonisch besprechen
              </a>
              <a className="button secondary" href={routeUrl}>
                Route öffnen
              </a>
            </div>
          </div>
          <aside className="hero-card" aria-label="Bewertung und Kontakt">
            <span>Google-Bewertung</span>
            <strong>5,0 Sterne</strong>
            <p>{address}</p>
            <a href={mailHref}>{mail}</a>
          </aside>
        </section>

        <section className="signal-strip" aria-label="Kurzprofil">
          <p>
            <strong>HRB 1193</strong>
            <span>GmbH in Mainz</span>
          </p>
          <p>
            <strong>Mo-Fr</strong>
            <span>07:00-16:00 Uhr</span>
          </p>
          <p>
            <strong>06131 86809</strong>
            <span>Direkter Kontakt</span>
          </p>
          <p>
            <strong>Möbelbau</strong>
            <span>Spezialisierung</span>
          </p>
        </section>

        <section className="section intro" id="qualitaet">
          <div className="section-title">
            <p className="section-label">Handwerk mit Haltung</p>
            <h2>Ein Schreinerbetrieb für Menschen, die keine Lösung von der Stange suchen.</h2>
          </div>
          <div className="intro-text">
            <p>
              Gute Schreinerarbeit beginnt nicht an der Maschine, sondern beim
              Zuhören: Wie wird der Raum genutzt? Welche Oberfläche altert gut?
              Welche Konstruktion bleibt dauerhaft stabil?
            </p>
            <p>
              Die neue Website stellt genau diese Qualität sichtbar in den
              Vordergrund: klare Leistungen, echte Kontaktwege, nachvollziehbare
              Abläufe und Vertrauen durch Bewertungen.
            </p>
          </div>
        </section>

        <section className="section services" id="leistungen">
          <div className="section-heading">
            <p className="section-label">Leistungen</p>
            <h2>Maßarbeit für Räume, Möbel und Details.</h2>
            <p>
              Von der kleinen Anpassung bis zum vollständigen Innenausbau:
              Hermann Keller unterstützt private und gewerbliche Auftraggeber
              mit sauberer Planung und fachgerechter Ausführung.
            </p>
          </div>
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="feature-band">
          <div>
            <p className="section-label">Wert, der bleibt</p>
            <h2>Holz ist kein Trend. Es ist eine Entscheidung für Beständigkeit.</h2>
          </div>
          <ul>
            <li>Passgenaue Lösungen für schwierige Grundrisse und Nischen</li>
            <li>Materialberatung für Oberfläche, Belastung und Pflege</li>
            <li>Verlässliche Abstimmung vor Fertigung und Montage</li>
            <li>Lokaler Fachbetrieb mit Standort in Mainz-Laubenheim</li>
          </ul>
        </section>

        <section className="section process" id="ablauf">
          <div className="section-heading">
            <p className="section-label">Ablauf</p>
            <h2>Vom ersten Maß bis zur fertigen Montage bleibt der Weg klar.</h2>
          </div>
          <div className="steps">
            {steps.map(([number, title, text]) => (
              <article className="step-card" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="reviews" aria-label="Kundenstimmen">
          <div className="reviews-lead">
            <p className="section-label">Vertrauen</p>
            <h2>5,0 Sterne auf Google.</h2>
            <p>
              Kunden heben besonders Professionalität, Zuverlässigkeit und
              fachmännische Arbeit hervor.
            </p>
          </div>
          <div className="review-grid">
            {reviews.map((review) => (
              <figure key={review.author}>
                <blockquote>„{review.quote}”</blockquote>
                <figcaption>
                  <strong>{review.author}</strong>
                  <span>{review.source}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="section contact" id="kontakt">
          <div className="contact-card">
            <p className="section-label">Kontakt</p>
            <h2>Besprechen Sie Ihr Projekt direkt mit der Schreinerei.</h2>
            <p>
              Für Zuschnitt, Möbelbau, Innenausbau oder Reparatur: Am einfachsten
              erreichen Sie den Betrieb telefonisch während der Öffnungszeiten.
            </p>
            <div className="contact-actions">
              <a className="button primary" href={phoneHref}>
                {phoneDisplay}
              </a>
              <a className="button secondary" href={mailHref}>
                E-Mail schreiben
              </a>
            </div>
          </div>
          <div className="contact-details">
            <div>
              <h3>Adresse</h3>
              <p>{address}</p>
              <a href={routeUrl}>Route bei Google Maps öffnen</a>
            </div>
            <div>
              <h3>Öffnungszeiten</h3>
              <dl className="hours-list">
                {hours.map(([day, time]) => (
                  <div key={day}>
                    <dt>{day}</dt>
                    <dd>{time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <strong>Hermann Keller Schreinerei und Innenausbau GmbH</strong>
          <p>{address}</p>
        </div>
        <nav aria-label="Rechtliches">
          <Link href="/impressum">Impressum</Link>
          <Link href="/datenschutz">Datenschutz</Link>
        </nav>
      </footer>

      <div className="mobile-cta" aria-label="Schnellkontakt mobil">
        <a href={phoneHref}>Anrufen</a>
        <a href={routeUrl}>Route</a>
      </div>
    </>
  );
}
