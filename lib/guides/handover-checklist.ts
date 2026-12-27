import type {GuideEntry} from './types';

// Practical advice only: no statistics, no legal requirements. Product claims match the live site.
export const handoverChecklist: GuideEntry = {
  published: '2026-12-27',
  updated: '2026-12-27',
  landing: 'campervan',
  en: {
    title: 'Campervan handover checklist: what to check at pickup and return',
    metaTitle: 'Campervan handover checklist for pickup and return',
    description: 'A practical campervan handover checklist for rental companies: what to check and photograph at pickup and return, from bodywork and tyres to gas and water.',
    intro: 'The handover is where most rental problems either start or get prevented. When every check is done the same way, with photos, a missing awning crank or a new scratch stops being a discussion. Use this checklist as a starting point and adapt it to your vans.',
    blocks: [
      {type: 'h2', text: 'Before the guest arrives'},
      {type: 'checklist', items: [
        'Van cleaned inside and out, and the cleaning checked by someone else',
        'Fuel or charge level as your terms promise',
        'Fresh water and waste tanks in the state your terms promise',
        'Gas bottles checked, and a spare fitted if you supply one',
        'Everything on the inventory list in the van: chairs, table, levelling ramps, hookup cable, water hose, kitchen kit',
        'Vehicle documents, breakdown number and your own contact details in the van',
      ]},
      {type: 'p', text: 'Doing this before the guest arrives keeps the handover itself short. Your staff are not searching for a missing cable while the guest waits, and anything missing can still be replaced.'},

      {type: 'h2', text: 'Exterior check at pickup'},
      {type: 'p', text: 'Walk around the van with the guest. Photograph each side, the front and the back, then take close-ups of anything already damaged, so it is clearly recorded as existing damage.'},
      {type: 'checklist', items: [
        'Bodywork: scratches and dents, especially bumpers and corners',
        'Windscreen and windows: chips and cracks',
        'Tyres: tread and visible damage, including the spare if there is one',
        'Lights and indicators',
        'Awning, bike rack, roof box and ladder',
        'Habitation door, locker doors and their locks',
        'Parts you can see underneath: step, mud flaps, towbar',
      ]},

      {type: 'h2', text: 'Interior and living area'},
      {type: 'checklist', items: [
        'Upholstery, mattresses and curtains: stains and tears',
        'Kitchen: hob, fridge, sink and cupboard catches',
        'Heating and hot water',
        'Leisure battery charged, hookup cable in the van',
        'Toilet clean and the cassette empty',
        'Water pump and taps',
        'Windows, blinds and fly screens open and close',
      ]},

      {type: 'h2', text: 'Readings to record'},
      {type: 'list', items: [
        'Mileage',
        'Fuel level, or charge level for an electric van',
        'Fresh water and gas, if your terms charge for them',
        'The time of the handover',
      ]},
      {type: 'p', text: 'Record these at both ends of the rental. Many return discussions come down to one of these numbers, so a photo of the dashboard and the gauges is worth taking every time.'},

      {type: 'h2', text: 'Explaining the van to the guest'},
      {type: 'p', text: 'First-time guests need more than a walkaround. Show them how to:'},
      {type: 'list', items: [
        'Level the van and use the ramps',
        'Switch on gas, heating and hot water',
        'Fill fresh water and empty the waste water and the toilet cassette',
        'Connect to hookup, and what runs on battery only',
        'Put out the awning, and when to wind it in',
        'Reach you if something breaks',
      ]},
      {type: 'tip', text: 'Guests remember little from a ten-minute demonstration. Send the same information as a written guide before the trip, so they can read it at home and look it up again on the road.'},

      {type: 'h2', text: 'At return'},
      {type: 'p', text: 'Use the same checklist at return, in the same order, and take photos from the same angles. Comparing like with like is what makes the record useful.'},
      {type: 'checklist', items: [
        'The same exterior photos as at pickup',
        'Any new damage photographed close up and from a distance',
        'Readings: mileage, fuel, water and gas',
        'Inventory complete, including small items like cables and the hose',
        'Interior cleanliness against your terms',
        'Toilet cassette and waste water emptied, if your terms require it',
        'Keys, remotes and documents back',
      ]},

      {type: 'h2', text: 'Make it the same every time'},
      {type: 'p', text: 'A checklist only works if everyone uses it. Keep one version for the whole team, mark the steps that cannot be skipped, and store the completed checklist and its photos with the booking. If you ever need to show what the van looked like on a given day, the record is there.'},
      {type: 'p', text: 'CamperFlow does this on any phone: staff work through your checklist with photos at pickup and return, required steps cannot be skipped, and completed checklists are locked, so the record stays as it was.'},
    ],
    ctaTitle: 'Run every handover from the same checklist',
    ctaBody: 'CamperFlow puts your handover and return checklists, with photos, on any phone. Try everything free for {days} days, no card needed.',
  },
  de: {
    title: 'Checkliste für die Wohnmobil-Übergabe: was Sie bei Abholung und Rückgabe prüfen sollten',
    metaTitle: 'Checkliste für die Wohnmobil-Übergabe und -Rückgabe',
    description: 'Eine praktische Checkliste für die Übergabe von Mietcampern und Wohnmobilen: was Sie bei Abholung und Rückgabe prüfen und fotografieren sollten.',
    intro: 'Bei der Übergabe entstehen die meisten Probleme einer Vermietung, oder sie werden dort verhindert. Wenn jede Prüfung gleich abläuft und mit Fotos festgehalten wird, ist eine fehlende Markisenkurbel oder ein neuer Kratzer keine Diskussion mehr. Nutzen Sie diese Checkliste als Ausgangspunkt und passen Sie sie an Ihre Fahrzeuge an.',
    blocks: [
      {type: 'h2', text: 'Bevor der Gast kommt'},
      {type: 'checklist', items: [
        'Fahrzeug innen und außen gereinigt, und die Reinigung von einer zweiten Person geprüft',
        'Tank- oder Ladestand wie in Ihren Bedingungen zugesagt',
        'Frisch- und Abwassertank im zugesagten Zustand',
        'Gasflaschen geprüft, Ersatzflasche dabei, wenn Sie eine stellen',
        'Alles aus der Inventarliste im Fahrzeug: Stühle, Tisch, Auffahrkeile, Stromkabel, Wasserschlauch, Küchenausstattung',
        'Fahrzeugpapiere, Pannennummer und Ihre Kontaktdaten im Fahrzeug',
      ]},
      {type: 'p', text: 'Wenn das vor der Ankunft erledigt ist, bleibt die Übergabe selbst kurz. Ihr Team sucht nicht nach einem fehlenden Kabel, während der Gast wartet, und Fehlendes lässt sich noch ersetzen.'},

      {type: 'h2', text: 'Außen-Check bei der Abholung'},
      {type: 'p', text: 'Gehen Sie mit dem Gast um das Fahrzeug. Fotografieren Sie jede Seite, vorne und hinten, und machen Sie Nahaufnahmen von allen bestehenden Schäden, damit sie klar als Vorschäden erfasst sind.'},
      {type: 'checklist', items: [
        'Karosserie: Kratzer und Dellen, vor allem an Stoßfängern und Ecken',
        'Windschutzscheibe und Fenster: Steinschläge und Risse',
        'Reifen: Profil und sichtbare Schäden, auch am Reserverad, falls vorhanden',
        'Beleuchtung und Blinker',
        'Markise, Fahrradträger, Dachbox und Leiter',
        'Aufbautür, Stauklappen und ihre Schlösser',
        'Was von unten sichtbar ist: Trittstufe, Schmutzfänger, Anhängerkupplung',
      ]},

      {type: 'h2', text: 'Innenraum und Wohnbereich'},
      {type: 'checklist', items: [
        'Polster, Matratzen und Vorhänge: Flecken und Risse',
        'Küche: Kocher, Kühlschrank, Spüle und Schrankverschlüsse',
        'Heizung und Warmwasser',
        'Aufbaubatterie geladen, Stromkabel im Fahrzeug',
        'Toilette sauber und Kassette leer',
        'Wasserpumpe und Wasserhähne',
        'Fenster, Rollos und Fliegengitter lassen sich öffnen und schließen',
      ]},

      {type: 'h2', text: 'Werte, die Sie festhalten sollten'},
      {type: 'list', items: [
        'Kilometerstand',
        'Tankstand, bei Elektrofahrzeugen der Ladestand',
        'Frischwasser und Gas, wenn Ihre Bedingungen dafür etwas berechnen',
        'Die Uhrzeit der Übergabe',
      ]},
      {type: 'p', text: 'Halten Sie diese Werte bei Abholung und Rückgabe fest. Viele Diskussionen bei der Rückgabe drehen sich um genau diese Zahlen, deshalb lohnt sich jedes Mal ein Foto vom Armaturenbrett und den Anzeigen.'},

      {type: 'h2', text: 'Dem Gast das Fahrzeug erklären'},
      {type: 'p', text: 'Gäste ohne Camper-Erfahrung brauchen mehr als einen Rundgang. Zeigen Sie ihnen, wie sie:'},
      {type: 'list', items: [
        'das Fahrzeug ausrichten und die Auffahrkeile nutzen',
        'Gas, Heizung und Warmwasser einschalten',
        'Frischwasser auffüllen und Abwasser und Toilettenkassette leeren',
        'Landstrom anschließen, und was nur über die Batterie läuft',
        'die Markise ausfahren, und wann sie eingefahren werden sollte',
        'Sie erreichen, wenn etwas kaputtgeht',
      ]},
      {type: 'tip', text: 'Von einer zehnminütigen Einweisung bleibt wenig hängen. Schicken Sie dieselben Informationen vor der Reise als schriftliche Anleitung, damit Gäste sie zu Hause lesen und unterwegs nachschlagen können.'},

      {type: 'h2', text: 'Bei der Rückgabe'},
      {type: 'p', text: 'Nutzen Sie bei der Rückgabe dieselbe Checkliste in derselben Reihenfolge und fotografieren Sie aus denselben Blickwinkeln. Erst der direkte Vergleich macht den Nachweis brauchbar.'},
      {type: 'checklist', items: [
        'Dieselben Außenfotos wie bei der Abholung',
        'Neue Schäden aus der Nähe und mit Abstand fotografiert',
        'Werte: Kilometerstand, Tank, Wasser und Gas',
        'Inventar vollständig, auch Kleinteile wie Kabel und Schlauch',
        'Sauberkeit innen gemäß Ihren Bedingungen',
        'Toilettenkassette und Abwasser geleert, wenn Ihre Bedingungen das verlangen',
        'Schlüssel, Fernbedienungen und Papiere zurück',
      ]},

      {type: 'h2', text: 'Jedes Mal gleich'},
      {type: 'p', text: 'Eine Checkliste funktioniert nur, wenn alle sie nutzen. Führen Sie eine Version für das ganze Team, markieren Sie die Schritte, die nicht übersprungen werden dürfen, und legen Sie die ausgefüllte Checkliste mit den Fotos zur Buchung. Wenn Sie je zeigen müssen, wie das Fahrzeug an einem bestimmten Tag aussah, ist der Nachweis da.'},
      {type: 'p', text: 'CamperFlow macht das auf jedem Smartphone: Ihr Team arbeitet Ihre Checkliste mit Fotos bei Abholung und Rückgabe ab, Pflichtschritte können nicht übersprungen werden, und abgeschlossene Checklisten werden gesperrt, damit der Nachweis so bleibt, wie er war.'},
    ],
    ctaTitle: 'Jede Übergabe nach derselben Checkliste',
    ctaBody: 'CamperFlow bringt Ihre Übergabe- und Rückgabe-Checklisten mit Fotos auf jedes Smartphone. {days} Tage alles kostenlos testen, keine Karte nötig.',
  },
};
