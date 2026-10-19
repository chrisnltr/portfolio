# Release-Checkliste Landingpage `/website-erstellen-lassen`

Gilt für den Release-Stand aus den Commits „feat(landing) …“, „fix(analytics) …“ und „fix(contact) …“ (Oktober 2026). Production erst nach ausdrücklicher Freigabe.

## 1. Turnstile für die Preview freigeben (einmalig, Cloudflare)

Befund: Preview und Production verwenden denselben Turnstile-Sitekey. Auf einer `*.vercel.app`-Preview meldet das Widget **110200 (Domain not authorized)**, weil dieser Hostname nicht in der Hostnamen-Liste des Widgets steht. Jede Vercel-Preview hat einen neuen, zufälligen Hostnamen – deshalb wird die Preview zusätzlich unter einem **festen Alias** erreichbar gemacht.

- Fester Preview-Alias: `chrisnoltemeier-preview.vercel.app` (per `vercel alias set <deployment-url> chrisnoltemeier-preview.vercel.app` auf die jeweils zu prüfende Preview zeigen lassen).
- Cloudflare Dashboard → Turnstile → Widget dieser Website → **Hostname Management** → genau diesen einen Hostnamen hinzufügen (z. B. `chrisnoltemeier-preview.vercel.app`).
- **Nicht** `vercel.app` eintragen (würde jede Vercel-Seite freigeben).
- Strenger (optional): eigenes Widget „chrisnoltemeier Preview“ nur mit diesem Hostnamen anlegen und in Vercel **nur für die Umgebung „Preview“** `NEXT_PUBLIC_TURNSTILE_SITE_KEY` und `TURNSTILE_SECRET_KEY` setzen. Production-Schlüssel bleiben unverändert. Danach neu deployen (der Sitekey wird beim Build übernommen).
- Server-Verifikation bleibt unverändert aktiv (`siteverify`, Secret serverseitig). Abgelehnte Tokens werden mit Fehlercode und Hostname geloggt (Vercel → Logs → „Turnstile verification rejected“).

Solange der Hostname nicht freigegeben ist, zeigt das Formular auf der Preview die Meldung „Der Spam-Schutz lädt gerade nicht“ mit Fehlercode und E-Mail-Alternative. Absenden ist dann nicht möglich (gewollt).

## 2. Markierter Versandtest (erst nach Freigabe ausführen)

Die Preview nutzt **echte** Resend-Zugangsdaten und den echten Empfänger. Ein Absenden verschickt eine echte E-Mail. GA4/Ads-IDs sind auf der Preview nicht gesetzt → keine Ads-Conversion.

1. Alias-URL `…/kontakt?projekt=website` öffnen, Cookie-Banner „Alle ablehnen“.
2. Eingaben:
   - Name: `TEST Versandprüfung Release`
   - E-Mail: eigene Adresse
   - Nachricht: `TEST – Versandtest Landing-Release, Datum/Uhrzeit, bitte ignorieren`
3. Datenschutz bestätigen, Turnstile lösen (manuell), „Anfrage senden“.
4. Nachweise getrennt festhalten:

| Stufe | Nachweis |
|---|---|
| API-Erfolg | Weiterleitung auf `/danke`; DevTools → Netzwerk → `POST /api/contact` = 200 mit `requestId` |
| Resend-Annahme | `requestId` ist die Resend-E-Mail-ID; Resend-Dashboard → Emails → Eintrag mit dieser ID, Status „sent“/„delivered“ |
| Tatsächliche Zustellung | Mail mit Betreff „Erstgespräch-Anfrage von TEST Versandprüfung Release“ im Posteingang von `CONTACT_TO_EMAIL` (auch Spam-Ordner prüfen) |
| Ads-Conversion | auf der Preview **nicht** erwartet (keine IDs). In Production nur bei echtem Anzeigenkontakt + Marketing-Consent |

Fehlerfall: Bei Resend-Fehler antwortet die API mit 500, das Formular zeigt „Ihre Anfrage konnte nicht gesendet werden“, die Eingaben bleiben, keine Erfolgsmeldung, keine Conversion.

## 3. Vor Production

- [ ] Hostname-Freigabe (Abschnitt 1) und Versandtest (Abschnitt 2) bestanden
- [ ] Ausdrückliche Freigabe für Production
- [ ] Deployment-Datum notieren (Vergleichszeiträume, Funnel-Umbau: `step_name` statt `step_number` vergleichen)
- [ ] Nach Livegang: Turnstile auf `chrisnoltemeier.de` laden lassen (kein Fehlercode), Google-Tag-Assistant mit Marketing-Consent – Tag lädt, **keine** Testanfrage nur für die Conversion-Statistik
