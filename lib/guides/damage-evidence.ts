import type {GuideEntry} from './types';

// Practical advice only. Deposits and damage charges depend on each company's contract and local
// law, so the guide says that and gives no legal rules. Product claims match the live site.
export const damageEvidence: GuideEntry = {
  published: '2026-12-27',
  updated: '2026-12-27',
  landing: 'motorhome',
  en: {
    title: 'How to document damage on rental campervans',
    metaTitle: 'How to document damage on rental campervans',
    description: 'How campervan and motorhome rental companies can document damage so disputes are settled with evidence: photos, readings and records at pickup and return.',
    intro: 'When a guest brings a van back with a new dent, the question is rarely whether the dent is there. It is whether it was there before. The answer depends on what you recorded at pickup. This guide covers how to build a record that holds up, without slowing your handovers down.',
    blocks: [
      {type: 'h2', text: 'Start with the pickup, not the return'},
      {type: 'p', text: 'Damage evidence is made at pickup. If the record from the start of the rental is incomplete, even a perfect set of return photos proves little. Treat the pickup check as the most important part of the process.'},
      {type: 'list', items: [
        'Photograph all four sides, the front and the back',
        'Record existing damage close up, each with a short note',
        'Show the guest the existing damage before they drive away',
        'Ask the guest to confirm the condition, for example by signing the checklist',
      ]},

      {type: 'h2', text: 'Take photos that prove something'},
      {type: 'checklist', items: [
        'One wide shot that shows where on the van, then a close-up of the damage itself',
        'The same angles at pickup and return, so the two can be compared',
        'Good light: move the van out of the shade if you need to',
        'Something for scale next to small chips and scratches, such as a coin',
        'The original photos kept, with their date and time',
      ]},
      {type: 'tip', text: 'A close-up of a scratch on its own is easy to question. A wide shot of the whole side followed by the close-up is much harder to argue with.'},

      {type: 'h2', text: 'Record the readings as well'},
      {type: 'p', text: 'Not every dispute is about bodywork. Fuel, mileage and missing equipment cause just as many conversations. Record the mileage, the fuel or charge level and the inventory at both ends of the rental, ideally with a photo of the dashboard.'},

      {type: 'h2', text: 'Write it down at the time'},
      {type: 'p', text: 'Notes written days later are easy to doubt. Record new damage while the guest is still there, describe it in plain words (where it is, what it is, how big), and give the guest the chance to see it. If the guest reports a problem during the trip, keep their message and photos with the booking too.'},

      {type: 'h2', text: 'Keep the record together'},
      {type: 'p', text: 'Photos on a staff member\'s phone, notes on paper and the booking in another system make it hard to put the story together months later. Keep everything for one rental in one place, linked to the booking:'},
      {type: 'list', items: [
        'The pickup checklist with its photos',
        'The return checklist with its photos',
        'Problem reports from the guest during the trip',
        'The signed rental contract and your terms',
      ]},

      {type: 'h2', text: 'Settle it calmly'},
      {type: 'p', text: 'When the record is clear, most conversations are short: you show the pickup photo and the return photo side by side. How you charge for damage, and what you may keep from a deposit, depends on your contract and on the law where you operate. Set it out clearly in your terms, and get advice if you are unsure.'},
      {type: 'p', text: 'CamperFlow keeps this record for you: checklists with photos at pickup and return, damage and condition records on the vehicle and the booking, and guest problem reports with photos. Completed checklists are locked, so they cannot be changed afterwards. With the Digital contracts add-on, the signed contract, checklists, photos and guest reports are bundled into one evidence package.'},
    ],
    ctaTitle: 'Keep evidence from every handover',
    ctaBody: 'Checklists with photos, locked once completed, for every pickup and return. Try CamperFlow free for {days} days, no card needed.',
  },
  de: {
    title: 'Schäden am Wohnmobil dokumentieren: ein Leitfaden für Vermieter',
    metaTitle: 'Schäden am Mietcamper und Wohnmobil dokumentieren',
    description: 'Schäden am Mietcamper so dokumentieren, dass Streitfälle mit Nachweisen geklärt werden: Fotos, Werte und Protokolle bei Abholung und Rückgabe.',
    intro: 'Bringt ein Gast das Fahrzeug mit einer neuen Delle zurück, ist selten die Frage, ob die Delle da ist. Die Frage ist, ob sie vorher schon da war. Die Antwort hängt davon ab, was Sie bei der Abholung festgehalten haben. Dieser Leitfaden zeigt, wie Sie einen belastbaren Nachweis aufbauen, ohne Ihre Übergaben zu verlangsamen.',
    blocks: [
      {type: 'h2', text: 'Bei der Abholung anfangen, nicht bei der Rückgabe'},
      {type: 'p', text: 'Der Nachweis für Schäden entsteht bei der Abholung. Ist das Protokoll vom Mietbeginn lückenhaft, beweisen selbst perfekte Rückgabefotos wenig. Behandeln Sie den Check bei der Abholung als wichtigsten Teil des Ablaufs.'},
      {type: 'list', items: [
        'Alle vier Seiten fotografieren, vorne und hinten',
        'Bestehende Schäden aus der Nähe festhalten, jeweils mit kurzer Notiz',
        'Dem Gast die Vorschäden zeigen, bevor er losfährt',
        'Den Gast den Zustand bestätigen lassen, zum Beispiel mit Unterschrift auf der Checkliste',
      ]},

      {type: 'h2', text: 'Fotos, die etwas beweisen'},
      {type: 'checklist', items: [
        'Eine Übersichtsaufnahme, die zeigt, wo am Fahrzeug, dann eine Nahaufnahme des Schadens',
        'Dieselben Blickwinkel bei Abholung und Rückgabe, damit sich beides vergleichen lässt',
        'Gutes Licht: das Fahrzeug notfalls aus dem Schatten fahren',
        'Bei kleinen Steinschlägen und Kratzern etwas zum Größenvergleich daneben, etwa eine Münze',
        'Die Originalfotos mit Datum und Uhrzeit aufbewahren',
      ]},
      {type: 'tip', text: 'Eine Nahaufnahme eines Kratzers allein lässt sich leicht anzweifeln. Eine Übersicht der ganzen Seite und danach die Nahaufnahme ist deutlich schwerer zu bestreiten.'},

      {type: 'h2', text: 'Auch die Werte festhalten'},
      {type: 'p', text: 'Nicht jeder Streit dreht sich um die Karosserie. Tankstand, Kilometer und fehlendes Zubehör sorgen genauso oft für Gesprächsbedarf. Halten Sie Kilometerstand, Tank- oder Ladestand und Inventar bei Abholung und Rückgabe fest, am besten mit einem Foto vom Armaturenbrett.'},

      {type: 'h2', text: 'Sofort aufschreiben'},
      {type: 'p', text: 'Notizen, die Tage später entstehen, lassen sich leicht anzweifeln. Erfassen Sie neue Schäden, solange der Gast noch da ist, beschreiben Sie sie in einfachen Worten (wo, was, wie groß) und geben Sie dem Gast die Möglichkeit, sie anzusehen. Meldet der Gast unterwegs ein Problem, legen Sie seine Nachricht und Fotos ebenfalls zur Buchung.'},

      {type: 'h2', text: 'Alles an einem Ort'},
      {type: 'p', text: 'Fotos auf dem Handy eines Mitarbeiters, Notizen auf Papier und die Buchung in einem anderen System machen es schwer, den Ablauf Monate später nachzuvollziehen. Bewahren Sie alles zu einer Vermietung an einem Ort auf, verknüpft mit der Buchung:'},
      {type: 'list', items: [
        'Die Checkliste der Abholung mit Fotos',
        'Die Checkliste der Rückgabe mit Fotos',
        'Problemmeldungen des Gastes während der Reise',
        'Den unterschriebenen Mietvertrag und Ihre Bedingungen',
      ]},

      {type: 'h2', text: 'Ruhig klären'},
      {type: 'p', text: 'Ist der Nachweis eindeutig, sind die meisten Gespräche kurz: Sie zeigen das Foto der Abholung und das der Rückgabe nebeneinander. Wie Sie Schäden berechnen und was Sie von einer Kaution einbehalten dürfen, hängt von Ihrem Vertrag und vom Recht an Ihrem Standort ab. Regeln Sie es klar in Ihren Bedingungen und holen Sie im Zweifel Rat ein.'},
      {type: 'p', text: 'CamperFlow führt diesen Nachweis für Sie: Checklisten mit Fotos bei Abholung und Rückgabe, Schadens- und Zustandsprotokolle beim Fahrzeug und bei der Buchung sowie Problemmeldungen der Gäste mit Fotos. Abgeschlossene Checklisten werden gesperrt und lassen sich nachträglich nicht ändern. Mit dem Add-on Digitale Verträge werden unterschriebener Vertrag, Checklisten, Fotos und Gästemeldungen zu einem Nachweispaket gebündelt.'},
    ],
    ctaTitle: 'Nachweise von jeder Übergabe',
    ctaBody: 'Checklisten mit Fotos, nach Abschluss gesperrt, für jede Abholung und Rückgabe. Testen Sie CamperFlow {days} Tage kostenlos, keine Karte nötig.',
  },
};
