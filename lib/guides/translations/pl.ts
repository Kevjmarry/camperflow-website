import type {GuideKey} from '@/lib/seo';
import type {Guide} from '../types';

// Polish translation of the guides. Source: the `en` text in lib/guides/*.ts. Same blocks, same order.
export const pl: Record<GuideKey, Guide> = {
  handoverChecklist: {
    title: 'Lista kontrolna wydania campervana: co sprawdzić przy wydaniu i zwrocie',
    metaTitle: 'Lista kontrolna wydania i zwrotu campervana',
    description: 'Praktyczna lista kontrolna wydania campervana dla wypożyczalni: co sprawdzić i sfotografować przy wydaniu i zwrocie, od karoserii i opon po gaz i wodę.',
    intro: 'To przy wydaniu większość problemów z wynajmem albo się zaczyna, albo udaje się im zapobiec. Gdy każda kontrola przebiega tak samo i ze zdjęciami, brakująca korbka do markizy czy nowa rysa przestaje być tematem do dyskusji. Potraktuj tę listę jako punkt wyjścia i dopasuj ją do swoich pojazdów.',
    blocks: [
      {type: 'h2', text: 'Zanim przyjedzie gość'},
      {type: 'checklist', items: [
        'Pojazd wysprzątany w środku i na zewnątrz, a sprzątanie sprawdzone przez drugą osobę',
        'Poziom paliwa lub naładowania zgodny z tym, co obiecuje Twój regulamin',
        'Zbiorniki wody czystej i szarej w stanie, który obiecuje Twój regulamin',
        'Butle gazowe sprawdzone, a zapasowa na miejscu, jeśli ją zapewniasz',
        'Wszystko z listy wyposażenia w pojeździe: krzesła, stół, kliny poziomujące, kabel do zasilania zewnętrznego, wąż do wody, wyposażenie kuchni',
        'Dokumenty pojazdu, numer pomocy drogowej i Twoje dane kontaktowe w pojeździe',
      ]},
      {type: 'p', text: 'Jeśli zrobisz to przed przyjazdem gościa, samo wydanie będzie krótkie. Twoi pracownicy nie szukają brakującego kabla, gdy gość czeka, a każdy brak można jeszcze uzupełnić.'},

      {type: 'h2', text: 'Kontrola nadwozia przy wydaniu'},
      {type: 'p', text: 'Obejdź pojazd razem z gościem. Sfotografuj każdy bok, przód i tył, a potem zrób zbliżenia wszystkiego, co jest już uszkodzone, żeby zostało jasno zapisane jako wcześniejsze uszkodzenie.'},
      {type: 'checklist', items: [
        'Karoseria: rysy i wgniecenia, zwłaszcza na zderzakach i narożnikach',
        'Przednia szyba i okna: odpryski i pęknięcia',
        'Opony: bieżnik i widoczne uszkodzenia, także koła zapasowego, jeśli jest',
        'Światła i kierunkowskazy',
        'Markiza, bagażnik na rowery, box dachowy i drabinka',
        'Drzwi do części mieszkalnej, drzwi schowków i ich zamki',
        'Elementy widoczne od spodu: stopień, chlapacze, hak holowniczy',
      ]},

      {type: 'h2', text: 'Wnętrze i część mieszkalna'},
      {type: 'checklist', items: [
        'Tapicerka, materace i zasłony: plamy i rozdarcia',
        'Kuchnia: kuchenka, lodówka, zlew i zatrzaski szafek',
        'Ogrzewanie i ciepła woda',
        'Akumulator pokładowy naładowany, kabel do zasilania zewnętrznego w pojeździe',
        'Toaleta czysta, a kaseta pusta',
        'Pompa wody i krany',
        'Okna, rolety i moskitiery otwierają się i zamykają',
      ]},

      {type: 'h2', text: 'Odczyty do zapisania'},
      {type: 'list', items: [
        'Przebieg',
        'Poziom paliwa lub poziom naładowania w pojeździe elektrycznym',
        'Woda czysta i gaz, jeśli Twój regulamin przewiduje za nie opłaty',
        'Godzina przekazania pojazdu',
      ]},
      {type: 'p', text: 'Zapisuj je na początku i na końcu wynajmu. Wiele dyskusji przy zwrocie sprowadza się do jednej z tych liczb, dlatego za każdym razem warto zrobić zdjęcie deski rozdzielczej i wskaźników.'},

      {type: 'h2', text: 'Objaśnienie pojazdu gościowi'},
      {type: 'p', text: 'Goście, którzy wynajmują po raz pierwszy, potrzebują czegoś więcej niż obejścia pojazdu. Pokaż im, jak:'},
      {type: 'list', items: [
        'Wypoziomować pojazd i używać klinów poziomujących',
        'Włączyć gaz, ogrzewanie i ciepłą wodę',
        'Napełnić zbiornik wody czystej oraz opróżnić zbiornik wody szarej i kasetę toalety',
        'Podłączyć zasilanie zewnętrzne (i co działa tylko na akumulatorze)',
        'Rozłożyć markizę (i kiedy trzeba ją zwinąć)',
        'Skontaktować się z Tobą, jeśli coś się zepsuje',
      ]},
      {type: 'tip', text: 'Goście niewiele zapamiętują z dziesięciominutowej prezentacji. Wyślij te same informacje jako pisemną instrukcję przed podróżą, żeby mogli przeczytać je w domu i wrócić do nich w trasie.'},

      {type: 'h2', text: 'Przy zwrocie'},
      {type: 'p', text: 'Przy zwrocie użyj tej samej listy kontrolnej, w tej samej kolejności, i rób zdjęcia z tych samych ujęć. To właśnie porównywanie tego samego z tym samym sprawia, że zapis jest przydatny.'},
      {type: 'checklist', items: [
        'Te same zdjęcia nadwozia co przy wydaniu',
        'Każde nowe uszkodzenie sfotografowane z bliska i z daleka',
        'Odczyty: przebieg, paliwo, woda i gaz',
        'Wyposażenie kompletne, łącznie z drobiazgami, takimi jak kable i wąż',
        'Czystość wnętrza zgodna z Twoim regulaminem',
        'Kaseta toalety i zbiornik wody szarej opróżnione, jeśli wymaga tego Twój regulamin',
        'Klucze, piloty i dokumenty zwrócone',
      ]},

      {type: 'h2', text: 'Za każdym razem tak samo'},
      {type: 'p', text: 'Lista kontrolna działa tylko wtedy, gdy korzystają z niej wszyscy. Miej jedną wersję dla całego zespołu, oznacz kroki, których nie wolno pominąć, i przechowuj wypełnioną listę wraz ze zdjęciami przy rezerwacji. Jeśli kiedykolwiek będziesz musiał pokazać, jak pojazd wyglądał danego dnia, zapis będzie pod ręką.'},
      {type: 'p', text: 'CamperFlow robi to na każdym telefonie: personel przechodzi przez Twoją listę kontrolną ze zdjęciami przy wydaniu i zwrocie, obowiązkowych kroków nie da się pominąć, a wypełnione listy kontrolne są blokowane, więc zapis pozostaje taki, jaki był.'},
    ],
    ctaTitle: 'Każde wydanie według tej samej listy kontrolnej',
    ctaBody: 'CamperFlow przenosi Twoje listy kontrolne wydania i zwrotu, ze zdjęciami, na każdy telefon. Wypróbuj wszystko za darmo przez {days} dni, bez karty płatniczej.',
  },

  damageEvidence: {
    title: 'Jak dokumentować uszkodzenia wypożyczanych campervanów',
    metaTitle: 'Jak dokumentować uszkodzenia campervanów',
    description: 'Jak wypożyczalnie campervanów i kamperów mogą dokumentować uszkodzenia, by rozstrzygać spory dowodami: zdjęcia, odczyty i zapisy przy wydaniu i zwrocie.',
    intro: 'Gdy gość oddaje pojazd z nowym wgnieceniem, rzadko chodzi o to, czy wgniecenie tam jest. Chodzi o to, czy było tam wcześniej. Odpowiedź zależy od tego, co zapisałeś przy wydaniu. Ten poradnik pokazuje, jak prowadzić zapis, który się obroni, bez spowalniania wydań.',
    blocks: [
      {type: 'h2', text: 'Zacznij od wydania, nie od zwrotu'},
      {type: 'p', text: 'Dowody uszkodzeń powstają przy wydaniu. Jeśli zapis z początku wynajmu jest niekompletny, nawet idealny zestaw zdjęć ze zwrotu niewiele dowodzi. Traktuj kontrolę przy wydaniu jako najważniejszą część całego procesu.'},
      {type: 'list', items: [
        'Sfotografuj wszystkie cztery strony, przód i tył',
        'Zapisz istniejące uszkodzenia z bliska, każde z krótką notatką',
        'Pokaż gościowi istniejące uszkodzenia, zanim odjedzie',
        'Poproś gościa o potwierdzenie stanu pojazdu, na przykład podpisem na liście kontrolnej',
      ]},

      {type: 'h2', text: 'Rób zdjęcia, które czegoś dowodzą'},
      {type: 'checklist', items: [
        'Jedno ujęcie ogólne, które pokazuje miejsce na pojeździe, a potem zbliżenie samego uszkodzenia',
        'Te same ujęcia przy wydaniu i zwrocie, żeby dało się je porównać',
        'Dobre światło: w razie potrzeby wyprowadź pojazd z cienia',
        'Coś dla skali obok drobnych odprysków i rys, na przykład moneta',
        'Oryginalne zdjęcia zachowane, z datą i godziną',
      ]},
      {type: 'tip', text: 'Samo zbliżenie rysy łatwo podważyć. Ujęcie całego boku, a po nim zbliżenie, znacznie trudniej zakwestionować.'},

      {type: 'h2', text: 'Zapisuj też odczyty'},
      {type: 'p', text: 'Nie każdy spór dotyczy karoserii. Paliwo, przebieg i brakujące wyposażenie wywołują równie wiele rozmów. Zapisuj przebieg, poziom paliwa lub naładowania oraz stan wyposażenia na początku i na końcu wynajmu, najlepiej ze zdjęciem deski rozdzielczej.'},

      {type: 'h2', text: 'Zapisuj na bieżąco'},
      {type: 'p', text: 'Notatki spisane kilka dni później łatwo podważyć. Zapisz nowe uszkodzenie, póki gość jest jeszcze na miejscu, opisz je prostymi słowami (gdzie jest, co to jest, jak duże) i daj gościowi możliwość, by je obejrzał. Jeśli gość zgłosi problem w trakcie podróży, również jego wiadomość i zdjęcia przechowuj przy rezerwacji.'},

      {type: 'h2', text: 'Trzymaj cały zapis razem'},
      {type: 'p', text: 'Zdjęcia w telefonie pracownika, notatki na papierze i rezerwacja w innym systemie sprawiają, że po kilku miesiącach trudno odtworzyć przebieg zdarzeń. Trzymaj wszystko z jednego wynajmu w jednym miejscu, powiązane z rezerwacją:'},
      {type: 'list', items: [
        'Lista kontrolna wydania ze zdjęciami',
        'Lista kontrolna zwrotu ze zdjęciami',
        'Zgłoszenia problemów od gościa w trakcie podróży',
        'Podpisana umowa najmu i Twój regulamin',
      ]},

      {type: 'h2', text: 'Rozwiązuj sprawę spokojnie'},
      {type: 'p', text: 'Gdy zapis jest jasny, większość rozmów jest krótka: pokazujesz obok siebie zdjęcie z wydania i zdjęcie ze zwrotu. To, jak naliczasz opłaty za uszkodzenia i co możesz zatrzymać z kaucji, zależy od Twojej umowy i od prawa w miejscu, w którym działasz. Opisz to jasno w regulaminie, a jeśli masz wątpliwości, zasięgnij porady.'},
      {type: 'p', text: 'CamperFlow prowadzi ten zapis za Ciebie: listy kontrolne ze zdjęciami przy wydaniu i zwrocie, zapisy szkód i stanu przy pojeździe i rezerwacji oraz zgłoszenia problemów od gości ze zdjęciami. Wypełnione listy kontrolne są blokowane, więc nie da się ich później zmienić. Z dodatkiem Umowy cyfrowe podpisana umowa, listy kontrolne, zdjęcia i zgłoszenia gości są łączone w jeden pakiet dowodowy.'},
    ],
    ctaTitle: 'Zachowaj dowody z każdego przekazania pojazdu',
    ctaBody: 'Listy kontrolne ze zdjęciami, blokowane po wypełnieniu, przy każdym wydaniu i zwrocie. Wypróbuj CamperFlow za darmo przez {days} dni, bez karty płatniczej.',
  },

  guestPreparation: {
    title: 'Co wysłać gościom przed odbiorem campervana',
    metaTitle: 'Co wysłać gościom przed odbiorem campervana',
    description: 'Co wypożyczalnia campervanów powinna wysłać gościom przed odbiorem: szczegóły odbioru, odprawę online, instrukcję pojazdu i listę rzeczy do spakowania.',
    intro: 'Najlepsze wydania zaczynają się kilka dni przed przyjazdem gościa. Gość, który przeczytał, jak działa pojazd, spakował właściwe rzeczy i uzupełnił swoje dane, przyjeżdża spokojniejszy, a wydanie trwa krócej. Oto co wysłać i kiedy.',
    blocks: [
      {type: 'h2', text: 'Szczegóły odbioru'},
      {type: 'list', items: [
        'Adres z linkiem do mapy i informacją, gdzie zaparkować',
        'Godzina odbioru albo wybór przedziałów czasowych',
        'Co zabrać: prawo jazdy, dokument tożsamości i wszystko inne, czego wymaga Twoja umowa',
        'Numer telefonu, pod którym można się z Tobą skontaktować w dniu odbioru',
      ]},

      {type: 'h2', text: 'Odprawa online'},
      {type: 'p', text: 'Zbierz dane gościa przed dniem odbioru: imiona i nazwiska kierowców, adres, dane prawa jazdy i wszystko inne, czego wymaga Twoja umowa. Wpisywanie ich przy ladzie trwa długo i łatwo o błąd. Dzięki odprawie online możesz też wychwycić problem, na przykład brak drugiego kierowcy, zanim gość przyjedzie.'},

      {type: 'h2', text: 'Instrukcja pojazdu'},
      {type: 'p', text: 'Krótka pisemna instrukcja odpowiada na większość pytań, z którymi goście dzwoniliby do Ciebie pierwszego wieczoru. Dopasuj ją do konkretnego pojazdu, który dostaną.'},
      {type: 'list', items: [
        'Gaz, ogrzewanie i ciepła woda: jak je włączyć i wyłączyć',
        'Woda czysta, woda szara i toaleta',
        'Prąd: zasilanie zewnętrzne, akumulator pokładowy i co z czego działa',
        'Łóżka, stół i siedzenia: jak je rozkładać i składać',
        'Markiza i pozostałe wyposażenie',
        'Co zrobić, gdy zapali się kontrolka ostrzegawcza',
      ]},
      {type: 'tip', text: 'Zdjęcia prawdziwych przełączników i paneli w Twoim pojeździe działają lepiej niż jakikolwiek opis.'},

      {type: 'h2', text: 'Lista rzeczy do spakowania'},
      {type: 'p', text: 'Powiedz gościom, co już jest w pojeździe, a co mają zabrać. Dzięki temu nie wiozą rzeczy podwójnie, a pierwszego wieczoru nie brakuje tej jednej klasycznej rzeczy.'},
      {type: 'list', items: [
        'Co jest w zestawie, na przykład pościel, ręczniki, wyposażenie kuchni i krzesła, jeśli je zapewniasz',
        'Co zabrać: ubrania, jedzenie i wszystko, czego nie zapewniasz',
        'Dodatki, które mogą jeszcze dobrać, na przykład bagażnik na rowery lub dodatkową pościel',
      ]},

      {type: 'h2', text: 'Informacje o podróży'},
      {type: 'list', items: [
        'Twoje zasady dotyczące pojazdu, tak jak opisuje je Twój regulamin: palenie, zwierzęta i tak dalej',
        'Tankowanie lub ładowanie i poziom, z jakim należy oddać pojazd',
        'Jak zgłosić problem w trakcie podróży, najlepiej ze zdjęciami',
      ]},

      {type: 'h2', text: 'Szczegóły zwrotu'},
      {type: 'list', items: [
        'Godzina zwrotu albo wybór przedziałów czasowych',
        'W jakim stanie oddać pojazd: paliwo, woda, toaleta i sprzątanie',
        'Co zrobić w razie spóźnienia',
      ]},

      {type: 'h2', text: 'Kiedy to wysłać'},
      {type: 'p', text: 'Szczegóły odbioru i link do odprawy wyślij wkrótce po rezerwacji. Instrukcję pojazdu i listę rzeczy wyślij kilka dni przed podróżą, kiedy goście naprawdę o niej myślą, a dzień wcześniej krótkie przypomnienie.'},
      {type: 'p', text: 'W CamperFlow każda rezerwacja dostaje bezpieczny link dla gościa z odprawą online, przedziałami czasowymi odbioru i zwrotu, informacjami o podróży, listą rzeczy i instrukcjami pojazdu oraz możliwością zgłaszania problemów ze zdjęciami. Nie trzeba pobierać aplikacji ani zakładać konta.'},
    ],
    ctaTitle: 'Daj każdemu gościowi jego własną stronę podróży',
    ctaBody: 'Odprawa online, przedziały czasowe, instrukcje pojazdu i lista rzeczy do każdej rezerwacji. Wypróbuj CamperFlow za darmo przez {days} dni, bez karty płatniczej.',
  },

  turnaround: {
    title: 'Przygotowanie campervana między wynajmami: lista kontrolna sprzątania i przygotowania',
    metaTitle: 'Campervan między wynajmami: lista kontrolna',
    description: 'Jak przygotować wypożyczanego campervana między gośćmi: sprzątanie, uzupełnianie, kontrole i naprawy w kolejności, która sprawdza się w pracowity dzień zmian.',
    intro: 'W szczycie sezonu jeden pojazd może wrócić rano i wyjechać ponownie tego samego popołudnia. Przygotowanie pomiędzy decyduje o tym, czy następny gość dostanie czysty, kompletny i sprawny pojazd, czy pierwszy wieczór podróży spędzi, dzwoniąc do Ciebie. Stała kolejność pracy przyspiesza całość i sprawia, że nic nie zostaje pominięte.',
    blocks: [
      {type: 'h2', text: 'Zacznij od zwrotu'},
      {type: 'p', text: 'Przygotowanie zaczyna się, zanim zacznie się sprzątanie. Dokładna kontrola przy zwrocie mówi zespołowi, z czym ma do czynienia: uszkodzenie do naprawy, brakujące rzeczy z listy wyposażenia, ogrzewanie, które według gościa przestało działać. Wszystko, co wyjdzie przy zwrocie, znacznie łatwiej załatwić niż to, co odkryje dopiero następny gość.'},
      {type: 'checklist', items: [
        'Lista kontrolna zwrotu wypełniona ze zdjęciami, zanim zacznie się sprzątanie',
        'Nowe uszkodzenia i usterki zapisane, z decyzją, czy pojazd może nadal wyjeżdżać',
        'Brakujące lub zepsute rzeczy spisane, żeby można je było wymienić',
        'Wszystko, co zgłosił gość, dopytane, póki jest jeszcze na miejscu',
      ]},
      {type: 'tip', text: 'Zadaj wracającym gościom jedno proste pytanie: „Czy coś nie działało?”. Wiele drobnych usterek nigdy nie zostaje zgłoszonych, jeśli nikt o nie nie zapyta.'},

      {type: 'h2', text: 'Opróżnij pojazd'},
      {type: 'p', text: 'Najpierw wynieś wszystko, żeby sprzątanie zrobić za jednym podejściem.'},
      {type: 'checklist', items: [
        'Pościel, ręczniki i ściereczki kuchenne do prania',
        'Kosze opróżnione, lodówka i szafki oczyszczone z pozostawionego jedzenia',
        'Kaseta toalety opróżniona, wypłukana i napełniona właściwym środkiem',
        'Zbiornik wody szarej opróżniony',
        'Rzeczy znalezione zapakowane i oznaczone danymi rezerwacji',
        'Dywaniki i zdejmowane maty wyniesione',
      ]},

      {type: 'h2', text: 'Sprzątaj w stałej kolejności'},
      {type: 'p', text: 'Pracuj od góry do dołu i od tyłu pojazdu w stronę drzwi, żeby kurz i brud nigdy nie spadały na powierzchnię, która jest już czysta. Ta sama kolejność za każdym razem ułatwia też późniejsze sprawdzenie pracy.'},
      {type: 'checklist', items: [
        'Wywietrzniki dachowe, oprawy oświetleniowe i górne szafki',
        'Kuchnia: kuchenka, zlew, wnętrze lodówki i uszczelki, wnętrza szafek',
        'Łazienka: toaleta, umywalka, brodzik i odpływ',
        'Stół, blaty oraz każda klamka i każdy włącznik',
        'Tapicerka sprawdzona pod kątem plam i odkurzona',
        'Okna i lustra od wewnątrz',
        'Kabina: deska rozdzielcza, kierownica, miejsce na nogi i kieszenie drzwi',
        'Podłogi odkurzone i umyte na samym końcu',
        'Pojazd umyty z zewnątrz, z czystymi szybami, lusterkami i światłami',
      ]},

      {type: 'h2', text: 'Uzupełnij i napełnij'},
      {type: 'checklist', items: [
        'Świeża pościel i ręczniki, jeśli je zapewniasz',
        'Wyposażenie kuchni kompletne według listy wyposażenia',
        'Materiały eksploatacyjne: środek do toalety, płyn do naczyń, worki na śmieci, papier toaletowy',
        'Zbiornik wody czystej napełniony, jeśli obiecuje to Twój regulamin',
        'Butle gazowe sprawdzone, a pełna zapasowa na miejscu, jeśli ją zapewniasz',
        'Poziom paliwa lub naładowania zgodny z tym, co obiecuje Twój regulamin',
        'Krzesła kempingowe, stół, kliny poziomujące, kabel do zasilania zewnętrznego i wąż z powrotem na miejscu',
        'Dokumenty pojazdu, numer pomocy drogowej i Twoje dane kontaktowe w pojeździe',
      ]},

      {type: 'h2', text: 'Sprawdź, zanim uznasz pojazd za gotowy'},
      {type: 'p', text: 'Krótka kontrola końcowa wykonana przez kogoś, kto nie sprzątał, wyłapuje większość przeoczeń. Nie musi być długa, wystarczy, że będzie zawsze taka sama.'},
      {type: 'checklist', items: [
        'Ogrzewanie, ciepła woda, lodówka i pompa wody działają',
        'Światła wewnątrz i na zewnątrz, łącznie z kierunkowskazami',
        'Akumulator pokładowy naładowany',
        'Opony wyglądają prawidłowo, a na desce rozdzielczej nie świecą się kontrolki ostrzegawcze',
        'Brak zapachu wilgoci, dymu czy starego jedzenia',
        'Usterki ze zwrotu usunięte albo zapisane z decyzją, co z nimi dalej',
      ]},

      {type: 'h2', text: 'Wiedz, które pojazdy są gotowe'},
      {type: 'p', text: 'W pracowity dzień najtrudniejsze często nie jest samo sprzątanie, lecz wiedza o statusie każdego pojazdu: które wróciły, które są w trakcie sprzątania, które mają otwartą usterkę, a które są gotowe do wyjazdu. Tablica suchościeralna albo czat grupowy wystarczą przy dwóch pojazdach; przy większej liczbie coś zaczyna umykać. Nadaj każdemu pojazdowi jasny status i dopilnuj, żeby jako gotowy można było oznaczyć tylko sprawdzony pojazd.'},
      {type: 'p', text: 'W CamperFlow wypełnienie listy kontrolnej zwrotu aktualizuje gotowość pojazdu: w kolejce do sprzątania albo zatwierdzony do następnego wynajmu. Tablica operacyjna pokazuje dzisiejsze wydania i zwroty obok gotowości każdego pojazdu, a pojazdy z otwartymi problemami lub niekompletnymi kontrolami przygotowania są oznaczane, zanim trafią do gościa.'},
    ],
    ctaTitle: 'Wszystkie przygotowania na jednej tablicy',
    ctaBody: 'CamperFlow pokazuje dzisiejsze wydania, zwroty i gotowość każdego pojazdu na każdym telefonie. Wypróbuj wszystko za darmo przez {days} dni, bez karty płatniczej.',
  },

  seasonStart: {
    title: 'Przygotowanie floty do sezonu: lista kontrolna dla campervanów i kamperów',
    metaTitle: 'Lista kontrolna na start sezonu w wypożyczalni',
    description: 'Lista kontrolna na start sezonu dla flot campervanów i kamperów: przeglądy i dokumenty, kontrole mechaniczne i części mieszkalnej oraz zimowanie pojazdów.',
    intro: 'Tygodnie przed pierwszą rezerwacją w roku decydują o tym, jak spokojny będzie sezon. Pojazd, który przegapi termin przeglądu albo ma przeciek wody, którego nikt nie zauważył przez zimę, sam może przekreślić rezerwację. Zaplanuj start sezonu jak projekt, pojazd po pojeździe, i zacznij na tyle wcześnie, żeby czekanie na wolny termin w warsztacie nie dosięgło Twojego pierwszego wydania.',
    blocks: [
      {type: 'h2', text: 'Najpierw terminy i dokumenty'},
      {type: 'p', text: 'Zacznij od wszystkiego, co ma swoją datę, bo właśnie to trzeba rezerwować z wyprzedzeniem. To, które przeglądy Cię dotyczą, zależy od Twojego kraju i Twoich pojazdów, więc sprawdź przepisy tam, gdzie działasz. Typowe pozycje:'},
      {type: 'checklist', items: [
        'Badanie techniczne, jeśli jego termin przypada w trakcie sezonu',
        'Przegląd instalacji gazowej i serwis części mieszkalnej',
        'Serwis pojazdu zgodnie z harmonogramem producenta',
        'Odnowienie ubezpieczenia i dokumentów pojazdu',
        'Pomoc drogowa (assistance) dla każdego pojazdu',
        'Winiety lub rejestracje opłat drogowych i stref niskiej emisji tam, dokąd pojadą Twoi goście',
      ]},
      {type: 'tip', text: 'Wpisz wszystkie terminy wszystkich pojazdów na jedną listę, posortowaną według daty. Wszystko, co wygasa w trakcie sezonu, rezerwujesz teraz, a nie w lipcu.'},

      {type: 'h2', text: 'Kontrole mechaniczne'},
      {type: 'checklist', items: [
        'Opony: bieżnik, uszkodzenia i wiek, także koła zapasowego. Opony, które stały całą zimę, mogą mieć spłaszczenia lub pęknięcia',
        'Ciśnienie w oponach ustawione pod masę załadowanego pojazdu',
        'Hamulce oraz hamulec ręczny na pochyłości',
        'Akumulator rozruchowy i akumulator pokładowy przetestowane',
        'Olej, płyn chłodniczy, płyn hamulcowy i płyn do spryskiwaczy',
        'Wycieraczki i wszystkie światła, wewnątrz i na zewnątrz',
        'Ogrzewanie kabiny i klimatyzacja',
      ]},

      {type: 'h2', text: 'Część mieszkalna po zimie'},
      {type: 'checklist', items: [
        'Instalacja wodna przepłukana i wyczyszczona, filtry wymienione, brak przecieków pod ciśnieniem',
        'Wilgoć: ściany, narożniki i podłoga sprawdzone pod kątem miękkich miejsc lub zapachu stęchlizny',
        'Uszczelki wokół okien, świetlików i dachu sprawdzone',
        'Urządzenia gazowe: kuchenka, ogrzewanie, lodówka i bojler działają, a w razie wątpliwości sprawdzone przez wykwalifikowanego technika',
        'Czujniki dymu i tlenku węgla przetestowane, z nowymi bateriami',
        'Gaśnica i koc gaśniczy z ważnym terminem',
        'Markiza rozłożona do końca, sprawdzona i wyczyszczona',
        'Lodówka działa na każdym źródle zasilania, które obsługuje',
      ]},

      {type: 'h2', text: 'Wyposażenie i zestaw dla gości'},
      {type: 'checklist', items: [
        'Wyposażenie kuchni przeliczone według listy wyposażenia, zużyte rzeczy wymienione',
        'Pościel i ręczniki sprawdzone pod kątem plam i zużycia',
        'Apteczka, trójkąt ostrzegawczy i kamizelki odblaskowe kompletne i z ważnym terminem',
        'Krzesła kempingowe, stół i kliny poziomujące sprawdzone',
        'Kabel do zasilania zewnętrznego, adaptery i wąż do wody na miejscu i nieuszkodzone',
      ]},

      {type: 'h2', text: 'Informacje dla gości'},
      {type: 'p', text: 'Przez zimę coś się zmienia: nowe ogrzewanie, inny dostawca gazu, nowy adres odbioru. Zanim przyjedzie pierwszy gość, przejrzyj wszystko, co czytają goście.'},
      {type: 'list', items: [
        'Instrukcja każdego pojazdu: zgodna z jego obecnym stanem',
        'Ceny, sezony i minimalna długość wynajmu na nowy rok',
        'Zdjęcia na Twojej stronie i w ogłoszeniach: nadal pokazują pojazdy takimi, jakie są',
        'Instrukcje odbioru, godziny otwarcia i kontakty alarmowe',
      ]},

      {type: 'h2', text: 'Twój zespół i Twoje listy kontrolne'},
      {type: 'p', text: 'Na początku sezonu dołączają nowi pracownicy, a ci, którzy wracają, mieli kilka miesięcy przerwy. Przejdź z każdym przez listy kontrolne wydania i zwrotu, uzupełnij je o to, czego nauczyłeś się w zeszłym roku, i przeprowadź jedno próbne wydanie z każdą nową osobą w zespole, zanim sama stanie przed gościem.'},

      {type: 'h2', text: 'Na koniec sezonu: zimowanie pojazdów'},
      {type: 'p', text: 'Dobry start sezonu zaczyna się od tego, jak pojazdy zostały odstawione. Postępuj zgodnie z instrukcjami producenta każdego pojazdu, a ogólnie:'},
      {type: 'checklist', items: [
        'Instalacja wodna całkowicie opróżniona, łącznie z bojlerem, jeśli pojazd będzie stał na mrozie',
        'Pojazd dokładnie wysprzątany, bez resztek jedzenia gdziekolwiek',
        'Drzwi lodówki i zamrażarki zostawione otwarte, żeby nie zapleśniały',
        'Akumulatory utrzymywane w stanie naładowania lub odłączone, zgodnie z zaleceniami producenta',
        'Wentylacja zostawiona otwarta tam, gdzie to bezpieczne, żeby zapobiec wilgoci',
        'Każda usterka i każde życzenie z sezonu zapisane, żeby można się nimi zająć przed wiosną',
      ]},

      {type: 'h2', text: 'Trzymaj terminy w jednym miejscu'},
      {type: 'p', text: 'Terminy przeglądów i serwisów biegną własnym rytmem, niezależnie od rezerwacji, a przekroczony termin często wychodzi na jaw dopiero wtedy, gdy pojazd ma wyjechać. Prowadź je dla każdego pojazdu w jednym miejscu, z ostrzeżeniem na długo przed upływem każdego z nich.'},
      {type: 'p', text: 'CamperFlow przechowuje daty serwisów, certyfikaty z terminem ważności i inne pozycje zgodności dla każdego pojazdu i ostrzega Twój zespół powiadomieniami push, zanim cokolwiek wygaśnie. Pojazdy z wygasłymi pozycjami zgodności są oznaczane na tablicy operacyjnej, żeby nic nie wyjechało w stanie, w jakim nie powinno.'},
    ],
    ctaTitle: 'Nie przegap już żadnego terminu przeglądu',
    ctaBody: 'CamperFlow śledzi terminy zgodności każdego pojazdu i ostrzega Twój zespół, zanim upłyną. Wypróbuj wszystko za darmo przez {days} dni, bez karty płatniczej.',
  },

  directBookings: {
    title: 'Jak zdobywać więcej rezerwacji campervanów bezpośrednio na własnej stronie',
    metaTitle: 'Rezerwacje bezpośrednie dla wypożyczalni campervanów',
    description: 'Jak wypożyczalnie campervanów i kamperów mogą zdobywać więcej rezerwacji na własnej stronie: czego potrzebują goście, zasady cenowe i skąd są rezerwacje.',
    intro: 'Platformy wynajmu dają zasięg i dla wielu firm to właśnie z nich pochodzą pierwsze rezerwacje. Ale od każdej rezerwacji przez platformę płacisz prowizję, a relacja z gościem częściowo należy do kogoś innego. Rezerwacje bezpośrednie na własnej stronie nie zastąpią platform z dnia na dzień, ale każda, którą zdobędziesz, to rezerwacja, z której zatrzymujesz całą kwotę.',
    blocks: [
      {type: 'h2', text: 'Dlaczego warto zabiegać o rezerwacje bezpośrednie'},
      {type: 'list', items: [
        'Brak prowizji od rezerwacji',
        'Twój własny regulamin, zasady kaucji i warunki anulowania, a nie te narzucone przez platformę',
        'Bezpośrednia relacja z gościem, który chętniej zarezerwuje u Ciebie ponownie',
        'Twoje własne ceny, bez konieczności wliczania w nie prowizji',
      ]},
      {type: 'p', text: 'Nie musi to być wybór „wszystko albo nic”. Wiele firm zostaje na platformach dla zasięgu i stara się przenosić powracających gości i rezerwacje z polecenia na własną stronę.'},
      {type: 'link', href: '/pricing#calculator', text: 'Policz, ile kosztuje Cię prowizja w skali roku'},

      {type: 'h2', text: 'Czego potrzebują goście, zanim zarezerwują bezpośrednio'},
      {type: 'p', text: 'Goście są przyzwyczajeni do wygody platform rezerwacyjnych. Twoja strona nie musi ich kopiować, ale musi odpowiadać na te same pytania, nie zmuszając nikogo do wcześniejszego wysyłania e-maila.'},
      {type: 'checklist', items: [
        'Które terminy są wolne, widoczne bez pytania',
        'Łączna cena za wybrane terminy, z dodatkami, zanim gość się zdecyduje',
        'Twój regulamin prostymi słowami: kaucja, kilometry, anulowanie, co jest w cenie',
        'Prawdziwe zdjęcia każdego pojazdu, w środku i na zewnątrz',
        'Kim jesteś: adres, numer telefonu i imię i nazwisko',
        'Szybka odpowiedź: potwierdzenie albo przynajmniej odpowiedź tego samego dnia',
      ]},
      {type: 'tip', text: '„Wyślij nam zapytanie, a odezwiemy się z ceną” oddaje gości każdemu, kto pokazuje cenę od razu. Jeśli możesz zmienić tylko jedno, pokaż cenę.'},

      {type: 'h2', text: 'Zapytanie czy rezerwacja natychmiastowa'},
      {type: 'p', text: 'Zapytanie o rezerwację pozwala Ci sprawdzić każdą rezerwację, zanim ją przyjmiesz: terminy, gościa, ewentualne specjalne życzenia. Rezerwacja natychmiastowa jest szybsza dla gościa i dobrze sprawdza się przy pojazdach i terminach, przy których przyjąłbyś każdego, kto spełnia Twoje warunki. Wiele firm zaczyna od zapytań, a rezerwację natychmiastową włącza dla części pojazdów, gdy już ufa swoim zasadom cenowym.'},

      {type: 'h2', text: 'Ustal zasady cenowe raz'},
      {type: 'p', text: 'Cena na Twojej stronie musi być za każdym razem prawidłowa, bez ręcznego sprawdzania każdego zapytania. Spisz zasady, które już stosujesz w głowie:'},
      {type: 'list', items: [
        'Sezony i ich ceny, za noc lub za dzień',
        'Minimalna długość wynajmu, która może się różnić w zależności od sezonu',
        'Dodatki i ich ceny: pościel, bagażnik na rowery, sprzęt kempingowy',
        'Zaliczka i płatność: pełna płatność lub zaliczka oraz termin zapłaty reszty',
        'Ewentualne rabaty, na przykład dla powracających gości',
      ]},

      {type: 'h2', text: 'Przyciągnij gości na swoją stronę'},
      {type: 'list', items: [
        'Twój Profil Firmy w Google, ze zdjęciami i linkiem do strony rezerwacji',
        'Link do Twojej strony w każdej wiadomości do gościa, potwierdzeniu i e-mailu',
        'Powracający goście: powód, by następnym razem zarezerwować bezpośrednio, na przykład rabat dla powracających gości',
        'Prawdziwe opinie: poproś o nie gości po udanej podróży',
        'Twoje profile w mediach społecznościowych, z linkiem prosto do strony rezerwacji',
      ]},

      {type: 'h2', text: 'Wiedz, skąd pochodzą Twoje rezerwacje'},
      {type: 'p', text: 'Gdy zaczną spływać rezerwacje bezpośrednie, sprawdź, które kanały je przynoszą: wyszukiwarka, media społecznościowe, reklamy czy powracający goście. Wtedy możesz inwestować czas i pieniądze tam, gdzie to działa. Analityka na Twojej stronie, do której narzędzie rezerwacyjne także wysyła swoje zdarzenia, pokazuje, które wizyty zamieniają się w zapytania i rezerwacje.'},

      {type: 'h2', text: 'Widżet rezerwacji na Twojej stronie'},
      {type: 'p', text: 'Dodatek Rezerwacje online od CamperFlow umieszcza na Twojej stronie widżet zapytań o rezerwację, z cenami według Twoich własnych zasad: sezony, minimalna liczba nocy, dodatki, rabaty dla powracających gości oraz zaliczka lub pełna płatność. Goście od razu widzą cenę i akceptują Twój regulamin, zanim wyślą zapytanie; Ty potwierdzasz lub odrzucasz w skrzynce zapytań. Z własnym kontem Stripe możesz włączyć rezerwację natychmiastową z zaliczką kartą. Zdarzenia z widżetu trafiają do Google Analytics i Google Ads, a rezerwacje bezpośrednie są na tej samej osi czasu co pozostałe.'},
      {type: 'link', href: '/online-booking', text: 'Zobacz, jak działa dodatek Rezerwacje online'},
    ],
    ctaTitle: 'Przyjmuj zapytania o rezerwację na własnej stronie',
    ctaBody: 'Wypróbuj CamperFlow z dodatkiem Rezerwacje online za darmo przez {days} dni, bez karty płatniczej.',
  },
  doubleBookings: {
    title: 'Jak uniknąć podwójnych rezerwacji, gdy wynajmujesz campervany na kilku platformach',
    metaTitle: 'Jak uniknąć podwójnych rezerwacji campervanów',
    description: 'Jak wypożyczalnie campervanów unikają podwójnych rezerwacji z platform, własnej strony i telefonu: jeden kalendarz na pojazd, synchronizacja, bufory i kontrole.',
    intro: 'Podwójna rezerwacja to jeden z najgorszych telefonów, jakie wypożyczalnia może wykonać: dwóch gości, jeden pojazd i czyjeś wakacje, które zaraz się posypią. Rzadko zdarza się dlatego, że ktoś był nieuważny. Zdarza się, bo rezerwacje przychodzą z kilku miejsc, a żaden kalendarz nie pokazuje ich wszystkich. Rozwiązaniem jest nie tyle większy wysiłek, ile jedno miejsce, które zawsze się zgadza.',
    blocks: [
      {type: 'h2', text: 'Skąd biorą się podwójne rezerwacje'},
      {type: 'list', items: [
        'Rezerwacje przychodzą z kilku platform, z Twojej własnej strony, telefonicznie i e-mailem',
        'Każda platforma wie tylko o swoich rezerwacjach',
        'Kalendarze są aktualizowane ręcznie, a ktoś zapomni albo jest na urlopie',
        'Synchronizacja kalendarzy między systemami nie jest natychmiastowa, więc w tej luce dwóch gości może zarezerwować te same terminy',
        'Rezerwacja zostaje zmieniona lub przedłużona w jednym miejscu, ale nie w pozostałych',
      ]},

      {type: 'h2', text: 'Jeden kalendarz, który zawsze się zgadza'},
      {type: 'p', text: 'Wybierz dla każdego pojazdu jeden kalendarz główny: ten, któremu ufa Twój zespół i do którego trafia każda rezerwacja, niezależnie od źródła. Wszystko inne, łącznie z kalendarzami platform, dostosowuje się do niego. Jeśli pracownicy muszą sprawdzić trzy miejsca, zanim przyjmą rezerwację przez telefon, prędzej czy później ktoś sprawdzi tylko jedno.'},
      {type: 'checklist', items: [
        'Każdy pojazd ma dokładnie jeden kalendarz główny',
        'Trafia do niego każda rezerwacja, niezależnie od tego, czy przyszła z platformy, ze strony, czy przez telefon',
        'Zmiany, przedłużenia i anulowania wprowadzasz najpierw w kalendarzu głównym',
        'Przed potwierdzeniem pracownicy sprawdzają kalendarz główny i tylko kalendarz główny',
      ]},

      {type: 'h2', text: 'Połącz platformy przez synchronizację kalendarzy'},
      {type: 'p', text: 'Wiele platform rezerwacyjnych potrafi udostępnić kalendarz pojazdu jako link iCal i w ten sam sposób odczytywać inne kalendarze. Połącz każdą platformę w obie strony: jej rezerwacje trafiają do Twojego kalendarza głównego, a Twój kalendarz główny trafia na platformę, więc terminy zarezerwowane gdzie indziej są tam widoczne jako niedostępne.'},
      {type: 'p', text: 'Synchronizacja iCal nie jest natychmiastowa. Każdy system co jakiś czas pobiera kalendarz drugiego, a to, jak często, zależy od platformy. Przy większości rezerwacji to wystarcza, ale zostaje okno, w którym te same terminy można zarezerwować dwa razy.'},
      {type: 'tip', text: 'Po połączeniu kalendarza zrób testową rezerwację lub blokadę po jednej stronie i sprawdź, czy pojawia się po drugiej. Link wklejony do niewłaściwego pojazdu łatwo przeoczyć, dopóki nie spowoduje podwójnej rezerwacji.'},

      {type: 'h2', text: 'Zamknij luki'},
      {type: 'list', items: [
        'Przy terminach na ostatnią chwilę zablokuj pojazd ręcznie wszędzie, gdy tylko przyjdzie rezerwacja, zamiast czekać na synchronizację',
        'Na kanałach z wolną synchronizacją rozważ zapytanie o rezerwację zamiast rezerwacji natychmiastowej, żeby móc wszystko sprawdzić przed potwierdzeniem',
        'Serwis, naprawy i korzystanie z pojazdu na własne potrzeby blokuj w kalendarzu głównym, żeby także trafiały na każdą platformę',
        'Zostaw między zwrotem a kolejnym odbiorem dość czasu na sprzątanie i kontrole',
        'Raz w tygodniu porównaj kalendarz każdej platformy z kalendarzem głównym na najbliższe tygodnie',
      ]},

      {type: 'h2', text: 'Jeśli mimo wszystko dojdzie do podwójnej rezerwacji'},
      {type: 'p', text: 'Zadzwoń do gościa, który zarezerwował jako drugi, gdy tylko to zauważysz, a nie tuż przed odbiorem. Zaproponuj, co możesz: inny pojazd, inne terminy albo pełny zwrot pieniędzy, i powiedz wprost, co się stało. Potem ustal, który link lub krok zawiódł, i napraw go, żeby sytuacja się nie powtórzyła.'},

      {type: 'h2', text: 'Wszystkie rezerwacje na jednej osi czasu'},
      {type: 'p', text: 'W CamperFlow każda rezerwacja pojazdu jest na jednej osi czasu, niezależnie od tego, czy wpisałeś ją ręcznie, zaimportowałeś z pliku lub innego systemu, czy zsynchronizowałeś przez iCal. Kalendarz każdego pojazdu można wyeksportować przez iCal, więc platformy widzą, kiedy pojazd jest zajęty, a widżet dostępności pokazuje gościom na Twojej własnej stronie, które terminy są wolne.'},
      {type: 'link', href: '/features', text: 'Zobacz wszystkie funkcje CamperFlow'},
    ],
    ctaTitle: 'Wszystkie rezerwacje każdego pojazdu w jednym miejscu',
    ctaBody: 'Wypróbuj CamperFlow za darmo przez {days} dni, bez karty płatniczej.',
  },
  pricing: {
    title: 'Jak wycenić wynajem campervana: sezony, minimalna długość wynajmu i dodatki',
    metaTitle: 'Jak ustalić cenę wynajmu campervana',
    description: 'Jak ustalać ceny wynajmu campervanów i kamperów: poznaj swoje koszty, ustal sezony i minimalną długość wynajmu, wyceń dodatki i spisz zasady w jednym miejscu.',
    intro: 'Wiele wypożyczalni ustala pierwsze ceny, patrząc na to, ile biorą inni, a potem koryguje je na wyczucie. To rozsądny początek, ale w najbardziej obleganych tygodniach zarabiasz mniej, niż mógłbyś, a w spokojnych pojazdy stoją puste. Jasna struktura cen, spisana raz, jest łatwiejsza w prowadzeniu, łatwiejsza do zrozumienia dla gości i łatwiejsza do zmiany, gdy dowiesz się więcej.',
    blocks: [
      {type: 'h2', text: 'Zacznij od kosztów'},
      {type: 'p', text: 'Zanim spojrzysz na ceny innych, policz, ile kosztuje Cię pojazd w skali roku i przez ile nocy realnie możesz go wynajmować. Cena za noc musi to pokryć, z marżą, w ramach nocy, które faktycznie spodziewasz się sprzedać, a nie wszystkich nocy w kalendarzu.'},
      {type: 'checklist', items: [
        'Finansowanie lub amortyzacja pojazdu',
        'Ubezpieczenie, przeglądy i rejestracja',
        'Serwis, opony, naprawy i części, które się zużywają',
        'Sprzątanie, pranie i materiały eksploatacyjne przy każdym wynajmie',
        'Opłaty za płatności i prowizje platform, jeśli występują',
        'Twój czas i czas Twoich pracowników na wydania i sprawy administracyjne',
        'Parking lub przechowywanie, także poza sezonem',
      ]},

      {type: 'h2', text: 'Za noc czy za dzień'},
      {type: 'p', text: 'Wybierz jedno i stosuj je wszędzie: na stronie, w regulaminie i w każdej wycenie. Cenę za noc większość gości zna z hoteli i platform rezerwacyjnych. Cena za dzień może lepiej się sprawdzić, jeśli godziny odbioru i zwrotu bardzo się różnią. Najważniejsze, żeby goście mogli sami policzyć łączną cenę za swoje terminy, bez pytania.'},

      {type: 'h2', text: 'Ustal sezony'},
      {type: 'p', text: 'Popyt na campervany rozkłada się w ciągu roku bardzo nierówno, więc jedna cena przez cały rok albo odstrasza gości w spokojnych miesiącach, albo sprzedaje Twoje najlepsze tygodnie za tanio. Na początek zwykle wystarczą trzy lub cztery sezony.'},
      {type: 'list', items: [
        'Sezon wysoki: wakacje i ferie szkolne oraz tygodnie, które zawsze wyprzedajesz',
        'Sezon średni: tygodnie wokół sezonu wysokiego, gdy popyt jest dobry, ale nie gwarantowany',
        'Sezon niski: spokojne miesiące, jeśli w ogóle wtedy wynajmujesz',
        'Szczególne terminy, takie jak święta czy lokalne wydarzenia, mogą być osobnym sezonem',
      ]},
      {type: 'tip', text: 'Sprawdź zeszłoroczne rezerwacje: które tygodnie zeszły najszybciej, a które zostały puste? Twoje sezony powinny wynikać z Twoich rezerwacji, a nie tylko z kalendarza.'},

      {type: 'h2', text: 'Minimalna długość wynajmu'},
      {type: 'p', text: 'Każdy wynajem, niezależnie od długości, to dla Ciebie wydanie, zwrot i sprzątanie. Minimalna długość wynajmu sprawia, że każdy z nich się opłaca. Wiele firm stosuje dłuższe minimum w sezonie wysokim, gdy każdy tydzień da się sprzedać w całości, i krótsze w spokojnych miesiącach, gdy wynajem na weekend jest lepszy niż pusty pojazd. Dopilnuj, żeby minimalna długość wynajmu pasowała do Twoich dni odbioru i zwrotu, bo inaczej zostaną Ci luki, których nikt nie zarezerwuje.'},

      {type: 'h2', text: 'Dodatki i pakiety'},
      {type: 'p', text: 'Dzięki dodatkom goście płacą za to, z czego faktycznie korzystają, a Twoja cena podstawowa pozostaje konkurencyjna. Wyceń każdy dodatek według tego, ile kosztuje Cię jego zapewnienie, czyszczenie i wymiana, i zdecyduj, czy naliczasz go za wynajem, czy za noc.'},
      {type: 'list', items: [
        'Pościel i ręczniki',
        'Meble kempingowe i wyposażenie kuchni',
        'Bagażnik na rowery lub rowery',
        'Podróż ze zwierzęciem',
        'Sprzątanie końcowe',
        'Dodatkowy kierowca',
      ]},
      {type: 'p', text: 'Jeśli większość gości zamawia te same kilka dodatków, połącz je w pakiet w jednej cenie. Gościom łatwiej wybrać, a Tobie szybciej go przygotować.'},

      {type: 'h2', text: 'Rabaty i warunki płatności'},
      {type: 'list', items: [
        'Powracający goście: niewielki rabat to powód, by następnym razem zarezerwować u Ciebie bezpośrednio',
        'Długie wynajmy: niższa cena za noc przy dłuższym wynajmie może wypełnić spokojne tygodnie',
        'Płatność: pełna płatność przy rezerwacji albo zaliczka i reszta przed odbiorem',
        'Anulowanie: ile gość odzyskuje i do kiedy',
      ]},

      {type: 'h2', text: 'Spisz zasady raz'},
      {type: 'p', text: 'Zbierz sezony, minimalne długości wynajmu, dodatki, rabaty i warunki płatności w jednym miejscu i dopilnuj, żeby Twoja strona, platformy i zespół korzystali z tej samej wersji. Wtedy każda wycena wygląda tak samo, niezależnie od tego, kto ją przygotowuje, a cenę zmieniasz tylko raz.'},

      {type: 'h2', text: 'Twoje zasady cenowe w widżecie rezerwacji'},
      {type: 'p', text: 'Z dodatkiem Rezerwacje online od CamperFlow ustawiasz ceny za noc lub za dzień, sezony w kalendarzu sezonów, minimalną liczbę nocy, dodatki, pakiety i rabaty dla powracających gości oraz wybierasz pełną płatność lub zaliczkę. Widżet na Twojej własnej stronie od razu pokazuje gościom łączną cenę za ich terminy, wyliczoną według Twoich zasad.'},
      {type: 'link', href: '/online-booking', text: 'Zobacz, jak działa dodatek Rezerwacje online'},
    ],
    ctaTitle: 'Pokazuj gościom właściwą cenę, za każdym razem',
    ctaBody: 'Wypróbuj CamperFlow z dodatkiem Rezerwacje online za darmo przez {days} dni, bez karty płatniczej.',
  },
  depositMileage: {
    title: 'Kaucja i zasady dotyczące kilometrów przy wynajmie campervana',
    metaTitle: 'Kaucja i limit kilometrów przy wynajmie campervana',
    description: 'Jak wypożyczalnie campervanów i kamperów ustalają kaucję i limit kilometrów, wyjaśniają je gościom i uczciwie rozliczają przy zwrocie.',
    intro: 'Kaucja i zasady dotyczące kilometrów to tematy, przy których goście i wypożyczalnie najczęściej się nie zgadzają, zwykle przy zwrocie, gdy wszyscy są zmęczeni, a następny gość już czeka. Większości takich sporów można uniknąć dzięki zasadom, które są jasne przed rezerwacją, zapisane przy wydaniu i stosowane za każdym razem tak samo.',
    blocks: [
      {type: 'h2', text: 'Do czego służy kaucja'},
      {type: 'p', text: 'Kaucja pokrywa to, czego nie pokrywa cena wynajmu: szkody poniżej udziału własnego w ubezpieczeniu, brakujące wyposażenie, pojazd zwrócony brudny lub z pustym bakiem, dodatkowe kilometry i mandaty, które przychodzą później. Zdecyduj, co obejmuje, zapisz to i dopilnuj, żeby kwota była proporcjonalna do tych ryzyk i do udziału własnego w Twoim ubezpieczeniu.'},
      {type: 'checklist', items: [
        'Kwota i to, czy różni się w zależności od pojazdu, sezonu lub gościa',
        'Co obejmuje, punkt po punkcie',
        'Jak jest wpłacana: blokada na karcie, płatność kartą, przelew lub gotówka',
        'Kiedy jest pobierana: przy rezerwacji, przed odbiorem czy przy odbiorze',
        'Kiedy i jak jest zwracana oraz ile to trwa',
        'Co się dzieje z mandatami lub szkodami wykrytymi po zwrocie',
      ]},
      {type: 'tip', text: 'Niektóre firmy pobierają wyższą kaucję od gości z dalszych stron, bo odzyskanie kosztów po podróży jest wtedy trudniejsze. Jeśli tak robisz, powiedz o tym jasno przed rezerwacją, a nie przy odbiorze.'},

      {type: 'h2', text: 'Kilometry: bez limitu czy z limitem'},
      {type: 'p', text: 'Kilometry bez limitu łatwo wyjaśnić i są atrakcyjne dla gości, ale długie trasy oznaczają większe zużycie, częstszy serwis i szybszą utratę wartości pojazdu. Limit kilometrów z ceną za każdy dodatkowy kilometr pozwala to kontrolować. Wiele firm stosuje limit na dzień lub na wynajem, a niektóre są hojniejsze w spokojnych miesiącach albo przy dłuższych wynajmach.'},
      {type: 'list', items: [
        'Limit: na dzień lub na wynajem i czy zmienia się w zależności od sezonu',
        'Cena za każdy kilometr ponad limit',
        'Czy niewykorzystane kilometry przechodzą na kolejne dni',
        'Ewentualny opcjonalny pakiet dla gości planujących długą trasę',
      ]},

      {type: 'h2', text: 'Poinformuj gości przed rezerwacją'},
      {type: 'p', text: 'Kaucja lub zasada dotycząca kilometrów, o której gość pierwszy raz słyszy przy odbiorze, wygląda jak ukryty koszt, nawet jeśli jest uczciwa. Pokaż jedno i drugie na swojej stronie obok ceny, umieść w potwierdzeniu rezerwacji i w regulaminie, i powtórz w wiadomości przed odbiorem. Daj swój regulamin do sprawdzenia prawnikowi, który zna przepisy dotyczące najmu w Twoim kraju.'},

      {type: 'h2', text: 'Zapisz wszystko przy wydaniu'},
      {type: 'p', text: 'Kaucję można rozliczyć uczciwie tylko wtedy, gdy wiesz dokładnie, w jakim stanie pojazd wyjechał. Przy każdym wydaniu zapisuj te same rzeczy, ze zdjęciami, i pozwól gościowi zobaczyć, co zapisujesz.'},
      {type: 'checklist', items: [
        'Stan licznika, sfotografowany',
        'Poziom paliwa lub naładowania, sfotografowany',
        'Istniejące uszkodzenia, sfotografowane z bliska',
        'Wyposażenie, które należy do pojazdu',
        'Podpis gościa na protokole wydania, razem z odczytami',
      ]},

      {type: 'h2', text: 'Rozliczaj za każdym razem tak samo'},
      {type: 'p', text: 'Przy zwrocie ponownie zapisz te same odczyty i zrób te same zdjęcia. Porównaj je ze stanem przy wydaniu, wyjaśnij każde potrącenie punkt po punkcie na podstawie zdjęć i niezwłocznie zwróć resztę kaucji. Gdy każdego gościa rozliczasz w ten sam sposób, emocje schodzą na dalszy plan: pokazujesz, co wynika z zapisów, zamiast kogokolwiek oskarżać.'},
      {type: 'list', items: [
        'Przejechane kilometry, z dwóch zdjęć licznika',
        'Paliwo lub naładowanie: uzupełnienie po podanej przez Ciebie cenie albo brak opłaty',
        'Nowe uszkodzenia: w porównaniu ze zdjęciami z wydania',
        'Brakujące wyposażenie: na podstawie listy wyposażenia',
        'Sprzątanie: tylko jeśli Twój regulamin określa, kiedy jest płatne',
      ]},

      {type: 'h2', text: 'Zasady kilometrów i kaucji w CamperFlow'},
      {type: 'p', text: 'Z dodatkiem Rezerwacje online od CamperFlow ustawiasz limit kilometrów dla każdego pojazdu i sezonu albo kilometry bez limitu oraz kaucję zależną od kraju gościa, więc goście widzą Twoje zasady przed rezerwacją. Listy kontrolne wydania i zwrotu ze zdjęciami są w każdym planie. Z dodatkiem Umowy cyfrowe goście podpisują Twoją własną umowę i regulamin przy wydaniu lub zdalnie.'},
      {type: 'link', href: '/online-booking', text: 'Zobacz, jak działa dodatek Rezerwacje online'},
    ],
    ctaTitle: 'Jasne zasady przed rezerwacją, zapisy przy każdym przekazaniu pojazdu',
    ctaBody: 'Wypróbuj CamperFlow za darmo przez {days} dni, bez karty płatniczej.',
  },
};
