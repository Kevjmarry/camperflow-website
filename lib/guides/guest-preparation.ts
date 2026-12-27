import type {GuideEntry} from './types';

// Practical advice only: no statistics, no legal requirements. Product claims match the live site.
export const guestPreparation: GuideEntry = {
  published: '2026-12-27',
  updated: '2026-12-27',
  landing: 'campervan',
  en: {
    title: 'What to send campervan guests before pickup',
    metaTitle: 'What to send campervan guests before pickup',
    description: 'What campervan rental companies should send guests before pickup: pickup details, online check-in, a van guide and a packing list, so guests arrive prepared.',
    intro: 'The best handovers start days before the guest arrives. A guest who has read how the van works, packed the right things and filled in their details arrives calmer, and the handover takes less time. Here is what to send, and when.',
    blocks: [
      {type: 'h2', text: 'Pickup details'},
      {type: 'list', items: [
        'The address, with a map link and where to park',
        'The pickup time, or a choice of time slots',
        'What to bring: driving licence, ID and anything else your contract asks for',
        'A phone number that works on the day',
      ]},

      {type: 'h2', text: 'Online check-in'},
      {type: 'p', text: 'Collect the guest\'s details before the day: the drivers\' names, address, licence details and anything else your contract needs. Typing these in at the counter is slow and easy to get wrong. Checking in online also means you can spot a problem, such as a missing second driver, before the guest arrives.'},

      {type: 'h2', text: 'A guide to the van'},
      {type: 'p', text: 'A short written guide answers most of the questions guests would otherwise phone about on their first evening. Keep it specific to the van they are getting.'},
      {type: 'list', items: [
        'Gas, heating and hot water: how to switch them on and off',
        'Fresh water, waste water and the toilet',
        'Electricity: hookup, the leisure battery and what runs on what',
        'Beds, table and seats: how they convert',
        'The awning and any other equipment',
        'What to do if a warning light comes on',
      ]},
      {type: 'tip', text: 'Photos of the actual switches and controls in your van work better than any description.'},

      {type: 'h2', text: 'A packing list'},
      {type: 'p', text: 'Tell guests what is already in the van and what to bring. It saves duplicate luggage and the classic missing item on the first night.'},
      {type: 'list', items: [
        'What is included, such as bedding, towels, kitchen kit and chairs, if you provide them',
        'What to bring: clothes, food and anything you do not supply',
        'Extras they can still add, such as a bike rack or extra bedding',
      ]},

      {type: 'h2', text: 'Trip information'},
      {type: 'list', items: [
        'Your rules for the van, as set out in your terms: smoking, pets and so on',
        'Fuel or charging, and the level to return it at',
        'How to report a problem during the trip, ideally with photos',
      ]},

      {type: 'h2', text: 'Return details'},
      {type: 'list', items: [
        'The return time, or a choice of time slots',
        'The condition to return the van in: fuel, water, toilet and cleaning',
        'What to do if they are running late',
      ]},

      {type: 'h2', text: 'When to send it'},
      {type: 'p', text: 'Send the pickup details and the check-in link soon after booking. Send the van guide and packing list a few days before the trip, when guests are actually thinking about it, and a short reminder the day before.'},
      {type: 'p', text: 'In CamperFlow, every booking gets a secure guest link with online check-in, pickup and return time slots, trip info, the packing list and van guides, and a way to report problems with photos. There is no app to download and no account to create.'},
    ],
    ctaTitle: 'Give every guest their own trip page',
    ctaBody: 'Online check-in, time slots, van guides and a packing list for every booking. Try CamperFlow free for {days} days, no card needed.',
  },
  de: {
    title: 'Was Sie Mietgästen vor der Abholung schicken sollten',
    metaTitle: 'Was Mietgäste vor der Abholung des Campers brauchen',
    description: 'Was Camper- und Wohnmobilvermietungen Gästen vor der Abholung schicken sollten: Abholdetails, Online-Check-in, Fahrzeuganleitung und Packliste.',
    intro: 'Die besten Übergaben beginnen Tage bevor der Gast ankommt. Wer gelesen hat, wie das Fahrzeug funktioniert, das Richtige eingepackt und seine Daten schon eingetragen hat, kommt entspannter an, und die Übergabe dauert kürzer. Hier steht, was Sie schicken sollten, und wann.',
    blocks: [
      {type: 'h2', text: 'Abholdetails'},
      {type: 'list', items: [
        'Die Adresse mit Kartenlink und Hinweis, wo man parken kann',
        'Die Abholzeit oder eine Auswahl an Zeitfenstern',
        'Was mitzubringen ist: Führerschein, Ausweis und was Ihr Vertrag sonst verlangt',
        'Eine Telefonnummer, unter der Sie am Tag erreichbar sind',
      ]},

      {type: 'h2', text: 'Online-Check-in'},
      {type: 'p', text: 'Erfassen Sie die Daten des Gastes vor dem Abholtag: Namen der Fahrer, Adresse, Führerscheindaten und was Ihr Vertrag sonst braucht. Das am Tresen abzutippen ist langsam und fehleranfällig. Mit dem Online-Check-in sehen Sie außerdem vorab, wenn etwas fehlt, etwa ein zweiter Fahrer.'},

      {type: 'h2', text: 'Eine Anleitung zum Fahrzeug'},
      {type: 'p', text: 'Eine kurze schriftliche Anleitung beantwortet die meisten Fragen, wegen denen Gäste sonst am ersten Abend anrufen. Halten Sie sie passend zum Fahrzeug, das der Gast bekommt.'},
      {type: 'list', items: [
        'Gas, Heizung und Warmwasser: wie man sie ein- und ausschaltet',
        'Frischwasser, Abwasser und Toilette',
        'Strom: Landstrom, Aufbaubatterie und was woran hängt',
        'Betten, Tisch und Sitze: wie man sie umbaut',
        'Die Markise und weiteres Zubehör',
        'Was zu tun ist, wenn eine Warnleuchte angeht',
      ]},
      {type: 'tip', text: 'Fotos der echten Schalter und Bedienelemente in Ihrem Fahrzeug helfen mehr als jede Beschreibung.'},

      {type: 'h2', text: 'Eine Packliste'},
      {type: 'p', text: 'Sagen Sie Gästen, was schon im Fahrzeug ist und was sie mitbringen sollten. Das spart doppeltes Gepäck und das klassische fehlende Teil am ersten Abend.'},
      {type: 'list', items: [
        'Was dabei ist, etwa Bettwäsche, Handtücher, Küchenausstattung und Stühle, wenn Sie sie stellen',
        'Was mitzubringen ist: Kleidung, Essen und alles, was Sie nicht stellen',
        'Extras, die noch dazugebucht werden können, etwa ein Fahrradträger oder zusätzliche Bettwäsche',
      ]},

      {type: 'h2', text: 'Reiseinformationen'},
      {type: 'list', items: [
        'Ihre Regeln für das Fahrzeug laut Ihren Bedingungen: Rauchen, Haustiere und Ähnliches',
        'Tanken oder Laden, und mit welchem Stand das Fahrzeug zurückkommen soll',
        'Wie man unterwegs ein Problem meldet, am besten mit Fotos',
      ]},

      {type: 'h2', text: 'Rückgabedetails'},
      {type: 'list', items: [
        'Die Rückgabezeit oder eine Auswahl an Zeitfenstern',
        'In welchem Zustand das Fahrzeug zurückkommen soll: Tank, Wasser, Toilette und Reinigung',
        'Was zu tun ist, wenn es später wird',
      ]},

      {type: 'h2', text: 'Wann Sie was schicken'},
      {type: 'p', text: 'Schicken Sie Abholdetails und den Check-in-Link bald nach der Buchung. Fahrzeuganleitung und Packliste kommen ein paar Tage vor der Reise, wenn Gäste sich tatsächlich damit beschäftigen, und eine kurze Erinnerung am Vortag.'},
      {type: 'p', text: 'In CamperFlow bekommt jede Buchung einen sicheren Gästelink mit Online-Check-in, Abhol- und Rückgabe-Zeitfenstern, Reiseinfos, Packliste und Fahrzeuganleitungen sowie einer Möglichkeit, Probleme mit Fotos zu melden. Ohne App-Download und ohne Konto.'},
    ],
    ctaTitle: 'Eine eigene Reiseseite für jeden Gast',
    ctaBody: 'Online-Check-in, Zeitfenster, Fahrzeuganleitungen und Packliste für jede Buchung. Testen Sie CamperFlow {days} Tage kostenlos, keine Karte nötig.',
  },
};
