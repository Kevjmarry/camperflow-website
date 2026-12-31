import type {GuideEntry} from './types';

// Practical advice only: no example amounts, no statistics and no legal advice (the guide says
// to have terms checked by a lawyer). Product claims match the live site: km allowance per van
// and season or unlimited, a deposit that can depend on the guest's country (Online booking),
// pickup and return checklists with photos, Digital contracts with the company's own text.
export const depositMileage: GuideEntry = {
  published: '2026-12-31',
  updated: '2026-12-31',
  landing: 'motorhome',
  en: {
    title: 'Security deposit and mileage rules for campervan rentals',
    metaTitle: 'Campervan rental deposit and mileage rules',
    description: 'How campervan and motorhome rental companies set a security deposit and km allowance, explain them to guests and settle them fairly at return.',
    intro: 'The security deposit and the mileage rules are where guests and rental companies most often end up disagreeing, usually at return, when everyone is tired and the next guest is waiting. Most of those arguments can be avoided by rules that are clear before the booking, recorded at pickup and applied the same way every time.',
    blocks: [
      {type: 'h2', text: 'What the security deposit is for'},
      {type: 'p', text: 'The deposit covers what the rental price doesn\'t: damage below the insurance excess, missing equipment, a van returned dirty or with an empty tank, extra kilometres and fines that arrive later. Decide what it covers, write it down, and make sure the amount is in proportion to those risks and to your insurance excess.'},
      {type: 'checklist', items: [
        'The amount, and whether it differs by van, season or guest',
        'What it covers, item by item',
        'How it is paid: card hold, card payment, bank transfer or cash',
        'When it is taken: at booking, before pickup or at pickup',
        'When and how it is returned, and how long that takes',
        'What happens with fines or damage found after the return',
      ]},
      {type: 'tip', text: 'Some companies ask a higher deposit from guests from further away, because recovering costs after the trip is harder. If you do, say so clearly before the booking, not at pickup.'},

      {type: 'h2', text: 'Mileage: unlimited or an allowance'},
      {type: 'p', text: 'Unlimited kilometres are simple to explain and attractive to guests, but long trips mean more wear, more servicing and a van that loses value faster. A km allowance with a price for every extra kilometre keeps that in check. Many companies use an allowance per day or per rental, and some make it more generous in quiet months or for longer stays.'},
      {type: 'list', items: [
        'The allowance: per day or per rental, and whether it changes by season',
        'The price for each kilometre over the allowance',
        'Whether unused kilometres carry over between days',
        'Any optional package for guests planning a long trip',
      ]},

      {type: 'h2', text: 'Tell guests before they book'},
      {type: 'p', text: 'A deposit or mileage rule a guest first hears about at pickup feels like a hidden cost, even when it is fair. Show both on your website next to the price, include them in the booking confirmation and in your terms, and repeat them in the message before pickup. Have your terms checked by a lawyer who knows rental law in your country.'},

      {type: 'h2', text: 'Record everything at pickup'},
      {type: 'p', text: 'You can only settle a deposit fairly if you know exactly what the van was like when it left. Record the same things at every pickup, with photos, and let the guest see what you record.'},
      {type: 'checklist', items: [
        'Odometer reading, photographed',
        'Fuel or charge level, photographed',
        'Existing damage, photographed up close',
        'Equipment that goes with the van',
        'The guest\'s signature on the handover, with the readings',
      ]},

      {type: 'h2', text: 'Settle it the same way every time'},
      {type: 'p', text: 'At return, record the same readings and photos again. Compare them with the pickup, explain any deduction item by item with the photos, and return the rest of the deposit promptly. Settling the same way for everyone takes the emotion out of it: you are showing what the records say, not making an accusation.'},
      {type: 'list', items: [
        'Kilometres driven, from the two odometer photos',
        'Fuel or charge: refill at your stated price, or none',
        'New damage: compared with the pickup photos',
        'Missing equipment: from the equipment list',
        'Cleaning: only if your terms say when it is charged',
      ]},

      {type: 'h2', text: 'Km and deposit rules in CamperFlow'},
      {type: 'p', text: 'With CamperFlow\'s Online booking add-on, you set a km allowance per van and season, or unlimited km, and a deposit that can depend on the guest\'s country, so guests see your rules before they book. Pickup and return checklists with photos are part of every plan. With the Digital contracts add-on, guests sign your own contract and terms at handover or remotely.'},
      {type: 'link', href: '/online-booking', text: 'See how the Online booking add-on works'},
    ],
    ctaTitle: 'Clear rules before the booking, records at every handover',
    ctaBody: 'Try CamperFlow free for {days} days, no card needed.',
  },
  de: {
    title: 'Kaution und Kilometerregeln in der Wohnmobilvermietung',
    metaTitle: 'Kaution und Freikilometer in der Wohnmobilvermietung',
    description: 'Wie Camper- und Wohnmobilvermietungen Kaution und Freikilometer festlegen, Gästen verständlich erklären und bei der Rückgabe fair abrechnen.',
    intro: 'Bei der Kaution und den Kilometerregeln geraten Gäste und Vermieter am häufigsten aneinander, meist bei der Rückgabe, wenn alle müde sind und der nächste Gast schon wartet. Die meisten dieser Diskussionen lassen sich vermeiden, mit Regeln, die vor der Buchung klar sind, bei der Abholung festgehalten und jedes Mal gleich angewendet werden.',
    blocks: [
      {type: 'h2', text: 'Wofür die Kaution da ist'},
      {type: 'p', text: 'Die Kaution deckt ab, was der Mietpreis nicht abdeckt: Schäden unterhalb der Selbstbeteiligung, fehlende Ausstattung, ein Fahrzeug, das schmutzig oder mit leerem Tank zurückkommt, Mehrkilometer und Bußgelder, die später eintreffen. Legen Sie fest, was sie abdeckt, schreiben Sie es auf, und achten Sie darauf, dass die Höhe in einem angemessenen Verhältnis zu diesen Risiken und zu Ihrer Selbstbeteiligung steht.'},
      {type: 'checklist', items: [
        'Die Höhe, und ob sie je nach Fahrzeug, Saison oder Gast unterschiedlich ist',
        'Was sie abdeckt, Punkt für Punkt',
        'Wie sie gezahlt wird: Kartenreservierung, Kartenzahlung, Überweisung oder bar',
        'Wann sie fällig ist: bei der Buchung, vor der Abholung oder bei der Abholung',
        'Wann und wie sie zurückgezahlt wird, und wie lange das dauert',
        'Was mit Bußgeldern oder Schäden passiert, die nach der Rückgabe auffallen',
      ]},
      {type: 'tip', text: 'Manche Vermieter verlangen von Gästen, die von weiter her kommen, eine höhere Kaution, weil es schwieriger ist, Kosten nach der Reise einzufordern. Wenn Sie das tun, sagen Sie es klar vor der Buchung, nicht erst bei der Abholung.'},

      {type: 'h2', text: 'Kilometer: unbegrenzt oder Freikilometer'},
      {type: 'p', text: 'Unbegrenzte Kilometer sind einfach zu erklären und für Gäste attraktiv, aber lange Reisen bedeuten mehr Verschleiß, mehr Wartung und ein Fahrzeug, das schneller an Wert verliert. Freikilometer mit einem Preis für jeden Mehrkilometer halten das in Grenzen. Viele Vermieter geben Freikilometer pro Tag oder pro Vermietung, und manche sind in ruhigen Monaten oder bei längeren Mieten großzügiger.'},
      {type: 'list', items: [
        'Die Freikilometer: pro Tag oder pro Vermietung, und ob sie sich je nach Saison ändern',
        'Der Preis für jeden Kilometer über den Freikilometern',
        'Ob nicht genutzte Kilometer auf andere Tage übertragen werden',
        'Ein optionales Paket für Gäste, die eine lange Reise planen',
      ]},

      {type: 'h2', text: 'Gäste vor der Buchung informieren'},
      {type: 'p', text: 'Eine Kautions- oder Kilometerregel, von der ein Gast erst bei der Abholung hört, wirkt wie versteckte Kosten, auch wenn sie fair ist. Zeigen Sie beides auf Ihrer Website neben dem Preis, nehmen Sie es in die Buchungsbestätigung und in Ihre Bedingungen auf und wiederholen Sie es in der Nachricht vor der Abholung. Lassen Sie Ihre Bedingungen von einem Anwalt prüfen, der sich mit dem Mietrecht in Ihrem Land auskennt.'},

      {type: 'h2', text: 'Bei der Abholung alles festhalten'},
      {type: 'p', text: 'Eine Kaution können Sie nur fair abrechnen, wenn Sie genau wissen, in welchem Zustand das Fahrzeug losgefahren ist. Halten Sie bei jeder Abholung dieselben Punkte mit Fotos fest, und lassen Sie den Gast sehen, was Sie festhalten.'},
      {type: 'checklist', items: [
        'Kilometerstand, fotografiert',
        'Tank- oder Ladestand, fotografiert',
        'Vorhandene Schäden, aus der Nähe fotografiert',
        'Ausstattung, die zum Fahrzeug gehört',
        'Die Unterschrift des Gastes auf dem Übergabeprotokoll, mit den Werten',
      ]},

      {type: 'h2', text: 'Jedes Mal gleich abrechnen'},
      {type: 'p', text: 'Halten Sie bei der Rückgabe dieselben Werte und Fotos noch einmal fest. Vergleichen Sie sie mit der Abholung, erklären Sie jeden Abzug Punkt für Punkt mit den Fotos und zahlen Sie den Rest der Kaution zügig zurück. Wenn Sie bei allen gleich abrechnen, nimmt das die Emotionen heraus: Sie zeigen, was die Aufzeichnungen sagen, und erheben keinen Vorwurf.'},
      {type: 'list', items: [
        'Gefahrene Kilometer, aus den beiden Fotos vom Kilometerstand',
        'Tank oder Ladung: Nachfüllen zu Ihrem angegebenen Preis, oder nichts',
        'Neue Schäden: im Vergleich mit den Fotos von der Abholung',
        'Fehlende Ausstattung: anhand der Ausstattungsliste',
        'Reinigung: nur wenn Ihre Bedingungen festlegen, wann sie berechnet wird',
      ]},

      {type: 'h2', text: 'Kilometer- und Kautionsregeln in CamperFlow'},
      {type: 'p', text: 'Mit dem Add-on Online-Buchung von CamperFlow legen Sie Freikilometer pro Fahrzeug und Saison fest, oder unbegrenzte Kilometer, und eine Kaution, die vom Herkunftsland des Gastes abhängen kann, sodass Gäste Ihre Regeln vor der Buchung sehen. Checklisten für Abholung und Rückgabe mit Fotos sind in jedem Plan enthalten. Mit dem Add-on Digitale Verträge unterschreiben Gäste Ihren eigenen Vertrag und Ihre Bedingungen bei der Übergabe oder aus der Ferne.'},
      {type: 'link', href: '/online-booking', text: 'So funktioniert das Add-on Online-Buchung'},
    ],
    ctaTitle: 'Klare Regeln vor der Buchung, Nachweise bei jeder Übergabe',
    ctaBody: 'Testen Sie CamperFlow {days} Tage kostenlos, keine Karte nötig.',
  },
};
