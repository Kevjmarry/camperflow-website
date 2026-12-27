import type {GuideEntry} from './types';

// Practical advice only: no statistics, no commission rates and no platform names.
// Product claims match the live site (Online booking add-on).
export const directBookings: GuideEntry = {
  published: '2026-12-27',
  updated: '2026-12-27',
  landing: 'campervan',
  en: {
    title: 'How to get more campervan bookings directly on your own website',
    metaTitle: 'Direct bookings for campervan rentals: a guide',
    description: 'How campervan and motorhome rental companies can take more bookings on their own website: what guests need, pricing rules, and where bookings come from.',
    intro: 'Rental platforms bring reach, and for many companies they are where the first bookings come from. But every booking through a platform carries a commission, and the guest relationship belongs partly to someone else. Direct bookings on your own website don\'t replace platforms overnight, but each one you win is a booking you keep in full.',
    blocks: [
      {type: 'h2', text: 'Why direct bookings are worth the effort'},
      {type: 'list', items: [
        'No commission on the booking',
        'Your own terms, deposit rules and cancellation policy, not a platform\'s',
        'A direct relationship with the guest, who is more likely to book with you again',
        'Your own prices, without having to absorb a commission into them',
      ]},
      {type: 'p', text: 'It doesn\'t have to be all or nothing. Many companies keep platforms for reach and work on moving repeat guests and word-of-mouth bookings to their own website.'},
      {type: 'link', href: '/pricing#calculator', text: 'Work out what commission costs you per year'},

      {type: 'h2', text: 'What guests need before they book directly'},
      {type: 'p', text: 'Guests are used to the convenience of booking platforms. Your website does not need to copy them, but it does need to answer the same questions without making anyone send an email first.'},
      {type: 'checklist', items: [
        'Which dates are free, visible without asking',
        'The total price for their dates, including extras, before they commit',
        'Your terms in plain words: deposit, mileage, cancellation, what is included',
        'Real photos of each van, inside and out',
        'Who you are: an address, a phone number and a name',
        'A quick answer: a confirmation, or at least a reply, the same day',
      ]},
      {type: 'tip', text: '"Send us an enquiry and we\'ll get back to you with a price" loses guests to anyone who shows the price straight away. If you can only change one thing, show the price.'},

      {type: 'h2', text: 'Request or instant booking'},
      {type: 'p', text: 'A booking request lets you check every booking before you accept it: the dates, the guest, any special wishes. Instant booking is faster for the guest and works well for vans and dates where you would accept anyone who meets your terms. Many companies start with requests and switch on instant booking for some vans once they trust their pricing rules.'},

      {type: 'h2', text: 'Set your pricing rules once'},
      {type: 'p', text: 'A price on your website has to be right every time, without you checking each request by hand. Write down the rules you already use in your head:'},
      {type: 'list', items: [
        'Seasons and their prices, per night or per day',
        'Minimum stays, which may differ by season',
        'Extras and their prices: bedding, bike rack, camping kit',
        'Deposit and payment: full payment or a deposit, and when the rest is due',
        'Any discounts, for example for returning guests',
      ]},

      {type: 'h2', text: 'Bring guests to your website'},
      {type: 'list', items: [
        'Your Google Business Profile, with photos and a link to your booking page',
        'Every guest message, confirmation and email with a link to your website',
        'Returning guests: a reason to book direct next time, such as a returning-guest discount',
        'Genuine reviews: ask guests after a good trip',
        'Your social media profiles, linked straight to the booking page',
      ]},

      {type: 'h2', text: 'Know where your bookings come from'},
      {type: 'p', text: 'Once direct bookings start coming in, find out which channels bring them: search, social media, ads or returning guests. Then you can spend time and money where it works. Analytics on your website, with your booking tool sending its events there too, shows which visits turn into requests and bookings.'},

      {type: 'h2', text: 'A booking widget on your own website'},
      {type: 'p', text: 'CamperFlow\'s Online booking add-on puts a request-to-book widget on your own website, priced by your own rules: seasons, minimum nights, extras, returning-guest discounts and a deposit or full payment. Guests see the price straight away and accept your terms before they send the request; you confirm or decline from the Requests inbox. With your own Stripe account you can turn on instant booking with a card deposit. Widget events go to Google Analytics and Google Ads, and direct bookings sit on the same timeline as the rest.'},
      {type: 'link', href: '/online-booking', text: 'See how the Online booking add-on works'},
    ],
    ctaTitle: 'Take booking requests on your own website',
    ctaBody: 'Try CamperFlow with the Online booking add-on free for {days} days, no card needed.',
  },
  de: {
    title: 'Mehr Direktbuchungen für Ihre Wohnmobilvermietung auf der eigenen Website',
    metaTitle: 'Direktbuchungen für die Wohnmobilvermietung',
    description: 'Wie Camper- und Wohnmobilvermietungen mehr Buchungen über die eigene Website bekommen: was Gäste brauchen, Preisregeln und woher Buchungen kommen.',
    intro: 'Vermietungsplattformen bringen Reichweite, und für viele Vermieter kommen dort die ersten Buchungen her. Aber jede Buchung über eine Plattform kostet Provision, und die Beziehung zum Gast gehört zum Teil jemand anderem. Direktbuchungen über die eigene Website ersetzen Plattformen nicht von heute auf morgen, aber jede einzelne ist eine Buchung, die Sie ganz behalten.',
    blocks: [
      {type: 'h2', text: 'Warum sich Direktbuchungen lohnen'},
      {type: 'list', items: [
        'Keine Provision auf die Buchung',
        'Ihre eigenen Bedingungen, Kautionsregeln und Stornobedingungen, nicht die einer Plattform',
        'Ein direkter Kontakt zum Gast, der dann eher wieder bei Ihnen bucht',
        'Ihre eigenen Preise, ohne eine Provision einrechnen zu müssen',
      ]},
      {type: 'p', text: 'Es muss nicht alles oder nichts sein. Viele Vermieter behalten Plattformen für die Reichweite und holen Stammgäste und Empfehlungen nach und nach auf die eigene Website.'},
      {type: 'link', href: '/pricing#calculator', text: 'Berechnen Sie, was Sie Provision pro Jahr kostet'},

      {type: 'h2', text: 'Was Gäste brauchen, um direkt zu buchen'},
      {type: 'p', text: 'Gäste sind den Komfort von Buchungsplattformen gewohnt. Ihre Website muss sie nicht kopieren, aber sie muss dieselben Fragen beantworten, ohne dass jemand erst eine E-Mail schreiben muss.'},
      {type: 'checklist', items: [
        'Welche Termine frei sind, sichtbar ohne nachzufragen',
        'Der Gesamtpreis für die gewünschten Tage, mit Extras, bevor sich jemand festlegt',
        'Ihre Bedingungen in klaren Worten: Kaution, Kilometer, Storno, was inklusive ist',
        'Echte Fotos von jedem Fahrzeug, innen und außen',
        'Wer Sie sind: eine Adresse, eine Telefonnummer und ein Name',
        'Eine schnelle Antwort: eine Bestätigung oder zumindest eine Rückmeldung am selben Tag',
      ]},
      {type: 'tip', text: '„Schicken Sie uns eine Anfrage, wir melden uns mit einem Preis“ verliert Gäste an alle, die den Preis sofort zeigen. Wenn Sie nur eine Sache ändern: Zeigen Sie den Preis.'},

      {type: 'h2', text: 'Anfrage oder Sofortbuchung'},
      {type: 'p', text: 'Mit einer Buchungsanfrage prüfen Sie jede Buchung, bevor Sie zusagen: die Termine, den Gast, besondere Wünsche. Eine Sofortbuchung ist für den Gast schneller und passt für Fahrzeuge und Termine, bei denen Sie jeden annehmen würden, der Ihre Bedingungen erfüllt. Viele Vermieter starten mit Anfragen und schalten die Sofortbuchung für einzelne Fahrzeuge ein, sobald sie ihren Preisregeln vertrauen.'},

      {type: 'h2', text: 'Preisregeln einmal festlegen'},
      {type: 'p', text: 'Ein Preis auf Ihrer Website muss jedes Mal stimmen, ohne dass Sie jede Anfrage von Hand prüfen. Schreiben Sie die Regeln auf, die Sie ohnehin im Kopf haben:'},
      {type: 'list', items: [
        'Saisons und ihre Preise, pro Nacht oder pro Tag',
        'Mindestmietdauer, die je nach Saison unterschiedlich sein kann',
        'Extras und ihre Preise: Bettwäsche, Fahrradträger, Campingausstattung',
        'Anzahlung und Zahlung: voller Betrag oder Anzahlung, und wann der Rest fällig ist',
        'Rabatte, zum Beispiel für Stammgäste',
      ]},

      {type: 'h2', text: 'Gäste auf Ihre Website bringen'},
      {type: 'list', items: [
        'Ihr Google-Unternehmensprofil, mit Fotos und einem Link zur Buchungsseite',
        'Jede Nachricht, Bestätigung und E-Mail an Gäste mit einem Link zu Ihrer Website',
        'Stammgäste: ein Grund, beim nächsten Mal direkt zu buchen, etwa ein Stammgastrabatt',
        'Echte Bewertungen: Fragen Sie Gäste nach einer gelungenen Reise',
        'Ihre Social-Media-Profile, direkt mit der Buchungsseite verlinkt',
      ]},

      {type: 'h2', text: 'Wissen, woher Ihre Buchungen kommen'},
      {type: 'p', text: 'Sobald Direktbuchungen kommen, finden Sie heraus, über welche Kanäle: Suche, Social Media, Anzeigen oder Stammgäste. Dann investieren Sie Zeit und Geld dort, wo es wirkt. Ein Analyse-Tool auf Ihrer Website, an das auch Ihr Buchungstool seine Ereignisse sendet, zeigt, welche Besuche zu Anfragen und Buchungen werden.'},

      {type: 'h2', text: 'Ein Buchungs-Widget auf Ihrer eigenen Website'},
      {type: 'p', text: 'Das Add-on Online-Buchung von CamperFlow bringt ein Buchungsanfrage-Widget auf Ihre eigene Website, mit Ihren eigenen Preisregeln: Saisons, Mindestnächte, Extras, Stammgastrabatte und Anzahlung oder voller Betrag. Gäste sehen den Preis sofort und akzeptieren Ihre Bedingungen, bevor sie die Anfrage senden; Sie bestätigen oder lehnen im Anfragen-Postfach ab. Mit Ihrem eigenen Stripe-Konto können Sie die Sofortbuchung mit Kartenanzahlung einschalten. Widget-Ereignisse gehen an Google Analytics und Google Ads, und Direktbuchungen stehen auf derselben Zeitleiste wie alle anderen.'},
      {type: 'link', href: '/online-booking', text: 'So funktioniert das Add-on Online-Buchung'},
    ],
    ctaTitle: 'Buchungsanfragen auf Ihrer eigenen Website',
    ctaBody: 'Testen Sie CamperFlow mit dem Add-on Online-Buchung {days} Tage kostenlos, keine Karte nötig.',
  },
};
