import type {GuideEntry} from './types';

// A method, not prices: no example amounts, no market rates and no statistics.
// Product claims match the live site (Online booking add-on: per night or per day, season
// calendar, minimum nights, extras, packages, return-guest discounts, full payment or deposit).
export const pricing: GuideEntry = {
  published: '2026-12-31',
  updated: '2026-12-31',
  landing: 'motorhome',
  en: {
    title: 'How to price your campervan rental: seasons, minimum stays and extras',
    metaTitle: 'How to price a campervan rental',
    description: 'A practical way to set campervan and motorhome rental prices: know your costs, set seasons and minimum stays, price extras and write the rules down once.',
    intro: 'Many rental companies set their first prices by looking at what others charge and then adjust by feel. That is a reasonable start, but it leaves money on the table in busy weeks and empty vans in quiet ones. A clear pricing structure, written down once, is easier to run, easier for guests to understand and easier to change when you learn more.',
    blocks: [
      {type: 'h2', text: 'Start with your costs'},
      {type: 'p', text: 'Before you look at anyone else\'s prices, work out what a van costs you over a year and how many nights you can realistically rent it. Your price per night has to cover that, with a margin, across the nights you actually expect to sell, not the nights in the calendar.'},
      {type: 'checklist', items: [
        'Financing or depreciation of the van',
        'Insurance, road tax, inspections and registration',
        'Servicing, tyres, repairs and the parts that wear out',
        'Cleaning, laundry and consumables for every rental',
        'Payment fees and platform commission, where they apply',
        'Your own time and your staff\'s for handovers and admin',
        'Parking or storage, off-season included',
      ]},

      {type: 'h2', text: 'Per night or per day'},
      {type: 'p', text: 'Pick one and use it everywhere: on your website, in your terms and in every quote. Per night is what most guests know from hotels and booking platforms. Per day can suit you better if pickup and return times vary a lot. What matters most is that guests can work out the total for their dates without having to ask.'},

      {type: 'h2', text: 'Set your seasons'},
      {type: 'p', text: 'Demand for campervans is very uneven across the year, so one price all year either scares guests off in quiet months or sells your best weeks too cheaply. Three or four seasons are usually enough to start with.'},
      {type: 'list', items: [
        'High season: school holidays and the weeks you always sell out',
        'Mid season: the weeks around high season, when demand is good but not guaranteed',
        'Low season: the quiet months, if you rent at all',
        'Special dates, such as public holidays or local events, can be a season of their own',
      ]},
      {type: 'tip', text: 'Check last year\'s bookings: which weeks sold first, and which stayed empty? Your seasons should follow your own bookings, not just the calendar.'},

      {type: 'h2', text: 'Minimum stays'},
      {type: 'p', text: 'Every rental costs you a handover, a return and a clean, however short it is. A minimum stay makes sure each one is worth it. Many companies use a longer minimum in high season, when every week can be sold in full, and a shorter one in quiet months, when a weekend rental is better than an empty van. Make sure your minimum stays fit with your pickup and return days, so you don\'t end up with gaps nobody can book.'},

      {type: 'h2', text: 'Extras and packages'},
      {type: 'p', text: 'Extras let guests pay for what they actually use, and keep your base price competitive. Price each one by what it costs you to provide, clean and replace, and decide whether it is charged per rental or per night.'},
      {type: 'list', items: [
        'Bedding and towels',
        'Camping furniture and kitchen kit',
        'Bike rack or bikes',
        'Bringing a pet',
        'Final cleaning',
        'Extra driver',
      ]},
      {type: 'p', text: 'If most guests book the same few extras, combine them into a package at a single price. It is simpler for guests to choose and quicker for you to prepare.'},

      {type: 'h2', text: 'Discounts and payment terms'},
      {type: 'list', items: [
        'Returning guests: a small discount is a reason to book with you directly next time',
        'Long stays: a lower price per night for longer rentals can fill your quiet weeks',
        'Payment: full payment when booking, or a deposit and the rest before pickup',
        'Cancellations: what guests get back, and up to when',
      ]},

      {type: 'h2', text: 'Write the rules down once'},
      {type: 'p', text: 'Put your seasons, minimum stays, extras, discounts and payment terms in one place, and make sure your website, your platforms and your team all use the same version. Then every quote is the same, whoever writes it, and changing a price means changing it once.'},

      {type: 'h2', text: 'Your price rules in your booking widget'},
      {type: 'p', text: 'With CamperFlow\'s Online booking add-on, you set prices per night or per day, seasons on a season calendar, minimum nights, extras, packages and return-guest discounts, and ask for full payment or a deposit. The widget on your own website shows guests the total for their dates straight away, worked out by your rules.'},
      {type: 'link', href: '/online-booking', text: 'See how the Online booking add-on works'},
    ],
    ctaTitle: 'Show guests the right price, every time',
    ctaBody: 'Try CamperFlow with the Online booking add-on free for {days} days, no card needed.',
  },
  de: {
    title: 'Preise für Ihre Wohnmobilvermietung festlegen: Saisons, Mindestmietdauer und Extras',
    metaTitle: 'Preise für die Wohnmobilvermietung festlegen',
    description: 'So legen Sie Preise für Camper- und Wohnmobilvermietung fest: Kosten kennen, Saisons und Mindestmietdauer bestimmen, Extras bepreisen, Regeln aufschreiben.',
    intro: 'Viele Vermieter legen ihre ersten Preise fest, indem sie schauen, was andere verlangen, und passen sie dann nach Gefühl an. Das ist ein vernünftiger Anfang, aber so verschenken Sie in gefragten Wochen Geld und haben in ruhigen Wochen leere Fahrzeuge. Eine klare Preisstruktur, einmal aufgeschrieben, ist einfacher zu handhaben, für Gäste leichter zu verstehen und leichter anzupassen, wenn Sie dazulernen.',
    blocks: [
      {type: 'h2', text: 'Mit Ihren Kosten beginnen'},
      {type: 'p', text: 'Bevor Sie sich die Preise anderer ansehen, rechnen Sie aus, was ein Fahrzeug Sie im Jahr kostet und wie viele Nächte Sie es realistisch vermieten können. Ihr Preis pro Nacht muss das mit einer Marge decken, verteilt auf die Nächte, die Sie voraussichtlich tatsächlich verkaufen, nicht auf alle Nächte im Kalender.'},
      {type: 'checklist', items: [
        'Finanzierung oder Wertverlust des Fahrzeugs',
        'Versicherung, Kfz-Steuer, technische Prüfungen und Zulassung',
        'Wartung, Reifen, Reparaturen und Verschleißteile',
        'Reinigung, Wäsche und Verbrauchsmaterial für jede Vermietung',
        'Zahlungsgebühren und Plattformprovision, wo sie anfallen',
        'Ihre eigene Zeit und die Ihres Teams für Übergaben und Verwaltung',
        'Stellplatz oder Unterstellung, auch außerhalb der Saison',
      ]},

      {type: 'h2', text: 'Pro Nacht oder pro Tag'},
      {type: 'p', text: 'Entscheiden Sie sich für eins und nutzen Sie es überall: auf Ihrer Website, in Ihren Bedingungen und in jedem Angebot. Pro Nacht kennen die meisten Gäste von Hotels und Buchungsplattformen. Pro Tag kann besser zu Ihnen passen, wenn Abhol- und Rückgabezeiten stark schwanken. Am wichtigsten ist, dass Gäste den Gesamtpreis für ihre Termine ausrechnen können, ohne nachfragen zu müssen.'},

      {type: 'h2', text: 'Saisons festlegen'},
      {type: 'p', text: 'Die Nachfrage nach Wohnmobilen ist über das Jahr sehr ungleich verteilt. Ein Preis für das ganze Jahr schreckt Gäste in ruhigen Monaten ab oder verkauft Ihre besten Wochen zu billig. Drei oder vier Saisons reichen für den Anfang meist aus.'},
      {type: 'list', items: [
        'Hochsaison: Schulferien und die Wochen, die immer ausgebucht sind',
        'Zwischensaison: die Wochen rund um die Hochsaison, wenn die Nachfrage gut, aber nicht sicher ist',
        'Nebensaison: die ruhigen Monate, falls Sie dann überhaupt vermieten',
        'Besondere Termine wie Feiertage oder lokale Veranstaltungen können eine eigene Saison sein',
      ]},
      {type: 'tip', text: 'Sehen Sie sich die Buchungen des letzten Jahres an: Welche Wochen waren zuerst weg, und welche blieben leer? Ihre Saisons sollten Ihren eigenen Buchungen folgen, nicht nur dem Kalender.'},

      {type: 'h2', text: 'Mindestmietdauer'},
      {type: 'p', text: 'Jede Vermietung kostet Sie eine Übergabe, eine Rückgabe und eine Reinigung, egal wie kurz sie ist. Eine Mindestmietdauer sorgt dafür, dass sich jede lohnt. Viele Vermieter setzen in der Hochsaison eine längere Mindestmietdauer an, wenn sich jede Woche komplett verkaufen lässt, und in ruhigen Monaten eine kürzere, wenn eine Wochenendmiete besser ist als ein leeres Fahrzeug. Achten Sie darauf, dass Ihre Mindestmietdauer zu Ihren Abhol- und Rückgabetagen passt, damit keine Lücken entstehen, die niemand buchen kann.'},

      {type: 'h2', text: 'Extras und Pakete'},
      {type: 'p', text: 'Mit Extras zahlen Gäste für das, was sie wirklich nutzen, und Ihr Grundpreis bleibt wettbewerbsfähig. Bepreisen Sie jedes Extra danach, was Bereitstellung, Reinigung und Ersatz Sie kosten, und entscheiden Sie, ob es pro Vermietung oder pro Nacht berechnet wird.'},
      {type: 'list', items: [
        'Bettwäsche und Handtücher',
        'Campingmöbel und Küchenausstattung',
        'Fahrradträger oder Fahrräder',
        'Mitnahme eines Haustiers',
        'Endreinigung',
        'Zusätzlicher Fahrer',
      ]},
      {type: 'p', text: 'Wenn die meisten Gäste dieselben paar Extras buchen, fassen Sie sie zu einem Paket mit einem Preis zusammen. Das ist für Gäste einfacher zu wählen und für Sie schneller vorzubereiten.'},

      {type: 'h2', text: 'Rabatte und Zahlungsbedingungen'},
      {type: 'list', items: [
        'Stammgäste: Ein kleiner Rabatt ist ein Grund, beim nächsten Mal direkt bei Ihnen zu buchen',
        'Lange Mieten: Ein niedrigerer Preis pro Nacht für längere Vermietungen kann Ihre ruhigen Wochen füllen',
        'Zahlung: voller Betrag bei der Buchung oder eine Anzahlung und der Rest vor der Abholung',
        'Stornierungen: was Gäste zurückbekommen, und bis wann',
      ]},

      {type: 'h2', text: 'Die Regeln einmal aufschreiben'},
      {type: 'p', text: 'Halten Sie Saisons, Mindestmietdauer, Extras, Rabatte und Zahlungsbedingungen an einer Stelle fest und sorgen Sie dafür, dass Ihre Website, Ihre Plattformen und Ihr Team dieselbe Fassung nutzen. Dann ist jedes Angebot gleich, egal wer es schreibt, und einen Preis ändern Sie nur an einer Stelle.'},

      {type: 'h2', text: 'Ihre Preisregeln im Buchungs-Widget'},
      {type: 'p', text: 'Mit dem Add-on Online-Buchung von CamperFlow legen Sie Preise pro Nacht oder pro Tag fest, Saisons in einem Saisonkalender, Mindestnächte, Extras, Pakete und Stammgastrabatte, und verlangen den vollen Betrag oder eine Anzahlung. Das Widget auf Ihrer eigenen Website zeigt Gästen sofort den Gesamtpreis für ihre Termine, berechnet nach Ihren Regeln.'},
      {type: 'link', href: '/online-booking', text: 'So funktioniert das Add-on Online-Buchung'},
    ],
    ctaTitle: 'Gästen jedes Mal den richtigen Preis zeigen',
    ctaBody: 'Testen Sie CamperFlow mit dem Add-on Online-Buchung {days} Tage kostenlos, keine Karte nötig.',
  },
};
