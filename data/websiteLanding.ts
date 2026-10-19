import { projectDetailPath } from "~/data/navigation";
import { projects } from "~/data/projects";

export type ResponsiveImage = {
  src: string;
  srcset: string;
  sizes: string;
  alt: string;
  width: number;
  height: number;
};

export type LandingTestimonial = {
  id: string;
  quote: string;
  customerName: string;
  role: string;
  company: string;
  projectType: string;
  image: string | null;
  logo: string | null;
  isDraft: boolean;
  draft: {
    badge: string;
    title: string;
    brief: string;
    needed: string[];
    imageHint: string;
  };
};

function projectBySlug(slug: string) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    throw new Error(`Missing project data for landing page: ${slug}`);
  }
  return project;
}

const lsAktivstall = projectBySlug("ls-aktivstall");
const stallzentrale = projectBySlug("stallzentrale");
const cantus = projectBySlug("cantus-halle");
const hardware = projectBySlug("hardware-management");

/* ------------------------------------------------------------------ */
/* Hero: real, released client work (LS Aktivstall is live).            */
/* ------------------------------------------------------------------ */

export const websiteLandingHeroMedia = {
  desktop: {
    src: "/images/previews/ls-aktivstall-hero.webp",
    srcset:
      "/images/previews/ls-aktivstall-hero-960.webp 960w, /images/previews/ls-aktivstall-hero.webp 1440w",
    sizes: "(min-width: 1120px) 44vw, (min-width: 768px) 40rem, 92vw",
    alt: "Startseite der Website von LS Aktivstall auf dem Desktop: Luftaufnahme der Anlage, Navigation und Platzanfrage",
    width: 1440,
    height: 900,
  },
  mobile: {
    src: "/images/previews/ls-aktivstall-mobile-390.webp",
    srcset:
      "/images/previews/ls-aktivstall-mobile-390.webp 390w, /images/previews/ls-aktivstall-mobile.webp 780w",
    sizes: "(min-width: 768px) 10.5rem, 24vw",
    alt: "Dieselbe Website von LS Aktivstall auf dem Smartphone mit gut lesbarer Überschrift und Button zur Platzanfrage",
    width: 390,
    height: 844,
  },
  caption: "LS Aktivstall, Stemwede: von mir umgesetzte Website, live auf Desktop und Smartphone.",
} as const satisfies {
  desktop: ResponsiveImage;
  mobile: ResponsiveImage;
  caption: string;
};

/* ------------------------------------------------------------------ */
/* Lead reference: LS Aktivstall                                       */
/* ------------------------------------------------------------------ */

export const websiteLandingReference = {
  id: lsAktivstall.slug,
  title: lsAktivstall.content.title,
  subtitle: "Website für einen Aktivstall in Stemwede",
  statusLabel: lsAktivstall.content.statusLabel,
  externalUrl: lsAktivstall.externalUrl || "https://www.ls-aktivstall.de/",
  externalLabel: "ls-aktivstall.de",
  caseStudyPath: projectDetailPath(lsAktivstall.routeSlug),
  steps: [
    {
      id: "situation",
      title: "Ausgangslage",
      text: lsAktivstall.content.situation,
    },
    {
      id: "contribution",
      title: "Mein Beitrag",
      text: "Seitenstruktur und Inhalte zu Haltung, Anlage und Leistungen geordnet, die Gestaltung mit großen Hofbildern entwickelt, die Website technisch umgesetzt und bis zum Livegang eingerichtet.",
    },
    {
      id: "result",
      title: "Umgesetzte Lösung",
      text: "Eine live geschaltete Website, auf der Interessenten Haltungskonzept, Anlage und Leistungen an einem Ort finden und gezielt zur Platzanfrage geführt werden, am Desktop wie am Smartphone.",
    },
  ],
  transferTitle: "Ihr Betrieb hat nichts mit Pferden zu tun?",
  transferText:
    "Die Aufgabe ist fast immer dieselbe: Besucher wollen in wenigen Sekunden verstehen, was Sie anbieten, ob es zu ihnen passt und wie sie Sie erreichen. Ob Kanzlei, Studio, Praxis oder Handwerksbetrieb: Struktur, Gestaltung und Kontaktweg plane ich für Ihr Angebot neu, statt eine Vorlage zu füllen.",
} as const;

export const websiteLandingMoreWork = [
  {
    id: stallzentrale.slug,
    title: stallzentrale.content.title,
    description:
      "Website und eigene Software für Aktiv-, Offen- und Pensionsställe.",
    status: stallzentrale.content.statusLabel,
    path: projectDetailPath(stallzentrale.routeSlug),
  },
  {
    id: cantus.slug,
    title: cantus.content.title,
    description: "Website und Shopify-Shop für einen Aktivlaufstall mit Produktmarke.",
    status: cantus.content.statusLabel,
    path: projectDetailPath(cantus.routeSlug),
  },
] as const;

/* ------------------------------------------------------------------ */
/* Scope and costs                                                     */
/* ------------------------------------------------------------------ */

export const websiteLandingDeliverables = [
  {
    id: "structure",
    title: "Struktur und Inhalte",
    text: "Wir legen fest, welche Seiten es braucht und in welcher Reihenfolge Besucher Ihr Angebot verstehen. Vorhandene Texte und Bilder ordne ich ein, Lücken benenne ich früh.",
  },
  {
    id: "design",
    title: "Eigenes Erscheinungsbild",
    text: "Eine Gestaltung, die zu Ihrem Betrieb, Ihrem Logo und Ihren Farben passt, statt einer austauschbaren Vorlage.",
  },
  {
    id: "mobile",
    title: "Mobile Umsetzung",
    text: "Gut lesbar und bedienbar auf Smartphone, Tablet und Desktop, mit Blick auf kurze Ladezeiten.",
  },
  {
    id: "contact",
    title: "Funktionierender Kontaktweg",
    text: "Formular, Telefon oder E-Mail, so eingebaut, dass Interessenten Sie ohne Umweg erreichen. Vor dem Livegang wird der Weg getestet.",
  },
  {
    id: "launch",
    title: "Abgestimmter Livegang",
    text: "Domain verbinden, Ihre Rechtstexte einbinden, gemeinsam prüfen und veröffentlichen.",
  },
] as const;

export const websiteLandingCostGroups = [
  {
    id: "drivers",
    title: "Das bestimmt den Aufwand",
    items: [
      "Anzahl und Art der Seiten",
      "Ob Texte und Bilder schon vorhanden sind",
      "Funktionen wie Shop, Buchung oder Kundenbereich",
      "Umfang der Abstimmungsrunden",
    ],
  },
  {
    id: "extras",
    title: "Kann zusätzlich vereinbart werden",
    items: [
      "Texte schreiben oder überarbeiten",
      "Bildauswahl und Bildbearbeitung",
      "Shopify-Shop oder Buchungsfunktion",
      "Suchmaschinenoptimierung, Mehrsprachigkeit",
    ],
  },
  {
    id: "running",
    title: "Fällt laufend an, separat",
    items: [
      "Hosting und Domain",
      "E-Mail-Postfächer, falls gewünscht",
      "Pflege und Änderungen, selbst oder beauftragt",
    ],
  },
] as const;

export const websiteLandingCostNote =
  "Einen Pauschalpreis von der Stange gibt es nicht. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot mit beschriebenem Leistungsumfang. Laufende Kosten werden vor Projektbeginn separat benannt.";

/* ------------------------------------------------------------------ */
/* Software as an add-on                                               */
/* ------------------------------------------------------------------ */

export const websiteLandingSoftware = {
  possibilities: [
    "Online-Buchungen und Anfragen nach Ihren Regeln",
    "Kundenbereich mit eigenem Login",
    "Interne Verwaltung statt verstreuter Listen",
    "Übersichten und Dashboards für Ihre Zahlen",
    "Verbindung vorhandener Systeme",
  ],
  references: [
    {
      id: stallzentrale.slug,
      title: stallzentrale.content.title,
      context: stallzentrale.content.statusLabel,
      features:
        "Buchung von Zusatzleistungen, Hofdienste, Gesundheitsstatus, Rollen für Stall und Einsteller, Abrechnung als PDF",
      path: projectDetailPath(stallzentrale.routeSlug),
    },
    {
      id: hardware.slug,
      title: "Hardware Management",
      context: "Abschlussprojekt meiner Ausbildung",
      features:
        "Suche und Filter, Geräteverwaltung, Rollen, Änderungshistorie, Export",
      path: projectDetailPath(hardware.routeSlug),
    },
  ],
  image: {
    src: "/images/previews/hardware-manager-search.webp",
    srcset:
      "/images/previews/hardware-manager-search-540.webp 540w, /images/previews/hardware-manager-search.webp 810w",
    sizes: "(min-width: 1024px) 32rem, 92vw",
    alt: "Hardware Management: Suchmaske mit Filtern für Typ, Modell, Seriennummer und Kostenstelle, darunter die Trefferliste der Geräte",
    width: 810,
    height: 1012,
  } satisfies ResponsiveImage,
  imageCaption:
    "Hardware Management: Gerätesuche mit Filtern. Abschlussprojekt meiner Ausbildung zum Fachinformatiker für Anwendungsentwicklung.",
} as const;

/* ------------------------------------------------------------------ */
/* About and process                                                   */
/* ------------------------------------------------------------------ */

export const websiteLandingAboutFacts = [
  { id: "training", term: "Ausbildung", value: "Fachinformatiker für Anwendungsentwicklung" },
  { id: "location", term: "Standort", value: "Bad Essen, Abstimmung auch per Telefon und Video" },
  { id: "focus", term: "Schwerpunkt", value: "Websites, Shopify-Shops und individuelle Software" },
] as const;

export const websiteLandingProcessSteps = [
  {
    id: "request",
    title: "Anfrage",
    you: "Sie beschreiben kurz Ihr Vorhaben. Ein fertiges Konzept ist nicht nötig.",
    me: "Ich melde mich persönlich und wir vereinbaren einen Termin für das Gespräch.",
  },
  {
    id: "call",
    title: "Gespräch und Empfehlung",
    you: "Sie erzählen von Ihrem Betrieb, Ihren Kunden und vorhandenen Inhalten.",
    me: "Ich sage Ihnen ehrlich, welcher Umfang sinnvoll ist und was Sie weglassen können.",
  },
  {
    id: "offer",
    title: "Abgestimmtes Angebot",
    you: "Sie entscheiden in Ruhe. Das Gespräch verpflichtet zu nichts.",
    me: "Sie erhalten ein schriftliches Angebot mit Leistungsumfang, Ablauf und Kosten.",
  },
  {
    id: "build",
    title: "Umsetzung und Übergabe",
    you: "Sie liefern Inhalte und geben Entwürfe frei.",
    me: "Ich gestalte und entwickle, stimme Zwischenstände mit Ihnen ab und bringe die Website live.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export type WebsiteLandingFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export const websiteLandingFaqItems: WebsiteLandingFaqItem[] = [
  {
    id: "cost",
    question: "Was kostet eine Website bei Ihnen?",
    answer:
      "Das hängt vor allem von der Zahl der Seiten, den vorhandenen Inhalten und gewünschten Funktionen ab. Einen Pauschalpreis gibt es deshalb nicht. Nach dem Erstgespräch erhalten Sie ein schriftliches Angebot, in dem Leistungsumfang und Preis stehen, bevor irgendetwas beauftragt ist.",
  },
  {
    id: "running-costs",
    question: "Mit welchen laufenden Kosten muss ich rechnen?",
    answer:
      "Üblich sind Hosting und Domain, gegebenenfalls E-Mail-Postfächer. Pflege und Änderungen können Sie selbst übernehmen oder beauftragen. Welche laufenden Posten bei Ihrem Projekt anfallen, wird vor Projektbeginn separat benannt.",
  },
  {
    id: "duration",
    question: "Wie lange dauert die Umsetzung?",
    answer:
      "Das hängt vor allem davon ab, wie schnell Inhalte vorliegen und wie viele Abstimmungsrunden nötig sind. Mit dem Angebot erhalten Sie einen realistischen Ablaufplan.",
  },
  {
    id: "existing",
    question: "Ich habe schon eine Website oder Domain. Was passiert damit?",
    answer:
      "Eine bestehende Domain kann in den meisten Fällen weiterverwendet werden. Vorher prüfen wir Anbieter und Zugänge. Wenn Sie die Adresse Ihrer aktuellen Website in der Anfrage angeben, schaue ich sie mir vor dem Gespräch an.",
  },
  {
    id: "content",
    question: "Muss ich Texte und Bilder selbst liefern?",
    answer:
      "Für den Start reichen die wichtigsten Informationen zu Ihrem Betrieb und Ihrem Angebot. Beim Ordnen und Formulieren helfe ich. Umfangreiche Texterstellung oder neue Fotos werden gesondert vereinbart.",
  },
  {
    id: "editing",
    question: "Kann ich Inhalte später selbst ändern?",
    answer:
      "Das hängt vom gewählten Aufbau ab. Häufig geänderte Inhalte können so vorbereitet werden, dass Sie sie selbst pflegen. Alternativ übernehme ich Änderungen für Sie.",
  },
  {
    id: "remote",
    question: "Funktioniert die Zusammenarbeit auch aus der Ferne?",
    answer:
      "Ja. Gespräche, Abstimmungen und Freigaben laufen per Telefon, Video und E-Mail. Sie müssen dafür nicht nach Bad Essen kommen.",
  },
  {
    id: "features",
    question: "Kann die Website auch einen Shop, Buchungen oder einen Kundenbereich bekommen?",
    answer:
      "Ja. Shopify-Shops und individuelle Funktionen wie Buchungen, Kundenbereiche oder interne Verwaltung setze ich ebenfalls um. Ob das für Sie nötig ist, klären wir im Erstgespräch.",
  },
  {
    id: "consultation",
    question: "Ist das Erstgespräch kostenlos?",
    answer:
      "Ja. Im Gespräch lerne ich Ihr Vorhaben kennen und Sie mich. Es ist kostenlos und unverbindlich. Danach entscheiden Sie, ob Sie ein Angebot möchten.",
  },
];

/* ------------------------------------------------------------------ */
/* Testimonials stay disabled until approvals exist.                   */
/* ------------------------------------------------------------------ */

export const websiteLandingTestimonials: LandingTestimonial[] = [
  {
    id: "cantus-halle",
    quote: "",
    customerName: "",
    role: "",
    company: "Cantus-Halle",
    projectType: "Website & Shopify-Shop",
    image: null,
    logo: null,
    isDraft: true,
    draft: {
      badge: "KUNDENSTIMME NOCH EINHOLEN",
      title: "Cantus-Halle - Website & Shopify-Shop",
      brief:
        "Benötigt wird eine echte, freigegebene Kundenstimme mit 2-4 Sätzen zu: Verständnis der Wünsche, persönliche Kommunikation, Umsetzung von Website und Shop sowie Zufriedenheit mit dem fertigen Ergebnis.",
      needed: [
        "Vollständiger oder freigegebener Vorname",
        "Funktion beziehungsweise Rolle",
        "Unternehmensname",
        "Optionales Kundenfoto oder Logo",
        "Ausdrückliche Freigabe zur Veröffentlichung",
      ],
      imageHint:
        "Optional: rundes Kundenfoto oder kleines Unternehmenslogo. Falls kein Bild freigegeben wird, eine neutrale finale Initialenfläche verwenden.",
    },
  },
  {
    id: "stallzentrale",
    quote: "",
    customerName: "",
    role: "",
    company: "Stallzentrale",
    projectType: "Website & individuelle Plattform",
    image: null,
    logo: null,
    isDraft: true,
    draft: {
      badge: "KUNDENSTIMME NOCH EINHOLEN",
      title: "Stallzentrale - Website & individuelle Plattform",
      brief:
        "Benötigt wird eine echte, freigegebene Kundenstimme mit 2-4 Sätzen zu: Verständnis der Stallabläufe, persönlicher Abstimmung, Nutzen der zentralen Lösung und Erfahrung während der Umsetzung.",
      needed: [
        "Vollständiger oder freigegebener Vorname",
        "Rolle beziehungsweise Stallbezug",
        "Stall- oder Unternehmensname",
        "Optionales Kundenfoto oder Logo",
        "Ausdrückliche Freigabe zur Veröffentlichung",
      ],
      imageHint:
        "Optional: rundes Kundenfoto oder kleines Unternehmenslogo. Falls kein Bild freigegeben wird, eine neutrale finale Initialenfläche verwenden.",
    },
  },
];
