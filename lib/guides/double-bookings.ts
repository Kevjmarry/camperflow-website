import type {GuideEntry} from './types';

// Practical advice only: no statistics and no platform names.
// Product claims match the live site: one timeline per vehicle, imports from a file or another
// system, calendar sync by iCal, iCal export and the availability widget.
export const doubleBookings: GuideEntry = {
  published: '2026-12-31',
  updated: '2026-12-31',
  landing: 'campervan',
  en: {
    title: 'How to avoid double bookings when you rent campervans on several platforms',
    metaTitle: 'Avoid double bookings in campervan rental',
    description: 'How campervan rental companies avoid double bookings across platforms, their own website and phone bookings: one calendar per van, sync, buffers and checks.',
    intro: 'A double booking is one of the worst calls a rental company can make: two guests, one van, and someone\'s holiday about to fall apart. It rarely happens because someone is careless. It happens because bookings arrive from several places and no single calendar shows all of them. The fix is less about effort and more about having one place that is always right.',
    blocks: [
      {type: 'h2', text: 'Why double bookings happen'},
      {type: 'list', items: [
        'Bookings come from several platforms, your own website, phone calls and emails',
        'Each platform only knows about its own bookings',
        'Calendars are updated by hand, and someone forgets or is on holiday',
        'Calendar sync between systems is not instant, so two guests can book the same dates in the gap',
        'A booking is changed or extended in one place but not in the others',
      ]},

      {type: 'h2', text: 'One calendar that is always right'},
      {type: 'p', text: 'Pick one calendar per van as the master: the one your team trusts, where every booking ends up, whatever its source. Everything else, platform calendars included, follows it. If staff have to check three places before saying yes to a phone booking, sooner or later someone will check only one.'},
      {type: 'checklist', items: [
        'Every van has exactly one master calendar',
        'Every booking goes in, whichever platform, website or phone call it came from',
        'Changes, extensions and cancellations are made in the master calendar first',
        'Staff check the master calendar, and only the master calendar, before confirming',
      ]},

      {type: 'h2', text: 'Connect your platforms by calendar sync'},
      {type: 'p', text: 'Many booking platforms can share a van\'s calendar as an iCal link and read other calendars the same way. Connect each platform both ways: its bookings flow into your master calendar, and your master calendar flows out to the platform, so dates booked elsewhere show as unavailable there.'},
      {type: 'p', text: 'iCal sync is not instant. Each system fetches the other\'s calendar every so often, and how often depends on the platform. For most bookings this is fine, but it leaves a window in which the same dates can be booked twice.'},
      {type: 'tip', text: 'After connecting a calendar, make a test booking or block on one side and check that it appears on the other. A link that was pasted into the wrong van is easy to miss until it causes a double booking.'},

      {type: 'h2', text: 'Close the gaps'},
      {type: 'list', items: [
        'For last-minute dates, block the van everywhere by hand as soon as a booking comes in, instead of waiting for the sync',
        'Consider request-to-book instead of instant booking on channels with slow sync, so you can check before confirming',
        'Block maintenance, repairs and your own use in the master calendar, so they reach every platform too',
        'Leave enough time between a return and the next pickup for cleaning and checks',
        'Once a week, compare each platform\'s calendar with the master calendar for the coming weeks',
      ]},

      {type: 'h2', text: 'If a double booking happens anyway'},
      {type: 'p', text: 'Call the guest who booked second as soon as you notice, not just before pickup. Offer what you can: another van, other dates or a full refund, and say plainly what happened. Then find out which link or step failed and fix it, so it doesn\'t happen again.'},

      {type: 'h2', text: 'All bookings on one timeline'},
      {type: 'p', text: 'In CamperFlow, every booking for a van sits on one timeline, whether you entered it by hand, imported it from a file or another system, or synced it by iCal. Each van\'s calendar can be exported by iCal, so platforms see when it is taken, and the availability widget shows guests on your own website which dates are free.'},
      {type: 'link', href: '/features', text: 'See all CamperFlow features'},
    ],
    ctaTitle: 'See every booking for every van in one place',
    ctaBody: 'Try CamperFlow free for {days} days, no card needed.',
  },
  de: {
    title: 'Doppelbuchungen vermeiden, wenn Sie Wohnmobile über mehrere Plattformen vermieten',
    metaTitle: 'Doppelbuchungen in der Wohnmobilvermietung vermeiden',
    description: 'Wie Campervermietungen Doppelbuchungen über Plattformen, eigene Website und Telefon vermeiden: ein Kalender pro Fahrzeug, Sync, Puffer und Kontrollen.',
    intro: 'Eine Doppelbuchung führt zu einem der schlimmsten Anrufe, die ein Vermieter machen kann: zwei Gäste, ein Fahrzeug, und ein Urlaub, der gleich platzt. Sie passiert selten, weil jemand nachlässig ist. Sie passiert, weil Buchungen aus mehreren Quellen kommen und kein einzelner Kalender alle zeigt. Die Lösung ist weniger eine Frage des Aufwands als eines Ortes, der immer stimmt.',
    blocks: [
      {type: 'h2', text: 'Wie Doppelbuchungen entstehen'},
      {type: 'list', items: [
        'Buchungen kommen über mehrere Plattformen, Ihre eigene Website, per Telefon und per E-Mail',
        'Jede Plattform kennt nur ihre eigenen Buchungen',
        'Kalender werden von Hand gepflegt, und jemand vergisst es oder ist im Urlaub',
        'Die Kalendersynchronisierung zwischen Systemen läuft nicht sofort, sodass in der Lücke zwei Gäste dieselben Termine buchen können',
        'Eine Buchung wird an einer Stelle geändert oder verlängert, an den anderen aber nicht',
      ]},

      {type: 'h2', text: 'Ein Kalender, der immer stimmt'},
      {type: 'p', text: 'Legen Sie pro Fahrzeug einen Kalender als Hauptkalender fest: den, dem Ihr Team vertraut und in dem jede Buchung landet, egal woher sie kommt. Alles andere, auch die Kalender der Plattformen, richtet sich danach. Wenn Ihr Team vor der Zusage einer telefonischen Buchung an drei Stellen nachsehen muss, schaut früher oder später jemand nur an einer nach.'},
      {type: 'checklist', items: [
        'Jedes Fahrzeug hat genau einen Hauptkalender',
        'Jede Buchung kommt hinein, egal ob über eine Plattform, die Website oder per Telefon',
        'Änderungen, Verlängerungen und Stornierungen werden zuerst im Hauptkalender eingetragen',
        'Das Team prüft vor jeder Zusage den Hauptkalender, und nur den Hauptkalender',
      ]},

      {type: 'h2', text: 'Plattformen per Kalendersynchronisierung verbinden'},
      {type: 'p', text: 'Viele Buchungsplattformen können den Kalender eines Fahrzeugs als iCal-Link teilen und andere Kalender auf demselben Weg einlesen. Verbinden Sie jede Plattform in beide Richtungen: Ihre Buchungen fließen in Ihren Hauptkalender, und Ihr Hauptkalender fließt zur Plattform, sodass anderswo gebuchte Termine dort als belegt erscheinen.'},
      {type: 'p', text: 'iCal-Synchronisierung läuft nicht sofort. Jedes System ruft den Kalender des anderen in gewissen Abständen ab, und wie oft, hängt von der Plattform ab. Für die meisten Buchungen ist das in Ordnung, aber es bleibt ein Zeitfenster, in dem dieselben Termine doppelt gebucht werden können.'},
      {type: 'tip', text: 'Machen Sie nach dem Verbinden eines Kalenders eine Testbuchung oder Sperre auf einer Seite und prüfen Sie, ob sie auf der anderen erscheint. Ein Link, der beim falschen Fahrzeug eingefügt wurde, fällt leicht erst auf, wenn er eine Doppelbuchung verursacht.'},

      {type: 'h2', text: 'Die Lücken schließen'},
      {type: 'list', items: [
        'Bei kurzfristigen Terminen das Fahrzeug überall von Hand sperren, sobald eine Buchung eingeht, statt auf die Synchronisierung zu warten',
        'Auf Kanälen mit langsamer Synchronisierung Buchungsanfragen statt Sofortbuchung erwägen, damit Sie vor der Zusage prüfen können',
        'Wartung, Reparaturen und Eigennutzung im Hauptkalender sperren, damit sie ebenfalls auf jeder Plattform ankommen',
        'Zwischen Rückgabe und nächster Abholung genug Zeit für Reinigung und Prüfungen einplanen',
        'Einmal pro Woche den Kalender jeder Plattform mit dem Hauptkalender für die kommenden Wochen vergleichen',
      ]},

      {type: 'h2', text: 'Wenn es trotzdem zu einer Doppelbuchung kommt'},
      {type: 'p', text: 'Rufen Sie den Gast, der als Zweiter gebucht hat, an, sobald Sie es bemerken, nicht erst kurz vor der Abholung. Bieten Sie an, was Sie können: ein anderes Fahrzeug, andere Termine oder die volle Erstattung, und sagen Sie offen, was passiert ist. Finden Sie dann heraus, welcher Link oder Schritt versagt hat, und beheben Sie den Fehler, damit es nicht wieder passiert.'},

      {type: 'h2', text: 'Alle Buchungen auf einer Zeitleiste'},
      {type: 'p', text: 'In CamperFlow steht jede Buchung eines Fahrzeugs auf einer Zeitleiste, ob Sie sie von Hand angelegt, aus einer Datei oder einem anderen System importiert oder per iCal synchronisiert haben. Den Kalender jedes Fahrzeugs können Sie per iCal exportieren, damit Plattformen sehen, wann es belegt ist, und das Verfügbarkeits-Widget zeigt Gästen auf Ihrer eigenen Website, welche Termine frei sind.'},
      {type: 'link', href: '/features', text: 'Alle Funktionen von CamperFlow ansehen'},
    ],
    ctaTitle: 'Jede Buchung für jedes Fahrzeug an einem Ort',
    ctaBody: 'Testen Sie CamperFlow {days} Tage kostenlos, keine Karte nötig.',
  },
};
