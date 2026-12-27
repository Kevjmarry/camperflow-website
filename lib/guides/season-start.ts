import type {GuideEntry} from './types';

// Practical advice only: no statistics, no legal requirements or intervals (they differ by country).
// Product claims match the live site.
export const seasonStart: GuideEntry = {
  published: '2026-12-27',
  updated: '2026-12-27',
  landing: 'motorhome',
  en: {
    title: 'Getting a rental fleet ready for the season: a checklist for campervans and motorhomes',
    metaTitle: 'Season start checklist for campervan rentals',
    description: 'A season start checklist for campervan and motorhome rental fleets: inspections and paperwork, mechanical and living area checks, and laying vans up for winter.',
    intro: 'The weeks before the first booking of the year decide how calm the season will be. A van that misses an inspection date or has a water leak nobody noticed over winter can cancel a booking on its own. Plan the season start like a project, van by van, and start early enough that a wait for a workshop slot does not reach your first pickup.',
    blocks: [
      {type: 'h2', text: 'Dates and paperwork first'},
      {type: 'p', text: 'Start with everything that has a date on it, because these are the items that need booking ahead. Which inspections apply depends on your country and your vehicles, so check the rules where you operate. Typical items:'},
      {type: 'checklist', items: [
        'Roadworthiness test, if one falls due during the season',
        'Gas system inspection and habitation service',
        'Vehicle service according to the manufacturer\'s schedule',
        'Insurance, registration and road tax renewals',
        'Breakdown cover for every van',
        'Toll and low-emission zone stickers or registrations, where your guests will travel',
      ]},
      {type: 'tip', text: 'Put every date for every van in one list, sorted by date. Anything that expires during the season gets booked now, not in July.'},

      {type: 'h2', text: 'Mechanical checks'},
      {type: 'checklist', items: [
        'Tyres: tread, damage and age, including the spare. Tyres that stood all winter can have flat spots or cracks',
        'Tyre pressures set for the loaded weight of the van',
        'Brakes, and the handbrake on a slope',
        'Starter battery and leisure battery tested',
        'Oil, coolant, brake fluid and screen wash',
        'Wipers and every light, inside and out',
        'Cab heating and air conditioning',
      ]},

      {type: 'h2', text: 'Living area after the winter'},
      {type: 'checklist', items: [
        'Water system flushed and cleaned, filters changed, and no leaks under pressure',
        'Damp: walls, corners and the floor checked for soft spots or a musty smell',
        'Seals around windows, roof lights and the roof checked',
        'Gas appliances: hob, heater, fridge and boiler working, with any doubt checked by a qualified technician',
        'Smoke and carbon monoxide alarms tested, with new batteries',
        'Fire extinguisher and fire blanket in date',
        'Awning wound out fully, checked and cleaned',
        'Fridge running on every power source it supports',
      ]},

      {type: 'h2', text: 'Inventory and guest kit'},
      {type: 'checklist', items: [
        'Kitchen kit counted against the inventory list, worn items replaced',
        'Bedding and towels checked for stains and wear',
        'First-aid kit, warning triangle and high-visibility vests complete and in date',
        'Camping chairs, table and levelling ramps checked',
        'Hookup cable, adapters and water hose present and undamaged',
      ]},

      {type: 'h2', text: 'Information for guests'},
      {type: 'p', text: 'Over the winter, things change: a new heater, a different gas supplier, a new pickup address. Before the first guest arrives, go through everything guests read.'},
      {type: 'list', items: [
        'The van guide for each van: matches the van as it is now',
        'Prices, seasons and minimum stays for the new year',
        'Photos on your website and listings: still show the vans as they are',
        'Pickup instructions, opening times and emergency contacts',
      ]},

      {type: 'h2', text: 'Your team and your checklists'},
      {type: 'p', text: 'New staff join at the start of the season, and returning staff have had months off. Go through the handover and return checklists with everyone, update them with anything you learned last year, and do one practice handover with each new team member before they face a guest alone.'},

      {type: 'h2', text: 'At the end of the season: laying vans up'},
      {type: 'p', text: 'A good season start begins with how the vans were put away. Follow each manufacturer\'s instructions, and as a general rule:'},
      {type: 'checklist', items: [
        'Water system fully drained, including the boiler, if the van will stand in frost',
        'Van cleaned thoroughly, with no food left anywhere',
        'Fridge and freezer doors left open, so they don\'t go mouldy',
        'Batteries kept charged or disconnected, as the manufacturer advises',
        'Ventilation left open where it is safe, against damp',
        'Every fault and wish from the season written down, so it can be fixed before spring',
      ]},

      {type: 'h2', text: 'Keep the dates in one place'},
      {type: 'p', text: 'Inspection and service dates run on their own clock, independent of your bookings, and a lapsed date often surfaces only when the van is due to go out. Keep them per van, in one place, with a warning well before each one expires.'},
      {type: 'p', text: 'CamperFlow keeps service dates, expiry certificates and other compliance items per van and warns your team before anything lapses, with push notifications. Vans with expired compliance items are flagged on the operations board, so nothing leaves in a state it shouldn\'t.'},
    ],
    ctaTitle: 'Never miss an inspection date again',
    ctaBody: 'CamperFlow tracks compliance dates for every van and warns your team before they lapse. Try everything free for {days} days, no card needed.',
  },
  de: {
    title: 'Die Mietflotte startklar für die Saison machen: Checkliste für Camper und Wohnmobile',
    metaTitle: 'Saisonstart-Checkliste für Wohnmobilvermieter',
    description: 'Checkliste zum Saisonstart für Camper- und Wohnmobilvermietungen: Prüftermine und Papiere, Technik und Wohnbereich, und das Einwintern der Fahrzeuge.',
    intro: 'Die Wochen vor der ersten Buchung des Jahres entscheiden, wie ruhig die Saison wird. Ein Fahrzeug mit verpasstem Prüftermin oder einem unbemerkten Wasserschaden aus dem Winter kann allein eine Buchung platzen lassen. Planen Sie den Saisonstart wie ein Projekt, Fahrzeug für Fahrzeug, und beginnen Sie so früh, dass die Wartezeit auf einen Werkstatttermin nicht bis zur ersten Abholung reicht.',
    blocks: [
      {type: 'h2', text: 'Zuerst Termine und Papiere'},
      {type: 'p', text: 'Beginnen Sie mit allem, was ein Datum hat, denn das muss im Voraus gebucht werden. Welche Prüfungen gelten, hängt von Ihrem Land und Ihren Fahrzeugen ab, prüfen Sie also die Regeln dort, wo Sie vermieten. Typische Punkte:'},
      {type: 'checklist', items: [
        'Hauptuntersuchung, wenn sie in die Saison fällt',
        'Gasprüfung und Aufbau-Wartung',
        'Fahrzeugwartung nach dem Plan des Herstellers',
        'Versicherung, Zulassung und Kfz-Steuer',
        'Pannenschutz für jedes Fahrzeug',
        'Vignetten, Mautboxen und Umweltplaketten für die Länder, in die Ihre Gäste fahren',
      ]},
      {type: 'tip', text: 'Führen Sie alle Termine aller Fahrzeuge in einer Liste, nach Datum sortiert. Was während der Saison abläuft, wird jetzt gebucht, nicht im Juli.'},

      {type: 'h2', text: 'Technik prüfen'},
      {type: 'checklist', items: [
        'Reifen: Profil, Schäden und Alter, auch am Reserverad. Reifen, die den Winter über standen, können Standplatten oder Risse haben',
        'Reifendruck passend zum beladenen Fahrzeug',
        'Bremsen, und die Handbremse am Hang',
        'Starter- und Aufbaubatterie getestet',
        'Öl, Kühlmittel, Bremsflüssigkeit und Scheibenwaschwasser',
        'Scheibenwischer und alle Leuchten, innen und außen',
        'Heizung und Klimaanlage im Fahrerhaus',
      ]},

      {type: 'h2', text: 'Der Wohnbereich nach dem Winter'},
      {type: 'checklist', items: [
        'Wassersystem gespült und gereinigt, Filter getauscht, keine Undichtigkeiten unter Druck',
        'Feuchtigkeit: Wände, Ecken und Boden auf weiche Stellen oder muffigen Geruch geprüft',
        'Dichtungen an Fenstern, Dachluken und am Dach geprüft',
        'Gasgeräte: Kocher, Heizung, Kühlschrank und Boiler funktionieren, bei Zweifeln von einer Fachkraft geprüft',
        'Rauch- und CO-Melder getestet, mit neuen Batterien',
        'Feuerlöscher und Löschdecke nicht abgelaufen',
        'Markise ganz ausgefahren, geprüft und gereinigt',
        'Kühlschrank mit jeder Energiequelle getestet, die er unterstützt',
      ]},

      {type: 'h2', text: 'Inventar und Ausstattung für Gäste'},
      {type: 'checklist', items: [
        'Küchenausstattung laut Inventarliste gezählt, Abgenutztes ersetzt',
        'Bettwäsche und Handtücher auf Flecken und Verschleiß geprüft',
        'Verbandskasten, Warndreieck und Warnwesten vollständig und nicht abgelaufen',
        'Campingstühle, Tisch und Auffahrkeile geprüft',
        'Stromkabel, Adapter und Wasserschlauch vorhanden und unbeschädigt',
      ]},

      {type: 'h2', text: 'Informationen für Gäste'},
      {type: 'p', text: 'Über den Winter ändert sich manches: eine neue Heizung, ein anderer Gaslieferant, eine neue Abholadresse. Gehen Sie vor dem ersten Gast alles durch, was Gäste lesen.'},
      {type: 'list', items: [
        'Die Fahrzeuganleitung für jedes Fahrzeug: passt zum aktuellen Stand',
        'Preise, Saisons und Mindestmietdauer für das neue Jahr',
        'Fotos auf Ihrer Website und in Ihren Inseraten: zeigen die Fahrzeuge noch so, wie sie sind',
        'Abholhinweise, Öffnungszeiten und Notfallkontakte',
      ]},

      {type: 'h2', text: 'Ihr Team und Ihre Checklisten'},
      {type: 'p', text: 'Zum Saisonstart kommen neue Mitarbeitende dazu, und erfahrene hatten Monate Pause. Gehen Sie die Übergabe- und Rückgabe-Checklisten mit allen durch, ergänzen Sie, was Sie im letzten Jahr gelernt haben, und machen Sie mit jeder neuen Person eine Probeübergabe, bevor sie allein vor einem Gast steht.'},

      {type: 'h2', text: 'Am Ende der Saison: Fahrzeuge einwintern'},
      {type: 'p', text: 'Ein guter Saisonstart beginnt damit, wie die Fahrzeuge abgestellt wurden. Folgen Sie den Anleitungen der Hersteller, und als Grundregel:'},
      {type: 'checklist', items: [
        'Wassersystem vollständig entleert, auch den Boiler, wenn das Fahrzeug bei Frost steht',
        'Fahrzeug gründlich gereinigt, nirgends Lebensmittel zurückgelassen',
        'Kühlschrank- und Gefrierfachtüren offen gelassen, damit nichts schimmelt',
        'Batterien geladen gehalten oder abgeklemmt, wie der Hersteller es empfiehlt',
        'Lüftungen offen gelassen, wo es sicher ist, gegen Feuchtigkeit',
        'Jeder Defekt und Wunsch aus der Saison notiert, damit er bis zum Frühjahr erledigt ist',
      ]},

      {type: 'h2', text: 'Termine an einem Ort'},
      {type: 'p', text: 'Prüf- und Wartungstermine laufen unabhängig von Ihren Buchungen, und ein abgelaufener Termin fällt oft erst auf, wenn das Fahrzeug raus soll. Führen Sie sie pro Fahrzeug an einem Ort, mit einer Warnung rechtzeitig vor jedem Ablauf.'},
      {type: 'p', text: 'CamperFlow speichert Wartungstermine, ablaufende Prüfungen und andere Fristen pro Fahrzeug und warnt Ihr Team per Push-Benachrichtigung, bevor etwas abläuft. Fahrzeuge mit abgelaufenen Fristen werden auf dem Operations-Board markiert, damit nichts in einem Zustand rausgeht, in dem es nicht rausgehen sollte.'},
    ],
    ctaTitle: 'Nie wieder einen Prüftermin verpassen',
    ctaBody: 'CamperFlow behält die Fristen jedes Fahrzeugs im Blick und warnt Ihr Team, bevor sie ablaufen. {days} Tage alles kostenlos testen, keine Karte nötig.',
  },
};
