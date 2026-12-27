import type {GuideKey} from '@/lib/seo';
import type {Guide} from '../types';

// Slovak translation of the guides. Source: the `en` text in lib/guides/*.ts. Same blocks, same order.
export const sk: Record<GuideKey, Guide> = {
  handoverChecklist: {
    title: 'Kontrolný zoznam pri odovzdaní obytnej dodávky: čo skontrolovať pri vyzdvihnutí a vrátení',
    metaTitle: 'Odovzdanie obytnej dodávky: kontrolný zoznam',
    description: 'Praktický kontrolný zoznam pri odovzdaní obytnej dodávky: čo skontrolovať a odfotiť pri vyzdvihnutí a vrátení, od karosérie a pneumatík po plyn a vodu.',
    intro: 'Pri odovzdaní väčšina problémov s prenájmom buď vznikne, alebo sa im predíde. Keď sa každá kontrola robí rovnako a s fotkami, chýbajúca kľuka markízy alebo nový škrabanec prestanú byť predmetom debaty. Tento kontrolný zoznam berte ako východisko a prispôsobte ho svojim dodávkam.',
    blocks: [
      {type: 'h2', text: 'Pred príchodom hosťa'},
      {type: 'checklist', items: [
        'Dodávka vyčistená zvnútra aj zvonka a čistenie skontrolované niekým iným',
        'Stav paliva alebo nabitia podľa toho, čo sľubujú vaše podmienky',
        'Nádrže na čistú a odpadovú vodu v stave, ktorý sľubujú vaše podmienky',
        'Plynové fľaše skontrolované a náhradná fľaša na mieste, ak ju poskytujete',
        'Všetko zo zoznamu vybavenia v dodávke: stoličky, stôl, nájazdové kliny, prípojný kábel, hadica na vodu, kuchynské vybavenie',
        'Doklady k vozidlu, číslo asistenčnej služby a vaše kontaktné údaje v dodávke',
      ]},
      {type: 'p', text: 'Ak to urobíte pred príchodom hosťa, samotné odovzdanie bude krátke. Váš personál nehľadá chýbajúci kábel, kým hosť čaká, a čokoľvek chýba, sa ešte dá nahradiť.'},

      {type: 'h2', text: 'Vonkajšia kontrola pri vyzdvihnutí'},
      {type: 'p', text: 'Obíďte dodávku spolu s hosťom. Odfoťte každý bok, predok aj zadok a potom urobte detailné zábery všetkého, čo už je poškodené, aby to bolo jasne zaznamenané ako existujúce poškodenie.'},
      {type: 'checklist', items: [
        'Karoséria: škrabance a priehlbiny, najmä nárazníky a rohy',
        'Čelné sklo a okná: odpryskliny a praskliny',
        'Pneumatiky: dezén a viditeľné poškodenie, vrátane rezervy, ak ju dodávka má',
        'Svetlá a smerovky',
        'Markíza, nosič bicyklov, strešný box a rebrík',
        'Dvere obytnej časti, dvierka úložných priestorov a ich zámky',
        'Diely viditeľné zospodu: schodík, zásterky, ťažné zariadenie',
      ]},

      {type: 'h2', text: 'Interiér a obytná časť'},
      {type: 'checklist', items: [
        'Čalúnenie, matrace a závesy: škvrny a trhliny',
        'Kuchyňa: varná doska, chladnička, drez a zámky skriniek',
        'Kúrenie a teplá voda',
        'Obytná batéria nabitá, prípojný kábel v dodávke',
        'Toaleta čistá a kazeta prázdna',
        'Vodné čerpadlo a kohútiky',
        'Okná, rolety a sieťky proti hmyzu sa dajú otvoriť a zatvoriť',
      ]},

      {type: 'h2', text: 'Údaje na zaznamenanie'},
      {type: 'list', items: [
        'Stav kilometrov',
        'Stav paliva, pri elektrickej dodávke stav nabitia',
        'Čistá voda a plyn, ak si ich podľa svojich podmienok účtujete',
        'Čas odovzdania',
      ]},
      {type: 'p', text: 'Zaznamenajte ich na začiatku aj na konci prenájmu. Veľa debát pri vrátení sa točí okolo jedného z týchto čísel, preto sa oplatí zakaždým odfotiť palubnú dosku a ukazovatele.'},

      {type: 'h2', text: 'Vysvetlenie dodávky hosťovi'},
      {type: 'p', text: 'Hostia, ktorí idú prvýkrát, potrebujú viac než len obchôdzku okolo vozidla. Ukážte im, ako:'},
      {type: 'list', items: [
        'Vyrovnať dodávku a používať nájazdové kliny',
        'Zapnúť plyn, kúrenie a teplú vodu',
        'Doplniť čistú vodu a vyprázdniť odpadovú vodu a kazetu toalety',
        'Pripojiť sa na elektrickú prípojku a čo funguje len z batérie',
        'Vysunúť markízu a kedy ju zatiahnuť',
        'Spojiť sa s vami, ak sa niečo pokazí',
      ]},
      {type: 'tip', text: 'Z desaťminútovej ukážky si hostia zapamätajú málo. Pošlite im tie isté informácie aj ako písomný návod pred cestou, aby si ich mohli prečítať doma a na cestách si ich znova vyhľadať.'},

      {type: 'h2', text: 'Pri vrátení'},
      {type: 'p', text: 'Pri vrátení použite ten istý kontrolný zoznam v tom istom poradí a fotografujte z rovnakých uhlov. Až porovnanie rovnakého s rovnakým robí záznam užitočným.'},
      {type: 'checklist', items: [
        'Rovnaké vonkajšie fotky ako pri vyzdvihnutí',
        'Každé nové poškodenie odfotené zblízka aj z diaľky',
        'Údaje: kilometre, palivo, voda a plyn',
        'Vybavenie kompletné vrátane drobností, ako sú káble a hadica',
        'Čistota interiéru podľa vašich podmienok',
        'Kazeta toalety a odpadová voda vyprázdnené, ak to vaše podmienky vyžadujú',
        'Kľúče, diaľkové ovládače a doklady vrátené',
      ]},

      {type: 'h2', text: 'Zakaždým rovnako'},
      {type: 'p', text: 'Kontrolný zoznam funguje, len ak ho používajú všetci. Majte jednu verziu pre celý tím, označte kroky, ktoré sa nesmú vynechať, a vyplnený zoznam aj s fotkami uložte k rezervácii. Ak budete niekedy potrebovať ukázať, ako dodávka v daný deň vyzerala, záznam bude k dispozícii.'},
      {type: 'p', text: 'CamperFlow to zvládne na každom telefóne: personál prejde váš kontrolný zoznam s fotkami pri vyzdvihnutí aj vrátení, povinné kroky sa nedajú preskočiť a dokončené zoznamy sa uzamknú, takže záznam zostane taký, aký bol.'},
    ],
    ctaTitle: 'Každé odovzdanie podľa toho istého kontrolného zoznamu',
    ctaBody: 'CamperFlow dá vaše kontrolné zoznamy pre odovzdanie a vrátenie, s fotkami, na každý telefón. Vyskúšajte všetko {days} dní zadarmo, bez platobnej karty.',
  },

  damageEvidence: {
    title: 'Ako dokumentovať poškodenia na požičiavaných obytných dodávkach',
    metaTitle: 'Ako dokumentovať poškodenia obytných dodávok',
    description: 'Ako môžu požičovne obytných dodávok a áut dokumentovať poškodenia, aby spory riešili dôkazmi: fotky, údaje a záznamy pri vyzdvihnutí a vrátení.',
    intro: 'Keď hosť vráti dodávku s novou priehlbinou, otázkou málokedy je, či tam priehlbina je. Otázkou je, či tam bola už predtým. Odpoveď závisí od toho, čo ste zaznamenali pri vyzdvihnutí. Tento návod ukazuje, ako vytvoriť záznam, ktorý obstojí, bez toho, aby sa vaše odovzdania spomalili.',
    blocks: [
      {type: 'h2', text: 'Začnite vyzdvihnutím, nie vrátením'},
      {type: 'p', text: 'Dôkazy o poškodení vznikajú pri vyzdvihnutí. Ak je záznam zo začiatku prenájmu neúplný, ani dokonalá sada fotiek pri vrátení veľa nedokáže. Kontrolu pri vyzdvihnutí berte ako najdôležitejšiu časť celého postupu.'},
      {type: 'list', items: [
        'Odfoťte všetky štyri strany, predok aj zadok',
        'Existujúce poškodenia zaznamenajte zblízka, každé s krátkou poznámkou',
        'Ukážte hosťovi existujúce poškodenia skôr, než vyrazí',
        'Požiadajte hosťa, aby stav potvrdil, napríklad podpisom kontrolného zoznamu',
      ]},

      {type: 'h2', text: 'Fotky, ktoré niečo dokazujú'},
      {type: 'checklist', items: [
        'Jeden celkový záber, ktorý ukazuje miesto na dodávke, a potom detail samotného poškodenia',
        'Rovnaké uhly pri vyzdvihnutí aj vrátení, aby sa dali porovnať',
        'Dobré svetlo: ak treba, presuňte dodávku z tieňa',
        'Pri malých odpryskoch a škrabancoch niečo na porovnanie veľkosti, napríklad minca',
        'Pôvodné fotky uschované, s dátumom a časom',
      ]},
      {type: 'tip', text: 'Samotný detail škrabanca sa dá ľahko spochybniť. Celkový záber celého boku a po ňom detail sa vyvracia oveľa ťažšie.'},

      {type: 'h2', text: 'Zaznamenajte aj údaje'},
      {type: 'p', text: 'Nie každý spor sa týka karosérie. Palivo, kilometre a chýbajúce vybavenie vyvolávajú rovnako veľa debát. Na začiatku aj na konci prenájmu zaznamenajte stav kilometrov, stav paliva alebo nabitia a vybavenie, ideálne s fotkou palubnej dosky.'},

      {type: 'h2', text: 'Zapíšte to hneď'},
      {type: 'p', text: 'Poznámky napísané o niekoľko dní neskôr sa ľahko spochybnia. Nové poškodenie zaznamenajte, kým je hosť ešte na mieste, opíšte ho jednoduchými slovami (kde je, čo to je, aké je veľké) a dajte hosťovi možnosť pozrieť si ho. Ak hosť počas cesty nahlási problém, uložte k rezervácii aj jeho správu a fotky.'},

      {type: 'h2', text: 'Držte záznam pokope'},
      {type: 'p', text: 'Fotky v telefóne zamestnanca, poznámky na papieri a rezervácia v inom systéme: o niekoľko mesiacov je ťažké poskladať z toho celý príbeh. Všetko k jednému prenájmu majte na jednom mieste, prepojené s rezerváciou:'},
      {type: 'list', items: [
        'Kontrolný zoznam pri vyzdvihnutí s fotkami',
        'Kontrolný zoznam pri vrátení s fotkami',
        'Hlásenia problémov od hosťa počas cesty',
        'Podpísaná nájomná zmluva a vaše podmienky',
      ]},

      {type: 'h2', text: 'Riešte to pokojne'},
      {type: 'p', text: 'Keď je záznam jasný, väčšina rozhovorov je krátka: ukážete fotku z vyzdvihnutia a fotku z vrátenia vedľa seba. Ako si účtujete poškodenia a čo si smiete ponechať zo zálohy, závisí od vašej zmluvy a od práva v mieste, kde podnikáte. Jasne to uveďte vo svojich podmienkach, a ak si nie ste istí, nechajte si poradiť.'},
      {type: 'p', text: 'CamperFlow tento záznam vedie za vás: kontrolné zoznamy s fotkami pri vyzdvihnutí a vrátení, záznamy o poškodení a stave pri vozidle aj rezervácii a hlásenia problémov od hostí s fotkami. Dokončené kontrolné zoznamy sa uzamknú, takže sa dodatočne nedajú zmeniť. S doplnkom Digitálne zmluvy sa podpísaná zmluva, kontrolné zoznamy, fotky a hlásenia hostí spoja do jedného balíka dôkazov.'},
    ],
    ctaTitle: 'Dôkazy z každého odovzdania',
    ctaBody: 'Kontrolné zoznamy s fotkami, po dokončení uzamknuté, pri každom vyzdvihnutí a vrátení. Vyskúšajte CamperFlow {days} dní zadarmo, bez platobnej karty.',
  },

  guestPreparation: {
    title: 'Čo poslať hosťom pred vyzdvihnutím obytnej dodávky',
    metaTitle: 'Čo poslať hosťom pred vyzdvihnutím dodávky',
    description: 'Čo by požičovne obytných dodávok mali poslať hosťom pred vyzdvihnutím: údaje o vyzdvihnutí, online check-in, návod k vozidlu a zoznam vecí.',
    intro: 'Najlepšie odovzdania sa začínajú niekoľko dní pred príchodom hosťa. Hosť, ktorý si prečítal, ako dodávka funguje, zbalil si správne veci a vyplnil svoje údaje, príde pokojnejší a odovzdanie trvá kratšie. Tu je, čo poslať a kedy.',
    blocks: [
      {type: 'h2', text: 'Údaje o vyzdvihnutí'},
      {type: 'list', items: [
        'Adresa s odkazom na mapu a informáciou, kde zaparkovať',
        'Čas vyzdvihnutia alebo výber z časových okien',
        'Čo si priniesť: vodičský preukaz, doklad totožnosti a všetko ďalšie, čo vyžaduje vaša zmluva',
        'Telefónne číslo, na ktorom ste v ten deň k zastihnutiu',
      ]},

      {type: 'h2', text: 'Online check-in'},
      {type: 'p', text: 'Údaje hosťa si vyžiadajte vopred: mená vodičov, adresu, údaje z vodičského preukazu a všetko ďalšie, čo potrebuje vaša zmluva. Prepisovať ich pri pulte je pomalé a ľahko sa pritom pomýliť. Online check-in vám tiež umožní odhaliť problém, napríklad chýbajúceho druhého vodiča, ešte pred príchodom hosťa.'},

      {type: 'h2', text: 'Návod k vozidlu'},
      {type: 'p', text: 'Krátky písomný návod odpovie na väčšinu otázok, kvôli ktorým by vám hostia inak volali hneď prvý večer. Prispôsobte ho konkrétnej dodávke, ktorú dostanú.'},
      {type: 'list', items: [
        'Plyn, kúrenie a teplá voda: ako ich zapnúť a vypnúť',
        'Čistá voda, odpadová voda a toaleta',
        'Elektrina: prípojka, obytná batéria a čo z čoho funguje',
        'Postele, stôl a sedadlá: ako sa prestavujú',
        'Markíza a ďalšie vybavenie',
        'Čo robiť, ak sa rozsvieti výstražná kontrolka',
      ]},
      {type: 'tip', text: 'Fotky skutočných vypínačov a ovládačov vo vašej dodávke fungujú lepšie než akýkoľvek popis.'},

      {type: 'h2', text: 'Zoznam vecí na zbalenie'},
      {type: 'p', text: 'Povedzte hosťom, čo už v dodávke je a čo si majú priniesť. Ušetrí to zbytočnú batožinu navyše aj klasickú vec, ktorá prvú noc chýba.'},
      {type: 'list', items: [
        'Čo je v cene, napríklad posteľná bielizeň, uteráky, kuchynské vybavenie a stoličky, ak ich poskytujete',
        'Čo si priniesť: oblečenie, jedlo a všetko, čo neposkytujete',
        'Doplnky, ktoré si ešte môžu pridať, napríklad nosič bicyklov alebo posteľnú bielizeň navyše',
      ]},

      {type: 'h2', text: 'Informácie o ceste'},
      {type: 'list', items: [
        'Vaše pravidlá pre dodávku podľa vašich podmienok: fajčenie, domáce zvieratá a podobne',
        'Tankovanie alebo nabíjanie a s akým stavom dodávku vrátiť',
        'Ako nahlásiť problém počas cesty, ideálne s fotkami',
      ]},

      {type: 'h2', text: 'Údaje o vrátení'},
      {type: 'list', items: [
        'Čas vrátenia alebo výber z časových okien',
        'V akom stave dodávku vrátiť: palivo, voda, toaleta a čistota',
        'Čo robiť, ak budú meškať',
      ]},

      {type: 'h2', text: 'Kedy to poslať'},
      {type: 'p', text: 'Údaje o vyzdvihnutí a odkaz na check-in pošlite čoskoro po rezervácii. Návod k vozidlu a zoznam vecí pošlite niekoľko dní pred cestou, keď na ňu hostia naozaj myslia, a deň vopred krátku pripomienku.'},
      {type: 'p', text: 'V CamperFlow dostane každá rezervácia zabezpečený odkaz pre hosťa s online check-inom, časovými oknami na vyzdvihnutie a vrátenie, informáciami o ceste, zoznamom vecí, návodmi k vozidlu a možnosťou nahlásiť problém s fotkami. Netreba sťahovať aplikáciu ani zakladať účet.'},
    ],
    ctaTitle: 'Každému hosťovi vlastnú stránku k ceste',
    ctaBody: 'Online check-in, časové okná, návody k vozidlu a zoznam vecí ku každej rezervácii. Vyskúšajte CamperFlow {days} dní zadarmo, bez platobnej karty.',
  },

  turnaround: {
    title: 'Príprava obytnej dodávky medzi prenájmami: kontrolný zoznam na čistenie a prípravu',
    metaTitle: 'Príprava obytnej dodávky medzi prenájmami',
    description: 'Ako pripraviť požičiavanú obytnú dodávku medzi hosťami: čistenie, doplnenie, kontroly a opravy v poradí, ktoré funguje aj v rušný deň výmeny.',
    intro: 'V hlavnej sezóne sa jedna dodávka môže ráno vrátiť a v to isté popoludnie znova odísť. Príprava medzi tým rozhodne, či ďalší hosť nájde čistú, kompletnú a funkčnú dodávku, alebo strávi prvý večer svojej cesty telefonovaním s vami. Pevné poradie práce ju zrýchli a zabezpečí, že sa na nič nezabudne.',
    blocks: [
      {type: 'h2', text: 'Začnite vrátením'},
      {type: 'p', text: 'Príprava sa začína skôr než čistenie. Dôkladná kontrola pri vrátení povie tímu, s čím má do činenia: poškodenie na opravu, veci chýbajúce vo vybavení, kúrenie, ktoré podľa hosťa prestalo fungovať. Čokoľvek zistíte pri vrátení, sa rieši oveľa ľahšie než niečo, na čo príde až ďalší hosť.'},
      {type: 'checklist', items: [
        'Kontrolný zoznam pri vrátení dokončený s fotkami, skôr než sa začne čistiť',
        'Nové poškodenia a závady zaznamenané, s rozhodnutím, či dodávka môže ísť ďalej von',
        'Chýbajúce alebo pokazené veci spísané, aby sa dali nahradiť',
        'Všetko, čo hosť nahlásil, prebraté, kým je ešte na mieste',
      ]},
      {type: 'tip', text: 'Hostí pri vrátení sa spýtajte jednu jednoduchú otázku: „Nefungovalo niečo?“ Veľa drobných závad nikto nenahlási, kým sa niekto nespýta.'},

      {type: 'h2', text: 'Vyprázdniť a vypratať'},
      {type: 'p', text: 'Najprv všetko vyneste, aby sa dalo čistiť naraz.'},
      {type: 'checklist', items: [
        'Posteľná bielizeň, uteráky a utierky do prania',
        'Koše vyprázdnené, z chladničky a skriniek odstránené zabudnuté jedlo',
        'Kazeta toalety vyprázdnená, vypláchnutá a naplnená správnou chémiou',
        'Nádrž na odpadovú vodu vyprázdnená',
        'Zabudnuté veci zabalené a označené rezerváciou',
        'Koberčeky a vyberateľné rohože vynesené',
      ]},

      {type: 'h2', text: 'Čistite v pevnom poradí'},
      {type: 'p', text: 'Postupujte zhora nadol a od zadnej časti dodávky k dverám, aby prach a nečistota nikdy nepadali na už čistý povrch. Rovnaké poradie zakaždým tiež uľahčuje následnú kontrolu práce.'},
      {type: 'checklist', items: [
        'Strešné vetráky, svietidlá a horné skrinky',
        'Kuchyňa: varná doska, drez, chladnička vrátane tesnení, skrinky zvnútra',
        'Kúpeľňa: toaleta, umývadlo, sprchová vanička a odtok',
        'Stôl, pracovné dosky a každá kľučka a vypínač',
        'Čalúnenie skontrolované na škvrny a vysaté',
        'Okná a zrkadlá zvnútra',
        'Kabína: palubná doska, volant, priestor pre nohy a priehradky vo dverách',
        'Podlahy vysaté a umyté až nakoniec',
        'Dodávka umytá zvonka, s čistými oknami, zrkadlami a svetlami',
      ]},

      {type: 'h2', text: 'Doplniť a natankovať'},
      {type: 'checklist', items: [
        'Čistá posteľná bielizeň a uteráky, ak ich poskytujete',
        'Kuchynské vybavenie kompletné podľa zoznamu vybavenia',
        'Spotrebný materiál: chémia do toalety, prostriedok na riad, vrecia do koša, toaletný papier',
        'Čistá voda doplnená, ak to sľubujú vaše podmienky',
        'Plynové fľaše skontrolované a plná náhradná fľaša na mieste, ak ju poskytujete',
        'Stav paliva alebo nabitia podľa toho, čo sľubujú vaše podmienky',
        'Kempingové stoličky, stôl, nájazdové kliny, prípojný kábel a hadica späť na mieste',
        'Doklady k vozidlu, číslo asistenčnej služby a vaše kontaktné údaje v dodávke',
      ]},

      {type: 'h2', text: 'Skontrolujte, skôr než ju označíte ako pripravenú'},
      {type: 'p', text: 'Krátka záverečná kontrola niekým, kto nečistil, zachytí väčšinu prehliadnutých vecí. Nemusí byť dlhá, len zakaždým rovnaká.'},
      {type: 'checklist', items: [
        'Kúrenie, teplá voda, chladnička a vodné čerpadlo fungujú',
        'Svetlá zvnútra aj zvonka vrátane smeroviek',
        'Obytná batéria nabitá',
        'Pneumatiky vyzerajú v poriadku a na palubnej doske nesvieti žiadna výstražná kontrolka',
        'Žiadny zápach vlhkosti, dymu ani starého jedla',
        'Závady zistené pri vrátení opravené alebo zaznamenané s rozhodnutím, čo s nimi',
      ]},

      {type: 'h2', text: 'Vedzte, ktoré dodávky sú pripravené'},
      {type: 'p', text: 'V rušný deň často nie je najťažšie čistenie, ale vedieť, v akom stave je každá dodávka: ktoré sa už vrátili, ktoré sa čistia, ktoré majú otvorenú závadu a ktoré sú pripravené vyraziť. Pri dvoch dodávkach stačí tabuľa alebo skupinový chat; pri viacerých sa veci strácajú. Dajte každej dodávke jasný stav a zabezpečte, aby sa ako pripravená dala označiť len skontrolovaná dodávka.'},
      {type: 'p', text: 'V CamperFlow sa po dokončení kontrolného zoznamu pri vrátení aktualizuje pripravenosť dodávky: zaradená na čistenie alebo uvoľnená pre ďalší prenájom. Operačný panel ukazuje dnešné vyzdvihnutia a vrátenia vedľa pripravenosti každej dodávky a dodávky s otvorenými problémami alebo neúplnými prípravnými kontrolami sú označené skôr, než sa dostanú k hosťovi.'},
    ],
    ctaTitle: 'Každú prípravu vidíte na jednom paneli',
    ctaBody: 'CamperFlow ukáže dnešné vyzdvihnutia, vrátenia a pripravenosť každej dodávky na každom telefóne. Vyskúšajte všetko {days} dní zadarmo, bez platobnej karty.',
  },

  seasonStart: {
    title: 'Príprava flotily na sezónu: kontrolný zoznam pre obytné dodávky a obytné autá',
    metaTitle: 'Kontrolný zoznam na začiatok sezóny pre požičovne',
    description: 'Kontrolný zoznam na začiatok sezóny pre požičovne obytných dodávok a áut: kontroly a doklady, mechanika a obytná časť, aj odstavenie vozidiel na zimu.',
    intro: 'Týždne pred prvou rezerváciou roka rozhodnú o tom, aká pokojná bude sezóna. Dodávka, ktorá zmešká termín kontroly, alebo dodávka s netesnosťou vody, ktorú cez zimu nikto nezbadal, dokáže sama zrušiť rezerváciu. Začiatok sezóny plánujte ako projekt, vozidlo po vozidle, a začnite dosť skoro, aby čakanie na termín v servise nezasiahlo vaše prvé vyzdvihnutie.',
    blocks: [
      {type: 'h2', text: 'Najprv termíny a doklady'},
      {type: 'p', text: 'Začnite všetkým, čo má dátum, pretože práve to treba objednať vopred. Ktoré kontroly sa vás týkajú, závisí od vašej krajiny a vašich vozidiel, preto si overte pravidlá tam, kde podnikáte. Typické položky:'},
      {type: 'checklist', items: [
        'Technická kontrola, ak jej termín pripadne na obdobie sezóny',
        'Revízia plynového zariadenia a servis obytnej časti',
        'Servis vozidla podľa plánu výrobcu',
        'Obnovenie poistenia, registrácie a cestnej dane',
        'Asistenčná služba pre každú dodávku',
        'Známky alebo registrácie pre mýto a nízkoemisné zóny tam, kam budú cestovať vaši hostia',
      ]},
      {type: 'tip', text: 'Všetky termíny všetkých dodávok dajte do jedného zoznamu zoradeného podľa dátumu. Čokoľvek, čo počas sezóny vyprší, objednajte hneď, nie až v júli.'},

      {type: 'h2', text: 'Kontrola mechaniky'},
      {type: 'checklist', items: [
        'Pneumatiky: dezén, poškodenie a vek, aj pri rezerve. Pneumatiky, ktoré celú zimu stáli, môžu mať deformácie od státia alebo praskliny',
        'Tlak v pneumatikách nastavený na hmotnosť naloženej dodávky',
        'Brzdy a ručná brzda na svahu',
        'Štartovacia aj obytná batéria otestované',
        'Olej, chladiaca kvapalina, brzdová kvapalina a kvapalina do ostrekovačov',
        'Stierače a všetky svetlá, zvnútra aj zvonka',
        'Kúrenie a klimatizácia v kabíne',
      ]},

      {type: 'h2', text: 'Obytná časť po zime'},
      {type: 'checklist', items: [
        'Vodný systém prepláchnutý a vyčistený, filtre vymenené a pod tlakom žiadne netesnosti',
        'Vlhkosť: steny, rohy a podlaha skontrolované, či nie sú mäkké miesta alebo zatuchnutý zápach',
        'Tesnenia okolo okien, strešných okien a strechy skontrolované',
        'Plynové spotrebiče: varná doska, kúrenie, chladnička a bojler fungujú, pri akejkoľvek pochybnosti ich skontroluje kvalifikovaný technik',
        'Detektory dymu a oxidu uhoľnatého otestované, s novými batériami',
        'Hasiaci prístroj a protipožiarna deka v lehote platnosti',
        'Markíza úplne vysunutá, skontrolovaná a vyčistená',
        'Chladnička otestovaná na každý zdroj energie, ktorý podporuje',
      ]},

      {type: 'h2', text: 'Vybavenie a veci pre hostí'},
      {type: 'checklist', items: [
        'Kuchynské vybavenie spočítané podľa zoznamu vybavenia, opotrebované kusy vymenené',
        'Posteľná bielizeň a uteráky skontrolované na škvrny a opotrebenie',
        'Lekárnička, výstražný trojuholník a reflexné vesty kompletné a v lehote platnosti',
        'Kempingové stoličky, stôl a nájazdové kliny skontrolované',
        'Prípojný kábel, adaptéry a hadica na vodu na mieste a nepoškodené',
      ]},

      {type: 'h2', text: 'Informácie pre hostí'},
      {type: 'p', text: 'Cez zimu sa veci menia: nové kúrenie, iný dodávateľ plynu, nová adresa vyzdvihnutia. Skôr než príde prvý hosť, prejdite všetko, čo hostia čítajú.'},
      {type: 'list', items: [
        'Návod ku každej dodávke: zodpovedá dodávke v jej súčasnom stave',
        'Ceny, sezóny a minimálne dĺžky prenájmu na nový rok',
        'Fotky na webe a v ponukách: stále ukazujú dodávky také, aké sú',
        'Pokyny k vyzdvihnutiu, otváracie hodiny a núdzové kontakty',
      ]},

      {type: 'h2', text: 'Váš tím a vaše kontrolné zoznamy'},
      {type: 'p', text: 'Na začiatku sezóny prichádzajú noví zamestnanci a tí, ktorí sa vracajú, mali mesiace voľna. Prejdite kontrolné zoznamy pre odovzdanie a vrátenie so všetkými, doplňte do nich, čo ste sa naučili minulý rok, a s každým novým členom tímu urobte jedno cvičné odovzdanie, skôr než bude s hosťom sám.'},

      {type: 'h2', text: 'Na konci sezóny: odstavenie dodávok'},
      {type: 'p', text: 'Dobrý začiatok sezóny sa začína tým, ako boli dodávky odstavené. Riaďte sa pokynmi každého výrobcu a vo všeobecnosti platí:'},
      {type: 'checklist', items: [
        'Vodný systém úplne vypustený vrátane bojlera, ak bude dodávka stáť v mraze',
        'Dodávka dôkladne vyčistená, nikde žiadne jedlo',
        'Dvierka chladničky a mrazničky nechané otvorené, aby neplesniveli',
        'Batérie udržiavané nabité alebo odpojené podľa odporúčania výrobcu',
        'Vetranie nechané otvorené tam, kde je to bezpečné, proti vlhkosti',
        'Každá závada a každé prianie zo sezóny zapísané, aby sa dali vyriešiť do jari',
      ]},

      {type: 'h2', text: 'Termíny na jednom mieste'},
      {type: 'p', text: 'Termíny kontrol a servisu bežia podľa vlastných hodín, nezávisle od vašich rezervácií, a prepadnutý termín často vyjde najavo, až keď má dodávka vyraziť. Evidujte ich pri každej dodávke na jednom mieste, s upozornením dostatočne dlho pred tým, ako ktorýkoľvek z nich vyprší.'},
      {type: 'p', text: 'CamperFlow eviduje servisné termíny, certifikáty s dátumom platnosti a ďalšie položky súladu pri každej dodávke a pred vypršaním čohokoľvek upozorní váš tím push notifikáciami. Dodávky s vypršanými položkami súladu sú označené na operačnom paneli, takže žiadna neodíde v stave, v akom by nemala.'},
    ],
    ctaTitle: 'Už nikdy nezmeškajte termín kontroly',
    ctaBody: 'CamperFlow stráži termíny súladu pri každej dodávke a upozorní váš tím pred ich vypršaním. Vyskúšajte všetko {days} dní zadarmo, bez platobnej karty.',
  },

  directBookings: {
    title: 'Ako získať viac rezervácií obytných dodávok priamo na vlastnom webe',
    metaTitle: 'Priame rezervácie pre požičovne obytných dodávok',
    description: 'Ako môžu požičovne obytných dodávok a áut prijímať viac rezervácií na vlastnom webe: čo hostia potrebujú, cenové pravidlá a odkiaľ rezervácie prichádzajú.',
    intro: 'Rezervačné platformy prinášajú dosah a pre mnohé požičovne sú zdrojom prvých rezervácií. Každá rezervácia cez platformu však nesie províziu a vzťah s hosťom čiastočne patrí niekomu inému. Priame rezervácie na vlastnom webe platformy nenahradia zo dňa na deň, ale každá, ktorú získate, je rezervácia, ktorá vám zostane celá.',
    blocks: [
      {type: 'h2', text: 'Prečo sa priame rezervácie oplatia'},
      {type: 'list', items: [
        'Žiadna provízia z rezervácie',
        'Vaše vlastné podmienky, pravidlá zálohy a storno podmienky, nie podmienky platformy',
        'Priamy vzťah s hosťom, ktorý si u vás s väčšou pravdepodobnosťou rezervuje znova',
        'Vaše vlastné ceny, bez toho, aby ste do nich museli započítať províziu',
      ]},
      {type: 'p', text: 'Nemusí to byť všetko, alebo nič. Mnohé požičovne si platformy ponechávajú kvôli dosahu a snažia sa presunúť opakovaných hostí a rezervácie na odporúčanie na vlastný web.'},
      {type: 'link', href: '/pricing#calculator', text: 'Vypočítajte si, koľko vás provízie stoja za rok'},

      {type: 'h2', text: 'Čo hostia potrebujú, aby si rezervovali priamo'},
      {type: 'p', text: 'Hostia sú zvyknutí na pohodlie rezervačných platforiem. Váš web ich nemusí kopírovať, ale musí odpovedať na tie isté otázky bez toho, aby niekto musel najprv posielať e-mail.'},
      {type: 'checklist', items: [
        'Ktoré termíny sú voľné, viditeľné bez pýtania',
        'Celková cena za ich termíny vrátane doplnkov, skôr než sa zaviažu',
        'Vaše podmienky zrozumiteľne: záloha, kilometre, storno, čo je v cene',
        'Skutočné fotky každej dodávky, zvnútra aj zvonka',
        'Kto ste: adresa, telefónne číslo a meno',
        'Rýchla odpoveď: potvrdenie, alebo aspoň reakcia, v ten istý deň',
      ]},
      {type: 'tip', text: 'Pri „Pošlite nám dopyt a ozveme sa vám s cenou“ odchádzajú hostia ku každému, kto cenu ukáže hneď. Ak môžete zmeniť len jednu vec, ukážte cenu.'},

      {type: 'h2', text: 'Žiadosť alebo okamžitá rezervácia'},
      {type: 'p', text: 'Žiadosť o rezerváciu vám umožní skontrolovať každú rezerváciu predtým, ako ju prijmete: termíny, hosťa, prípadné špeciálne želania. Okamžitá rezervácia je pre hosťa rýchlejšia a dobre funguje pri dodávkach a termínoch, kde by ste prijali každého, kto spĺňa vaše podmienky. Mnohé požičovne začínajú so žiadosťami a okamžitú rezerváciu zapnú pre niektoré dodávky, keď už dôverujú svojim cenovým pravidlám.'},

      {type: 'h2', text: 'Nastavte cenové pravidlá raz'},
      {type: 'p', text: 'Cena na vašom webe musí byť zakaždým správna, bez toho, aby ste každú žiadosť kontrolovali ručne. Spíšte pravidlá, ktoré už teraz používate v hlave:'},
      {type: 'list', items: [
        'Sezóny a ich ceny, za noc alebo za deň',
        'Minimálna dĺžka prenájmu, ktorá sa môže líšiť podľa sezóny',
        'Doplnky a ich ceny: posteľná bielizeň, nosič bicyklov, kempingové vybavenie',
        'Záloha a platba: celá suma alebo záloha a kedy je splatný zvyšok',
        'Prípadné zľavy, napríklad pre vracajúcich sa hostí',
      ]},

      {type: 'h2', text: 'Priveďte hostí na svoj web'},
      {type: 'list', items: [
        'Váš profil firmy na Google s fotkami a odkazom na rezervačnú stránku',
        'Odkaz na váš web v každej správe hosťom, potvrdení a e-maile',
        'Vracajúci sa hostia: dôvod rezervovať nabudúce priamo, napríklad zľava pre vracajúcich sa hostí',
        'Skutočné recenzie: požiadajte o ne hostí po vydarenej ceste',
        'Vaše profily na sociálnych sieťach s odkazom priamo na rezervačnú stránku',
      ]},

      {type: 'h2', text: 'Vedzte, odkiaľ prichádzajú vaše rezervácie'},
      {type: 'p', text: 'Keď začnú prichádzať priame rezervácie, zistite, ktoré kanály ich prinášajú: vyhľadávanie, sociálne siete, reklamy alebo vracajúci sa hostia. Potom môžete investovať čas a peniaze tam, kde to funguje. Analytika na vašom webe, do ktorej posiela svoje udalosti aj váš rezervačný nástroj, ukáže, ktoré návštevy sa menia na žiadosti a rezervácie.'},

      {type: 'h2', text: 'Rezervačný widget na vlastnom webe'},
      {type: 'p', text: 'Doplnok Online rezervácie od CamperFlow umiestni na váš vlastný web widget na žiadosti o rezerváciu s cenami podľa vašich vlastných pravidiel: sezóny, minimálny počet nocí, doplnky, zľavy pre vracajúcich sa hostí a záloha alebo platba celej sumy. Hostia hneď vidia cenu a pred odoslaním žiadosti prijmú vaše podmienky; vy potvrdíte alebo zamietnete v schránke žiadostí. S vlastným účtom Stripe môžete zapnúť okamžitú rezerváciu so zálohou kartou. Udalosti z widgetu idú do Google Analytics a Google Ads a priame rezervácie sú na tej istej časovej osi ako všetky ostatné.'},
      {type: 'link', href: '/online-booking', text: 'Pozrite si, ako funguje doplnok Online rezervácie'},
    ],
    ctaTitle: 'Prijímajte žiadosti o rezerváciu na vlastnom webe',
    ctaBody: 'Vyskúšajte CamperFlow s doplnkom Online rezervácie {days} dní zadarmo, bez platobnej karty.',
  },
};
