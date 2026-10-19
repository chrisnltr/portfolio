import type { AppTranslations } from "~/types/i18n";

export const de: AppTranslations = {
  nav: {
    home: "Startseite",
    projects: "Meine Projekte",
    contact: "Erstgespräch",
    resume: "Lebenslauf",
    brandName: "Chris Leon Noltemeier",
    brandMark: "CLN",
    ariaLabel: "Hauptnavigation",
    menuToggle: "Menü öffnen",
    menuClose: "Menü schließen",
  },

  hero: {
    eyebrow: "Chris Leon Noltemeier · Web- und Softwareentwicklung",
    headlineLine1: "Websites und Software.",
    headlineLine2: "Persönlich umgesetzt.",
    description:
      "Ich entwickle moderne Websites, Shopify-Shops und individuelle Webanwendungen für kleine Unternehmen.",
    primaryCta: "Erstgespräch vereinbaren",
    primaryCtaHint: "Unverbindlich",
    secondaryCta: "Projekte ansehen",
    trustLine:
      "Ausgebildeter Fachinformatiker · Direkte Zusammenarbeit · Von der Idee bis zum Livegang",
  },
  trustStrip: {
    items: [
      "Websites",
      "Shopify-Shops",
      "Webanwendungen",
      "Automatisierung",
    ],
  },
  services: {
    eyebrow: "Leistungen & Ablauf",
    title: "Websites und Software, ",
    titleAccent: "klar geplant",
    titleAfter: " und sauber umgesetzt.",
    subtitle:
      "Von der ersten Idee bis zum Livegang begleite ich Ihr Projekt persönlich und strukturiert.",
    processEyebrow: "In drei Schritten",
    processLabel: "So läuft die Zusammenarbeit ab",
    flow: {
      clarify: {
        number: "01",
        title: "Ziel klären",
        description: "Ziele, Umfang und Prioritäten gemeinsam abstimmen.",
      },
      structure: {
        number: "02",
        title: "Struktur & Design",
        description: "Inhalte ordnen und eine klare Nutzerführung entwickeln.",
      },
      delivery: {
        number: "03",
        title: "Umsetzung & Livegang",
        description: "Sauber entwickeln, testen und gemeinsam veröffentlichen.",
      },
    },
    items: {
      consulting: {
        title: "Beratung & Zielklärung",
        description:
          "Ziele, Umfang und Prioritäten gemeinsam abstimmen.",
      },
      concept: {
        title: "Konzept & Seitenstruktur",
        description:
          "Inhalte ordnen und eine klare Nutzerführung entwickeln.",
      },
      design: {
        title: "Design & Nutzerführung",
        description:
          "Klarer Aufbau und verständliche Nutzerführung für Ihr Angebot.",
      },
      websitesShops: {
        title: "Websites & Shops",
        description: "Professionelle Auftritte, die auf jedem Gerät überzeugen.",
      },
      webapps: {
        title: "Individuelle Webanwendungen",
        description:
          "Passende Funktionen für Ihre Abläufe und internen Prozesse.",
      },
      automation: {
        title: "Automatisierung & Schnittstellen",
        description: "Weniger Handarbeit durch sinnvoll verbundene Systeme.",
      },
    },
  },
  about: {
    eyebrow: "Über mich",
    title: "Ihr Projekt, direkt mit mir umgesetzt.",
    paragraphs: [
      "Ich bin Chris Leon Noltemeier, ausgebildeter Fachinformatiker für Anwendungsentwicklung. Websites, Shops und individuelle Systeme setze ich persönlich um, von der Idee bis zum Livegang.",
      "Sie arbeiten direkt mit mir zusammen: klare Absprachen, verständliche Entscheidungen und eine Umsetzung ohne Umwege.",
    ],
    trustItems: [
      "Ausgebildeter Fachinformatiker",
      "Direkter Ansprechpartner",
      "Umsetzung aus Bad Essen",
    ],
    profileRole: "Web- und Softwareentwicklung",
    techLoopLabel: "Technologien, mit denen ich arbeite",
    ctaLabel: "Erstgespräch vereinbaren",
    photoLabel: "CLN",
    photoHint: "Chris Leon Noltemeier",
  },
  experience: {
    title: "Erfahrung und Ausbildung",
    workHeadline: "Berufserfahrung",
    educationHeadline: "Ausbildung",
    intro:
      "Berufliche Stationen und Ausbildung. Für Projektanfragen reicht in der Regel die Startseite.",
    freelance: {
      title: "Selbstständiger Web- und Softwareentwickler",
      employmentType: "Selbstständig",
      dateRange: "August 2026 - heute",
      bullets: [
        {
          text: "Entwicklung von Websites, Shopify-Shops, Webanwendungen sowie Automatisierungen und API-Integrationen.",
        },
        {
          text: "Umsetzung individueller Webanwendungen und Websites, unter anderem Stallzentrale und LS Aktivstall.",
        },
      ],
    },
    naueGroup: {
      title: "Software Developer · Naue Group",
      employmentType: "Vollzeit",
      dateRange: "Juni 2025 - Juli 2026",
      bullets: [
        {
          text: "Entwicklung interner Webtools für Logistik-, Produktions- und Qualitätsprozesse.",
        },
        {
          text: "REST-APIs und Integrationen zwischen bestehenden Systemen.",
        },
        {
          text: "Full-Stack mit TypeScript, Vue/Nuxt, Node.js und PostgreSQL.",
        },
      ],
    },
    apprenticeship: {
      title: "Fachinformatiker Anwendungsentwicklung",
      description: "Ausbildung · Berufskolleg Lübbecke",
      dateRange: "Aug. 2022 - Juni 2025",
    },
    school: {
      title: "Fachhochschulreife Informatik",
      description: "Berufskolleg Lübbecke · Abschluss Fachabitur",
      dateRange: "Aug. 2020 - Juli 2022",
    },
  },
  projects: {
    title: "Ausgewählte Projekte",
    subtitle: "Screens und Systeme aus realen Umsetzungen.",
    featuredTitle: "Hervorgehoben",
    secondaryTitle: "Weitere Projekte",
    archiveTitle: "Archiv",
    viewDetails: "Projekt ansehen",
    previewLabel: "Vorschau",
    previewHint: "Screenshots folgen",
    coverMetaFallback: "Case Study",
    situationLabel: "Ausgangslage",
    goalLabel: "Ziel",
    solutionLabel: "Meine Lösung",
    storyTitle: "Worum es bei dem Projekt ging",
    highlightsTitle: "Was ich umgesetzt habe",
    technicalTitle: "Technischer Einblick",
    moreTechnologies: "Weitere Technologien",
    servicesLabel: "Leistungen",
    implementationLabel: "Umsetzung",
    featuresLabel: "Funktionen",
    techLabel: "Technologien",
    statusLabel: "Status",
    industryLabel: "Branche",
    roleFactLabel: "Leistung",
    platformFactLabel: "Projektart",
    galleryLabel: "Einblicke in die Lösung",
    backToProjects: "← Alle Projekte",
    allProjects: "Alle Projekte",
    breadcrumbHome: "Start",
    breadcrumbProjects: "Projekte",
    nextProject: "Nächstes Projekt",
    requestProject: "Projekt anfragen",
    discussProject: "Erstgespräch vereinbaren",
    closingCtaPrompt:
      "Sie planen eine Website, einen Shop oder ein individuelles System?",
    visitLive: "Live ansehen",
    noImagesHint: "Freigegebene Screenshots werden ergänzt, sobald sie vorliegen.",
  },
  process: {
    label: "So läuft ein Projekt",
    title: "Ein klarer Weg zum fertigen Projekt.",
    body: "Sie sprechen während des gesamten Projekts direkt mit mir. Entscheidungen, Feedback und technische Fragen bleiben dadurch nachvollziehbar.",
    steps: {
      understand: {
        title: "Verstehen",
        description:
          "Wir klären Ziel, Inhalte, Funktionen und den sinnvollen Umfang.",
      },
      build: {
        title: "Umsetzen",
        description:
          "Sie erhalten klare Zwischenstände und geben gebündelt Feedback.",
      },
      launch: {
        title: "Veröffentlichen",
        description:
          "Nach dem gemeinsamen Test übernehme ich Einrichtung und Livegang.",
      },
    },
  },
  closingCta: {
    title: "Starten wir Ihr Projekt.",
    primaryCta: "Kostenloses Erstgespräch starten",
  },
  projectReferences: {
    title: "Referenzen aus dem Pferdebereich",
    subtitle:
      "Cantus-Halle, LS Aktivstall und Stallzentrale: Webauftritte und betriebliche Abläufe aus realen Projekten.",
    situationLabel: "Ausgangslage",
    areasLabel: "Umgesetzte Bereiche",
    statusLabel: "Status",
    viewCaseStudy: "Zur Case Study",
    inDevelopmentBadge: "In Entwicklung",
    items: {
      "cantus-halle": {
        title: "Cantus-Halle",
        situation:
          "Bestehender Shopify-Auftritt sollte Stall und Produktmarke Filzharmonie klarer zusammenführen.",
        areas: [
          "Website-Struktur",
          "Shopify-Theme",
          "Produkt- und Kursseiten",
          "Kontakt und Anfahrt",
        ],
        status: "In Umsetzung",
      },
      "ls-aktivstall": {
        title: "LS Aktivstall",
        situation:
          "Der Betrieb benötigte einen zentralen digitalen Auftritt zu Haltungskonzept, Anlage und Leistungen.",
        areas: [
          "Website-Struktur",
          "Responsive Website",
          "Haltung und Anlage",
          "Kontakt und Platzanfrage",
        ],
        status: "Live",
      },
      stallzentrale: {
        title: "Stallzentrale",
        situation:
          "Wiederkehrende Stallabläufe liefen über WhatsApp, Zettel, Tabellen und Einzelabsprachen.",
        areas: [
          "Buchungen",
          "Pferdeverwaltung",
          "Hofdienste",
          "Abrechnung",
          "Dashboards",
        ],
        status: "Pilotbetrieb",
      },
    },
  },
  thankYou: {
    title: "Vielen Dank, Ihre Anfrage ist angekommen.",
    body: "Ich lese sie persönlich und melde mich per E-Mail oder Telefon, um einen Termin für das Gespräch mit Ihnen abzustimmen. Möchten Sie bis dahin noch etwas ergänzen, schreiben Sie mir einfach an chris.noltemeier@gmail.com.",
    backHome: "Zur Startseite",
    projectsLink: "Ausgewählte Projekte",
  },
  resume: {
    title: "Lebenslauf",
    subtitle: "Berufliche Stationen und Ausbildung",
    backHome: "Zur Startseite",
    seoTitle: "Lebenslauf | Chris Leon Noltemeier",
    seoDescription:
      "Berufserfahrung und Ausbildung von Chris Leon Noltemeier, Web- und Softwareentwickler aus Bad Essen.",
  },
  contact: {
    label: "Projektanfrage",
    title: "Lassen Sie uns über Ihr Projekt sprechen.",
    intro:
      "Eine kurze Beschreibung reicht. Ich melde mich persönlich und sage Ihnen ehrlich, welcher nächste Schritt sinnvoll ist.",
    roleLine: "Web- und Softwareentwicklung",
    personalReply: "Persönliche Antwort",
    nameLabel: "Name",
    emailLabel: "E-Mail",
    phoneLabel: "Telefonnummer",
    optionalHint: "optional",
    messageLabel: "Nachricht",
    submitLabel: "Nachricht senden",
    submittingLabel: "Wird gesendet …",
    successMessage:
      "Vielen Dank für Ihre Nachricht. Ich melde mich so schnell wie möglich.",
    errorMessage:
      "Ihre Anfrage konnte nicht gesendet werden. Ihre Eingaben bleiben erhalten. Bitte versuchen Sie es noch einmal.",
    networkErrorMessage:
      "Keine Verbindung zum Server. Bitte prüfen Sie Ihre Internetverbindung und senden Sie die Anfrage erneut. Ihre Eingaben bleiben erhalten.",
    notConfiguredMessage:
      "Das Formular ist gerade nicht erreichbar. Ihre Eingaben bleiben erhalten.",
    rateLimitedMessage:
      "Zu viele Anfragen. Bitte warten Sie kurz und versuchen Sie es erneut.",
    turnstileFailedMessage:
      "Die Spam-Prüfung ist fehlgeschlagen. Bitte bestätigen Sie den Schutz erneut.",
    turnstileUnavailable:
      "Spam-Schutz ist lokal nicht konfiguriert. Das Formular kann erst nach Einrichtung gesendet werden.",
    validationNameRequired: "Bitte geben Sie Ihren Namen ein.",
    validationEmailRequired: "Bitte geben Sie Ihre E-Mail-Adresse ein.",
    validationEmailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    validationMessageRequired: "Bitte schreiben Sie kurz, worum es geht.",
    validationTurnstileRequired: "Bitte bestätigen Sie den Spam-Schutz.",
    turnstileUnavailableTitle: "Der Spam-Schutz lädt gerade nicht.",
    turnstileUnavailableBody:
      "Ohne ihn kann das Formular nicht gesendet werden. Ihre Eingaben bleiben auf dieser Seite erhalten. Schreiben Sie mir stattdessen direkt per E-Mail, Ihre Angaben werden dabei übernommen.",
    turnstileRetryBody:
      "Die Spam-Prüfung hat nicht geklappt. Ihre Eingaben bleiben erhalten. Bitte versuchen Sie es noch einmal oder schreiben Sie mir direkt per E-Mail.",
    turnstileRetryLabel: "Spam-Schutz erneut laden",
    mailFallbackLabel: "Anfrage per E-Mail senden",
    spamProtectionLabel: "Dieses Feld leer lassen (Spam-Schutz).",
    privacyConsentLabel:
      "Ich habe die Datenschutzerklärung gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage einverstanden.",
    validationPrivacyRequired: "Bitte bestätigen Sie die Datenschutzerklärung.",
  },
  funnel: {
    pageTitle: "Erstgespräch anfragen",
    pageTitleWebsite: "Erstgespräch zu Ihrer Website anfragen",
    pageTitleSoftware: "Erstgespräch zu Ihrem Software-Projekt anfragen",
    pageIntro:
      "Eine kurze Anfrage genügt. Ich melde mich persönlich und wir vereinbaren einen Termin für ein Gespräch von etwa 15 Minuten.",
    progressLabel: "Fortschritt",
    stepOf: "Schritt {current} von {total}",
    nextLabel: "Weiter",
    backLabel: "Zurück",
    submitLabel: "Anfrage senden",
    submitNote:
      "Sie buchen damit noch keinen Termin. Ich melde mich per E-Mail oder Telefon, um das Gespräch mit Ihnen abzustimmen.",
    needTitle: "Worum geht es?",
    needHint: "Mehrfachauswahl möglich",
    needSummaryLabel: "Ihr Vorhaben",
    needChangeLabel: "Ändern",
    needDoneLabel: "Fertig",
    needs: {
      website: {
        label: "Website",
        hint: "Neu oder Überarbeitung",
      },
      shop: {
        label: "Shopify / Shop",
        hint: "Verkauf online",
      },
      software: {
        label: "Software & Automatisierung",
        hint: "Individuelle Funktionen oder Systeme",
      },
      other: {
        label: "Etwas anderes",
        hint: "Kurz im Gespräch klären",
      },
    },
    budgetTitle: "Grober Budgetrahmen",
    budgetHint: "Freiwillig. Wenn Sie es noch nicht wissen, wählen Sie „Noch offen“.",
    budgets: {
      under15: { label: "bis 1.500 €" },
      "15to3": { label: "1.500 - 3.000 €" },
      "3to6": { label: "3.000 - 6.000 €" },
      over6: { label: "über 6.000 €" },
      unsure: { label: "Noch offen" },
    },
    budgetNotProvided: "nicht angegeben",
    detailsTitle: "Wie erreiche ich Sie?",
    messageOptionalLabel: "Worum geht es? (optional)",
    messagePlaceholder:
      "Zum Beispiel Ihre Branche, die Adresse Ihrer bisherigen Website oder was die neue Website können soll.",
    validationNeedRequired: "Bitte wählen Sie mindestens eine Option.",
    errorEmailFallback: "Sie können mir Ihre Anfrage auch direkt schreiben:",
  },
  seo: {
    title: "Chris Leon Noltemeier | Websites, Software und Automatisierung",
    description:
      "Websites, Shopify-Shops und individuelle Software aus Bad Essen. Persönlich umgesetzt für kleine Unternehmen.",
    ogTitle: "Chris Leon Noltemeier | Websites, Software und Automatisierung",
    ogDescription:
      "Websites, Shopify-Shops und individuelle Software aus Bad Essen. Persönlich umgesetzt für kleine Unternehmen.",
    ogImage: "/og-default.png",
  },
  social: {
    githubLabel: "GitHub-Profil öffnen",
    linkedinLabel: "LinkedIn-Profil öffnen",
    emailLabel: "E-Mail senden",
  },
  footer: {
    datenschutz: "Datenschutzerklärung",
    impressum: "Impressum",
    agb: "AGB",
    consentSettings: "Datenschutzeinstellungen",
    legalNavLabel: "Rechtliche Hinweise",
  },
  consent: {
    banner: {
      regionLabel: "Cookie- und Privatsphäre-Hinweis",
      title: "Ihre Privatsphäre ist uns wichtig",
      description:
        "Wir verwenden technisch notwendige Technologien, damit diese Website zuverlässig funktioniert. Optionale Statistik- und Marketing-Dienste werden nur mit Ihrer Zustimmung und nur bei konfigurierten IDs aktiviert.",
      acceptAll: "Alle akzeptieren",
      rejectAll: "Alle ablehnen",
      settings: "Einstellungen",
      privacy: "Datenschutzerklärung",
      imprint: "Impressum",
    },
    settings: {
      title: "Datenschutzeinstellungen",
      description:
        "Entscheiden Sie, welche optionalen Kategorien Sie zulassen. Notwendige Technologien sind immer aktiv.",
      close: "Einstellungen schließen",
      necessaryTitle: "Notwendig",
      necessaryDescription:
        "Technisch erforderliche Funktionen für den Betrieb der Website, Sicherheit und Ihre Einstellungen.",
      alwaysOn: "Immer aktiv",
      statisticsTitle: "Statistik",
      statisticsDescription:
        "Hilft zu verstehen, wie die Website genutzt wird. Nur mit Zustimmung aktiv.",
      marketingTitle: "Marketing",
      marketingDescription:
        "Optionale Werbe- und Conversion-Messung (z. B. Google Ads, Meta), sofern IDs konfiguriert sind. Standardmäßig deaktiviert.",
      provider: "Anbieter",
      storage: "Speicher / Cookies",
      retention: "Speicherdauer",
      privacyHint: "Datenschutzhinweis des Anbieters",
      privacy: "Datenschutzerklärung",
      imprint: "Impressum",
      save: "Auswahl speichern",
      acceptAll: "Alle akzeptieren",
      rejectAll: "Alle ablehnen",
      serviceLocale: "Spracheinstellung",
      serviceConsent: "Einwilligungsspeicher",
      serviceAnalytics: "Vercel Web Analytics",
      serviceGa: "Google Analytics (optional)",
      serviceAds: "Google Ads (optional)",
      serviceMeta: "Meta Pixel (optional)",
    },
  },
};
