import type {GuideKey} from '@/lib/seo';
import type {Guide} from '../types';

// Czech translation of the guides. Source: the `en` text in lib/guides/*.ts. Same blocks, same order.
export const cs: Record<GuideKey, Guide> = {
  handoverChecklist: {
    title: 'Kontrolní seznam pro předání obytné dodávky: co zkontrolovat při vyzvednutí a vrácení',
    metaTitle: 'Předání obytné dodávky: kontrolní seznam',
    description: 'Praktický kontrolní seznam pro půjčovny obytných dodávek: co zkontrolovat a vyfotit při vyzvednutí a vrácení, od karoserie a pneumatik po plyn a vodu.',
    intro: 'Právě při předání většina problémů s pronájmem buď začíná, nebo se jim dá předejít. Když se každá kontrola dělá stejně a s fotkami, chybějící klika k markýze nebo nový škrábanec přestanou být předmětem debaty. Použijte tento kontrolní seznam jako výchozí bod a přizpůsobte ho svým dodávkám.',
    blocks: [
      {type: 'h2', text: 'Než host přijede'},
      {type: 'checklist', items: [
        'Dodávka uklizená uvnitř i zvenku a úklid zkontrolovaný někým dalším',
        'Stav paliva nebo nabití podle vašich podmínek',
        'Nádrž na čistou vodu a odpadní nádrž ve stavu podle vašich podmínek',
        'Plynové lahve zkontrolované a rezervní lahev na místě, pokud ji poskytujete',
        'Vše ze seznamu vybavení ve vozidle: židle, stůl, vyrovnávací klíny, kabel k elektrické přípojce, hadice na vodu, kuchyňské vybavení',
        'Doklady k vozidlu, číslo asistenční služby a vaše kontaktní údaje ve vozidle',
      ]},
      {type: 'p', text: 'Když to uděláte před příjezdem hosta, samotné předání bude krátké. Váš personál nehledá chybějící kabel, zatímco host čeká, a cokoli chybí, se dá ještě doplnit.'},

      {type: 'h2', text: 'Kontrola exteriéru při vyzvednutí'},
      {type: 'p', text: 'Obejděte dodávku spolu s hostem. Vyfoťte každý bok, přední i zadní část a pak pořiďte detailní snímky všeho, co už je poškozené, aby to bylo jasně zaznamenané jako stávající poškození.'},
      {type: 'checklist', items: [
        'Karoserie: škrábance a promáčkliny, hlavně na nárazníkech a rozích',
        'Čelní sklo a okna: odštěpky a praskliny',
        'Pneumatiky: dezén a viditelná poškození, včetně rezervy, pokud ji vozidlo má',
        'Světla a blinkry',
        'Markýza, nosič kol, střešní box a žebřík',
        'Vstupní dveře do obytné části, dvířka úložných prostorů a jejich zámky',
        'Části viditelné zespodu: schůdek, zástěrky, tažné zařízení',
      ]},

      {type: 'h2', text: 'Interiér a obytná část'},
      {type: 'checklist', items: [
        'Čalounění, matrace a závěsy: skvrny a trhliny',
        'Kuchyň: varná deska, lednice, dřez a západky skříněk',
        'Topení a teplá voda',
        'Obytná baterie nabitá, kabel k přípojce ve vozidle',
        'Toaleta čistá a kazeta prázdná',
        'Vodní čerpadlo a kohoutky',
        'Okna, rolety a sítě proti hmyzu se dají otevřít a zavřít',
      ]},

      {type: 'h2', text: 'Hodnoty k zaznamenání'},
      {type: 'list', items: [
        'Stav kilometrů',
        'Stav paliva, u elektrické dodávky stav nabití',
        'Čistá voda a plyn, pokud je podle vašich podmínek účtujete',
        'Čas předání',
      ]},
      {type: 'p', text: 'Zaznamenejte je na začátku i na konci pronájmu. Mnoho debat při vrácení se nakonec točí kolem jednoho z těchto čísel, takže fotka palubní desky a ukazatelů se vyplatí pokaždé.'},

      {type: 'h2', text: 'Vysvětlení dodávky hostovi'},
      {type: 'p', text: 'Hosté, kteří jedou poprvé, potřebují víc než jen obchůzku kolem vozidla. Ukažte jim, jak:'},
      {type: 'list', items: [
        'vyrovnat dodávku a používat klíny',
        'zapnout plyn, topení a teplou vodu',
        'napustit čistou vodu a vypustit odpadní vodu a kazetu toalety',
        'se připojit k elektrické přípojce a co funguje jen na baterii',
        'vysunout markýzu a kdy ji zatáhnout',
        'vás zastihnout, když se něco porouchá',
      ]},
      {type: 'tip', text: 'Z desetiminutové ukázky si hosté zapamatují jen málo. Pošlete jim stejné informace před cestou jako písemný návod, aby si ho mohli přečíst doma a znovu se do něj podívat na cestě.'},

      {type: 'h2', text: 'Při vrácení'},
      {type: 'p', text: 'Při vrácení použijte stejný kontrolní seznam ve stejném pořadí a fotografujte ze stejných úhlů. Záznam je užitečný právě proto, že porovnáváte srovnatelné.'},
      {type: 'checklist', items: [
        'Stejné fotky exteriéru jako při vyzvednutí',
        'Každé nové poškození vyfocené zblízka i z dálky',
        'Hodnoty: kilometry, palivo, voda a plyn',
        'Vybavení kompletní, včetně drobností, jako jsou kabely a hadice',
        'Čistota interiéru podle vašich podmínek',
        'Kazeta toalety a odpadní voda vypuštěné, pokud to vaše podmínky vyžadují',
        'Klíče, dálkové ovladače a doklady vrácené',
      ]},

      {type: 'h2', text: 'Pokaždé stejně'},
      {type: 'p', text: 'Kontrolní seznam funguje, jen když ho používají všichni. Mějte jednu verzi pro celý tým, označte kroky, které nelze přeskočit, a vyplněný seznam i s fotkami ukládejte k rezervaci. Pokud budete někdy potřebovat doložit, jak dodávka v daný den vypadala, záznam máte k dispozici.'},
      {type: 'p', text: 'CamperFlow to zvládne na každém telefonu: personál prochází váš kontrolní seznam s fotkami při vyzvednutí a vrácení, povinné kroky nejde přeskočit a dokončené kontrolní seznamy se uzamknou, takže záznam zůstane tak, jak byl.'},
    ],
    ctaTitle: 'Každé předání podle stejného kontrolního seznamu',
    ctaBody: 'CamperFlow vám dá kontrolní seznamy pro předání a vrácení s fotkami na každý telefon. Vyzkoušejte vše {days} dní zdarma, bez platební karty.',
  },

  damageEvidence: {
    title: 'Jak dokumentovat poškození pronajímaných obytných dodávek',
    metaTitle: 'Jak dokumentovat poškození obytných dodávek',
    description: 'Jak mohou půjčovny obytných dodávek a vozů dokumentovat poškození, aby spory řešily důkazy: fotky, hodnoty a záznamy při vyzvednutí a vrácení.',
    intro: 'Když host vrátí dodávku s novou promáčklinou, otázkou je málokdy, jestli tam promáčklina je. Jde o to, jestli tam byla už předtím. Odpověď závisí na tom, co jste zaznamenali při vyzvednutí. Tento návod ukazuje, jak vytvořit záznam, který obstojí, aniž by se vaše předání zpomalila.',
    blocks: [
      {type: 'h2', text: 'Začněte vyzvednutím, ne vrácením'},
      {type: 'p', text: 'Důkazy o poškození vznikají při vyzvednutí. Pokud je záznam ze začátku pronájmu neúplný, ani dokonalá sada fotek z vrácení mnoho nedokáže. Berte kontrolu při vyzvednutí jako nejdůležitější část celého procesu.'},
      {type: 'list', items: [
        'Vyfoťte všechny čtyři strany, přední i zadní část',
        'Stávající poškození zaznamenejte zblízka, každé s krátkou poznámkou',
        'Ukažte hostovi stávající poškození dřív, než odjede',
        'Požádejte hosta, aby stav potvrdil, například podpisem kontrolního seznamu',
      ]},

      {type: 'h2', text: 'Fotky, které něco dokazují'},
      {type: 'checklist', items: [
        'Jeden celkový záběr, který ukazuje, kde na dodávce poškození je, a pak detail samotného poškození',
        'Stejné úhly při vyzvednutí i vrácení, aby se daly porovnat',
        'Dobré světlo: v případě potřeby dodávku přeparkujte ze stínu',
        'Vedle drobných odštěpků a škrábanců něco pro měřítko, třeba mince',
        'Originální fotky uchované i s datem a časem',
      ]},
      {type: 'tip', text: 'Samotný detail škrábance se snadno zpochybní. Celkový záběr celého boku, po kterém následuje detail, se rozporuje mnohem hůř.'},

      {type: 'h2', text: 'Zaznamenejte i hodnoty'},
      {type: 'p', text: 'Ne každý spor se týká karoserie. Palivo, kilometry a chybějící vybavení vyvolávají stejně tolik debat. Zaznamenejte stav kilometrů, stav paliva nebo nabití a vybavení na začátku i na konci pronájmu, ideálně s fotkou palubní desky.'},

      {type: 'h2', text: 'Zapisujte hned na místě'},
      {type: 'p', text: 'Poznámky sepsané o několik dní později se snadno zpochybní. Nové poškození zaznamenejte, dokud je host ještě na místě, popište ho jednoduchými slovy (kde je, co to je, jak je velké) a dejte hostovi možnost si ho prohlédnout. Pokud host nahlásí problém během cesty, uložte jeho zprávu a fotky také k rezervaci.'},

      {type: 'h2', text: 'Celý záznam pohromadě'},
      {type: 'p', text: 'Fotky v telefonu některého z pracovníků, poznámky na papíře a rezervace v jiném systému: po měsících se z toho celý příběh poskládá jen těžko. Vše k jednomu pronájmu mějte na jednom místě, propojené s rezervací:'},
      {type: 'list', items: [
        'Kontrolní seznam při vyzvednutí s fotkami',
        'Kontrolní seznam při vrácení s fotkami',
        'Hlášení problémů od hosta během cesty',
        'Podepsaná nájemní smlouva a vaše podmínky',
      ]},

      {type: 'h2', text: 'Řešte to v klidu'},
      {type: 'p', text: 'Když je záznam jasný, většina rozhovorů je krátká: ukážete fotku z vyzvednutí a fotku z vrácení vedle sebe. Jak poškození účtujete a co si smíte ponechat z kauce, závisí na vaší smlouvě a na právu v místě, kde podnikáte. Jasně to uveďte ve svých podmínkách, a pokud si nejste jistí, nechte si poradit.'},
      {type: 'p', text: 'CamperFlow tento záznam vede za vás: kontrolní seznamy s fotkami při vyzvednutí a vrácení, záznamy o poškození a stavu u vozidla i rezervace a hlášení problémů od hostů s fotkami. Dokončené kontrolní seznamy se uzamknou, takže je nejde dodatečně změnit. S doplňkem Digitální smlouvy se podepsaná smlouva, kontrolní seznamy, fotky a hlášení hostů spojí do jednoho balíčku důkazů.'},
    ],
    ctaTitle: 'Mějte důkazy z každého předání',
    ctaBody: 'Kontrolní seznamy s fotkami, po dokončení uzamčené, pro každé vyzvednutí a vrácení. Vyzkoušejte CamperFlow {days} dní zdarma, bez platební karty.',
  },

  guestPreparation: {
    title: 'Co poslat hostům před vyzvednutím obytné dodávky',
    metaTitle: 'Co poslat hostům před vyzvednutím obytné dodávky',
    description: 'Co poslat hostům půjčovny obytných dodávek před vyzvednutím: údaje k vyzvednutí, online check-in, návod k vozidlu a seznam věcí, aby přijeli připravení.',
    intro: 'Nejlepší předání začínají několik dní před příjezdem hosta. Host, který si přečetl, jak dodávka funguje, sbalil si správné věci a vyplnil své údaje, přijede klidnější a předání zabere méně času. Tady je, co poslat a kdy.',
    blocks: [
      {type: 'h2', text: 'Údaje k vyzvednutí'},
      {type: 'list', items: [
        'Adresa s odkazem na mapu a informací, kde zaparkovat',
        'Čas vyzvednutí, nebo výběr z časových oken',
        'Co vzít s sebou: řidičský průkaz, doklad totožnosti a cokoli dalšího, co vyžaduje vaše smlouva',
        'Telefonní číslo, na kterém jste v ten den k zastižení',
      ]},

      {type: 'h2', text: 'Online check-in'},
      {type: 'p', text: 'Údaje hosta získejte ještě před dnem vyzvednutí: jména řidičů, adresu, údaje z řidičského průkazu a cokoli dalšího, co potřebuje vaše smlouva. Vypisovat je u pultu je pomalé a snadno se při tom udělá chyba. Díky online check-inu také můžete odhalit problém, například chybějícího druhého řidiče, ještě než host přijede.'},

      {type: 'h2', text: 'Návod k vozidlu'},
      {type: 'p', text: 'Krátký písemný návod zodpoví většinu otázek, kvůli kterým by vám hosté jinak první večer volali. Ať se týká přesně té dodávky, kterou dostanou.'},
      {type: 'list', items: [
        'Plyn, topení a teplá voda: jak je zapnout a vypnout',
        'Čistá voda, odpadní voda a toaleta',
        'Elektřina: přípojka, obytná baterie a co na čem běží',
        'Postele, stůl a sedadla: jak se přestavují',
        'Markýza a další vybavení',
        'Co dělat, když se rozsvítí kontrolka',
      ]},
      {type: 'tip', text: 'Fotky skutečných vypínačů a ovládacích prvků ve vaší dodávce fungují lépe než jakýkoli popis.'},

      {type: 'h2', text: 'Seznam věcí'},
      {type: 'p', text: 'Řekněte hostům, co už ve vozidle je a co si mají přivézt. Ušetří to věci zabalené zbytečně dvakrát i klasickou chybějící věc první noc.'},
      {type: 'list', items: [
        'Co je součástí, například ložní prádlo, ručníky, kuchyňské vybavení a židle, pokud je poskytujete',
        'Co si přivézt: oblečení, jídlo a cokoli, co neposkytujete',
        'Doplňky, které si ještě mohou přiobjednat, například nosič kol nebo ložní prádlo navíc',
      ]},

      {type: 'h2', text: 'Informace k cestě'},
      {type: 'list', items: [
        'Vaše pravidla pro vozidlo podle vašich podmínek: kouření, zvířata a podobně',
        'Tankování nebo nabíjení a s jakým stavem vozidlo vrátit',
        'Jak během cesty nahlásit problém, ideálně s fotkami',
      ]},

      {type: 'h2', text: 'Údaje k vrácení'},
      {type: 'list', items: [
        'Čas vrácení, nebo výběr z časových oken',
        'V jakém stavu dodávku vrátit: palivo, voda, toaleta a úklid',
        'Co dělat, když se zpozdí',
      ]},

      {type: 'h2', text: 'Kdy to poslat'},
      {type: 'p', text: 'Údaje k vyzvednutí a odkaz na check-in pošlete brzy po rezervaci. Návod k vozidlu a seznam věcí pošlete několik dní před cestou, kdy na ni hosté opravdu myslí, a den předem krátkou připomínku.'},
      {type: 'p', text: 'V CamperFlow dostane každá rezervace zabezpečený odkaz pro hosta s online check-inem, časovými okny pro vyzvednutí a vrácení, informacemi o cestě, seznamem věcí a návody k vozidlu a s možností nahlásit problémy s fotkami. Není potřeba stahovat aplikaci ani zakládat účet.'},
    ],
    ctaTitle: 'Dejte každému hostovi vlastní stránku k cestě',
    ctaBody: 'Online check-in, časová okna, návody k vozidlu a seznam věcí ke každé rezervaci. Vyzkoušejte CamperFlow {days} dní zdarma, bez platební karty.',
  },

  turnaround: {
    title: 'Příprava obytné dodávky mezi pronájmy: kontrolní seznam pro úklid a přípravu',
    metaTitle: 'Příprava obytné dodávky mezi pronájmy: postup',
    description: 'Jak připravit pronajímanou obytnou dodávku mezi dvěma hosty: úklid, doplnění vybavení, kontroly a opravy v pořadí, které funguje i v rušný den výměny.',
    intro: 'V hlavní sezóně se jedna dodávka může ráno vrátit a odpoledne znovu vyjet. Příprava mezi tím rozhoduje, jestli další host najde čistou, kompletní a funkční dodávku, nebo stráví první večer své cesty telefonováním s vámi. Pevné pořadí práce přípravu zrychlí a zajistí, že se na nic nezapomene.',
    blocks: [
      {type: 'h2', text: 'Začněte vrácením'},
      {type: 'p', text: 'Příprava začíná dřív než úklid. Důkladná kontrola při vrácení týmu řekne, s čím má co do činění: poškození k opravě, chybějící věci z vybavení, topení, které podle hosta přestalo fungovat. Cokoli, co se zjistí při vrácení, se řeší mnohem snáz než něco, na co přijde až další host.'},
      {type: 'checklist', items: [
        'Kontrolní seznam při vrácení dokončený s fotkami, ještě než začne úklid',
        'Nová poškození a závady zaznamenané, s rozhodnutím, zda dodávka může znovu vyjet',
        'Chybějící nebo rozbité věci sepsané, aby se daly nahradit',
        'Doptat se na vše, co host nahlásil, dokud je ještě na místě',
      ]},
      {type: 'tip', text: 'Při vrácení se hostů zeptejte na jednu jednoduchou otázku: „Nefungovalo něco?“ Mnoho drobných závad se nikdy nenahlásí, pokud se nikdo nezeptá.'},

      {type: 'h2', text: 'Vyprázdnit a vyklidit'},
      {type: 'p', text: 'Nejdřív všechno vyndejte, aby se dalo uklidit na jeden zátah.'},
      {type: 'checklist', items: [
        'Ložní prádlo, ručníky a utěrky vyndané do praní',
        'Koše vysypané, lednice a skříňky zbavené zapomenutého jídla',
        'Kazeta toalety vyprázdněná, vypláchnutá a naplněná správnou chemií',
        'Odpadní nádrž vypuštěná',
        'Zapomenuté věci zabalené a označené rezervací',
        'Koberečky a vyjímatelné rohože vyndané',
      ]},

      {type: 'h2', text: 'Úklid v pevném pořadí'},
      {type: 'p', text: 'Postupujte shora dolů a od zadní části dodávky ke dveřím, aby prach a nečistoty nikdy nepadaly na už uklizený povrch. Stejné pořadí pokaždé také usnadňuje práci následně zkontrolovat.'},
      {type: 'checklist', items: [
        'Střešní větrání, svítidla a horní skříňky',
        'Kuchyň: varná deska, dřez, lednice uvnitř a její těsnění, skříňky uvnitř',
        'Koupelna: toaleta, umyvadlo, sprchová vanička a odtok',
        'Stůl, pracovní desky a všechny úchyty a vypínače',
        'Čalounění zkontrolované na skvrny a vysáté',
        'Okna a zrcadla zevnitř',
        'Kabina: palubní deska, volant, prostor pro nohy a kapsy ve dveřích',
        'Podlahy vysáté a vytřené až nakonec',
        'Exteriér umytý, okna, zrcátka a světla čistá',
      ]},

      {type: 'h2', text: 'Doplnit vybavení a náplně'},
      {type: 'checklist', items: [
        'Čisté ložní prádlo a ručníky, pokud je poskytujete',
        'Kuchyňské vybavení kompletní podle seznamu vybavení',
        'Spotřební materiál: chemie do toalety, prostředek na nádobí, pytle na odpadky, toaletní papír',
        'Čistá voda napuštěná, pokud ji slibují vaše podmínky',
        'Plynové lahve zkontrolované a plná rezervní lahev na místě, pokud ji poskytujete',
        'Stav paliva nebo nabití podle vašich podmínek',
        'Kempingové židle, stůl, vyrovnávací klíny, kabel k přípojce a hadice zpět na svém místě',
        'Doklady k vozidlu, číslo asistenční služby a vaše kontaktní údaje ve vozidle',
      ]},

      {type: 'h2', text: 'Kontrola, než dodávku označíte jako připravenou'},
      {type: 'p', text: 'Krátká závěrečná kontrola od někoho, kdo neuklízel, zachytí většinu přehlédnutí. Nemusí být dlouhá, jen pokaždé stejná.'},
      {type: 'checklist', items: [
        'Topení, teplá voda, lednice a vodní čerpadlo fungují',
        'Světla uvnitř i venku, včetně blinkrů',
        'Obytná baterie nabitá',
        'Pneumatiky vypadají v pořádku a na palubní desce nesvítí žádné kontrolky',
        'Žádný zápach vlhkosti, kouře nebo starého jídla',
        'Závady z vrácení opravené, nebo zaznamenané s rozhodnutím, co s nimi',
      ]},

      {type: 'h2', text: 'Vězte, které dodávky jsou připravené'},
      {type: 'p', text: 'V rušný den často není nejtěžší úklid, ale přehled o stavu každé dodávky: které jsou zpět, které se uklízejí, které mají otevřenou závadu a které jsou připravené vyjet. Bílá tabule na zdi nebo skupinový chat stačí pro dvě dodávky; u více se věci ztrácejí. Dejte každé dodávce jasný stav a zajistěte, aby jako připravenou šlo označit jen zkontrolovanou dodávku.'},
      {type: 'p', text: 'V CamperFlow dokončení kontrolního seznamu při vrácení aktualizuje připravenost dodávky: zařazena do fronty na úklid, nebo schválena pro další pronájem. Provozní tabule ukazuje dnešní vyzvednutí a vrácení vedle připravenosti každé dodávky a dodávky s otevřenými problémy nebo neúplnými přípravnými kontrolami jsou označené dřív, než se dostanou k hostovi.'},
    ],
    ctaTitle: 'Každou přípravu vidíte na jedné tabuli',
    ctaBody: 'CamperFlow ukazuje dnešní vyzvednutí, vrácení a připravenost každé dodávky na každém telefonu. Vyzkoušejte vše {days} dní zdarma, bez platební karty.',
  },

  seasonStart: {
    title: 'Příprava flotily půjčovny na sezónu: kontrolní seznam pro obytné dodávky a obytné vozy',
    metaTitle: 'Kontrolní seznam na začátek sezóny pro půjčovny',
    description: 'Kontrolní seznam na začátek sezóny pro půjčovny obytných dodávek a vozů: kontroly a doklady, technika a obytná část a uložení vozidel na zimu.',
    intro: 'Týdny před první rezervací roku rozhodují o tom, jak klidná bude sezóna. Dodávka, které propadl termín kontroly, nebo taková, ve které přes zimu nikdo nezaznamenal únik vody, dokáže sama zmařit rezervaci. Naplánujte začátek sezóny jako projekt, vozidlo po vozidle, a začněte dost brzy na to, aby čekání na termín v servisu nezasáhlo do vašeho prvního vyzvednutí.',
    blocks: [
      {type: 'h2', text: 'Nejdřív termíny a doklady'},
      {type: 'p', text: 'Začněte vším, co má nějaké datum, protože právě tyto věci je potřeba objednat dopředu. Které kontroly se vás týkají, závisí na vaší zemi a vašich vozidlech, proto si ověřte pravidla tam, kde podnikáte. Typické položky:'},
      {type: 'checklist', items: [
        'Technická kontrola (STK), pokud připadá na sezónu',
        'Revize plynu a servis obytné části',
        'Servis vozidla podle plánu výrobce',
        'Obnovení pojištění, registrace a silniční daně',
        'Asistenční služba pro každou dodávku',
        'Mýto a nízkoemisní zóny: známky nebo registrace tam, kam budou vaši hosté cestovat',
      ]},
      {type: 'tip', text: 'Všechny termíny všech dodávek dejte do jednoho seznamu seřazeného podle data. Cokoli, co vyprší během sezóny, objednejte hned, ne až v červenci.'},

      {type: 'h2', text: 'Kontrola techniky'},
      {type: 'checklist', items: [
        'Pneumatiky: dezén, poškození a stáří, včetně rezervy. Pneumatiky, které celou zimu stály, mohou mít zploštělá místa nebo praskliny',
        'Tlak v pneumatikách nastavený podle hmotnosti naložené dodávky',
        'Brzdy a ruční brzda ve svahu',
        'Startovací a obytná baterie otestované',
        'Olej, chladicí kapalina, brzdová kapalina a kapalina do ostřikovačů',
        'Stěrače a všechna světla, uvnitř i venku',
        'Topení a klimatizace v kabině',
      ]},

      {type: 'h2', text: 'Obytná část po zimě'},
      {type: 'checklist', items: [
        'Vodní systém propláchnutý a vyčištěný, filtry vyměněné a pod tlakem nikde nic neteče',
        'Vlhkost: stěny, rohy a podlaha zkontrolované na měkká místa nebo zatuchlý zápach',
        'Těsnění kolem oken, střešních oken a střechy zkontrolované',
        'Plynové spotřebiče: varná deska, topení, lednice a bojler fungují, při jakékoli pochybnosti je zkontroluje kvalifikovaný technik',
        'Hlásiče kouře a oxidu uhelnatého otestované, s novými bateriemi',
        'Hasicí přístroj a protipožární deka v platnosti',
        'Markýza úplně vysunutá, zkontrolovaná a vyčištěná',
        'Lednice běží na každý zdroj energie, který podporuje',
      ]},

      {type: 'h2', text: 'Vybavení a výbava pro hosty'},
      {type: 'checklist', items: [
        'Kuchyňské vybavení přepočítané podle seznamu vybavení, opotřebované kusy vyměněné',
        'Ložní prádlo a ručníky zkontrolované na skvrny a opotřebení',
        'Lékárnička, výstražný trojúhelník a reflexní vesty kompletní a v platnosti',
        'Kempingové židle, stůl a vyrovnávací klíny zkontrolované',
        'Kabel k přípojce, adaptéry a hadice na vodu na místě a nepoškozené',
      ]},

      {type: 'h2', text: 'Informace pro hosty'},
      {type: 'p', text: 'Přes zimu se věci mění: nové topení, jiný dodavatel plynu, nová adresa pro vyzvednutí. Než přijede první host, projděte všechno, co hosté čtou.'},
      {type: 'list', items: [
        'Návod k vozidlu pro každou dodávku: odpovídá dodávce, jak je teď',
        'Ceny, sezóny a minimální počet nocí pro nový rok',
        'Fotky na vašem webu a v inzerátech: pořád ukazují dodávky tak, jak jsou',
        'Pokyny k vyzvednutí, otevírací doba a nouzové kontakty',
      ]},

      {type: 'h2', text: 'Váš tým a vaše kontrolní seznamy'},
      {type: 'p', text: 'Na začátku sezóny nastupují noví pracovníci a ti, kteří se vracejí, měli měsíce volna. Projděte se všemi kontrolní seznamy pro předání a vrácení, doplňte do nich vše, co jste se loni naučili, a s každým novým členem týmu udělejte jedno cvičné předání dřív, než bude stát před hostem sám.'},

      {type: 'h2', text: 'Na konci sezóny: uložení dodávek na zimu'},
      {type: 'p', text: 'Dobrý začátek sezóny začíná tím, jak byly dodávky uloženy. Řiďte se pokyny každého výrobce a obecně platí:'},
      {type: 'checklist', items: [
        'Vodní systém úplně vypuštěný, včetně bojleru, pokud bude dodávka stát v mrazu',
        'Dodávka důkladně uklizená, nikde žádné zbytky jídla',
        'Dvířka lednice a mrazáku nechaná otevřená, aby nezplesnivěly',
        'Baterie udržované nabité nebo odpojené, jak doporučuje výrobce',
        'Větrání ponechané otevřené tam, kde je to bezpečné, proti vlhkosti',
        'Každá závada a každé přání ze sezóny sepsané, aby se daly vyřešit před jarem',
      ]},

      {type: 'h2', text: 'Termíny na jednom místě'},
      {type: 'p', text: 'Termíny kontrol a servisu běží podle vlastních hodin, nezávisle na vašich rezervacích, a propadlý termín často vyjde najevo, až když má dodávka vyjet. Veďte je u každé dodávky na jednom místě, s upozorněním dlouho předtím, než kterýkoli z nich vyprší.'},
      {type: 'p', text: 'CamperFlow eviduje u každé dodávky termíny servisu, certifikáty s omezenou platností a další položky shody a push notifikacemi upozorní váš tým dřív, než cokoli vyprší. Dodávky s prošlými položkami shody jsou označené na provozní tabuli, aby nic nevyjelo ve stavu, ve kterém by nemělo.'},
    ],
    ctaTitle: 'Už nikdy nepropásněte termín kontroly',
    ctaBody: 'CamperFlow hlídá termíny shody u každé dodávky a upozorní váš tým dřív, než vyprší. Vyzkoušejte vše {days} dní zdarma, bez platební karty.',
  },

  directBookings: {
    title: 'Jak získat víc rezervací obytných dodávek přímo na vlastním webu',
    metaTitle: 'Přímé rezervace pro půjčovny obytných dodávek',
    description: 'Jak mohou půjčovny obytných dodávek a vozů získat víc rezervací na vlastním webu: co hosté potřebují, cenová pravidla a odkud rezervace přicházejí.',
    intro: 'Rezervační platformy přinášejí dosah a pro mnoho půjčoven jsou místem, odkud přicházejí první rezervace. Každá rezervace přes platformu ale nese provizi a vztah s hostem zčásti patří někomu jinému. Přímé rezervace na vlastním webu platformy nenahradí ze dne na den, ale každá, kterou získáte, je rezervace, která vám zůstane celá.',
    blocks: [
      {type: 'h2', text: 'Proč se přímé rezervace vyplatí'},
      {type: 'list', items: [
        'Žádná provize z rezervace',
        'Vaše vlastní podmínky, pravidla pro zálohy a storno podmínky, ne podmínky platformy',
        'Přímý vztah s hostem, který si u vás spíš zarezervuje znovu',
        'Vaše vlastní ceny, do kterých nemusíte započítávat provizi',
      ]},
      {type: 'p', text: 'Nemusí to být všechno, nebo nic. Mnoho půjčoven si platformy ponechává kvůli dosahu a pracuje na tom, aby vracející se hosty a rezervace z doporučení převedly na vlastní web.'},
      {type: 'link', href: '/pricing#calculator', text: 'Spočítejte si, kolik vás provize stojí za rok'},

      {type: 'h2', text: 'Co hosté potřebují, než si zarezervují přímo'},
      {type: 'p', text: 'Hosté jsou zvyklí na pohodlí rezervačních platforem. Váš web je nemusí kopírovat, ale musí odpovědět na stejné otázky, aniž by kdokoli musel nejdřív posílat e-mail.'},
      {type: 'checklist', items: [
        'Které termíny jsou volné, vidět bez ptaní',
        'Celková cena za jejich termíny včetně doplňků, než se zavážou',
        'Vaše podmínky srozumitelně: záloha, kilometry, storno, co je v ceně',
        'Skutečné fotky každé dodávky zevnitř i zvenku',
        'Kdo jste: adresa, telefonní číslo a jméno',
        'Rychlá odpověď: potvrzení, nebo aspoň reakce, ještě týž den',
      ]},
      {type: 'tip', text: '„Pošlete nám poptávku a my se vám ozveme s cenou“: tak přicházíte o hosty ve prospěch každého, kdo cenu ukáže hned. Pokud můžete změnit jen jednu věc, ukažte cenu.'},

      {type: 'h2', text: 'Žádost, nebo okamžitá rezervace'},
      {type: 'p', text: 'Žádost o rezervaci vám umožní zkontrolovat každou rezervaci, než ji přijmete: termíny, hosta, případná zvláštní přání. Okamžitá rezervace je pro hosta rychlejší a dobře funguje u dodávek a termínů, kde byste přijali kohokoli, kdo splňuje vaše podmínky. Mnoho půjčoven začíná se žádostmi a okamžitou rezervaci u některých dodávek zapne, jakmile svým cenovým pravidlům důvěřuje.'},

      {type: 'h2', text: 'Nastavte cenová pravidla jednou'},
      {type: 'p', text: 'Cena na vašem webu musí sedět pokaždé, aniž byste každou žádost kontrolovali ručně. Sepište pravidla, která už teď používáte v hlavě:'},
      {type: 'list', items: [
        'Sezóny a jejich ceny, za noc nebo za den',
        'Minimální počet nocí, který se může lišit podle sezóny',
        'Doplňky a jejich ceny: ložní prádlo, nosič kol, kempingová výbava',
        'Záloha a platba: platba v plné výši, nebo záloha, a kdy je splatný doplatek',
        'Případné slevy, například pro vracející se hosty',
      ]},

      {type: 'h2', text: 'Přiveďte hosty na svůj web'},
      {type: 'list', items: [
        'Váš Firemní profil na Googlu s fotkami a odkazem na rezervační stránku',
        'Odkaz na váš web v každé zprávě hostům, potvrzení a e-mailu',
        'Vracející se hosté: důvod rezervovat si příště přímo, například sleva pro vracející se hosty',
        'Skutečné recenze: požádejte o ně hosty po vydařené cestě',
        'Vaše profily na sociálních sítích s odkazem přímo na rezervační stránku',
      ]},

      {type: 'h2', text: 'Vězte, odkud vaše rezervace přicházejí'},
      {type: 'p', text: 'Jakmile začnou přicházet přímé rezervace, zjistěte, které kanály je přinášejí: vyhledávání, sociální sítě, reklama, nebo vracející se hosté. Pak můžete investovat čas a peníze tam, kde to funguje. Analytika na vašem webu, do které posílá své události i váš rezervační nástroj, ukáže, které návštěvy se mění v žádosti a rezervace.'},

      {type: 'h2', text: 'Rezervační widget na vlastním webu'},
      {type: 'p', text: 'Doplněk Online rezervace od CamperFlow umístí na váš vlastní web widget pro žádosti o rezervaci s cenami podle vašich vlastních pravidel: sezóny, minimální počet nocí, doplňky, slevy pro vracející se hosty a záloha nebo platba v plné výši. Hosté hned vidí cenu a před odesláním žádosti přijmou vaše podmínky; vy ji potvrdíte nebo zamítnete ve schránce žádostí. S vlastním účtem Stripe můžete zapnout okamžitou rezervaci se zálohou kartou. Události z widgetu jdou do Google Analytics a Google Ads a přímé rezervace jsou na stejné časové ose jako všechny ostatní.'},
      {type: 'link', href: '/online-booking', text: 'Podívejte se, jak funguje doplněk Online rezervace'},
    ],
    ctaTitle: 'Přijímejte žádosti o rezervaci na vlastním webu',
    ctaBody: 'Vyzkoušejte CamperFlow s doplňkem Online rezervace {days} dní zdarma, bez platební karty.',
  },
  doubleBookings: {
    title: 'Jak předejít dvojitým rezervacím, když pronajímáte obytné dodávky na více platformách',
    metaTitle: 'Jak předejít dvojitým rezervacím obytných dodávek',
    description: 'Jak půjčovny obytných dodávek předcházejí dvojitým rezervacím z platforem, webu i telefonu: jeden kalendář na dodávku, synchronizace, časové rezervy a kontroly.',
    intro: 'Dvojitá rezervace znamená jeden z nejhorších telefonátů, jaké musí půjčovna udělat: dva hosté, jedna dodávka a něčí dovolená, která se právě rozpadá. Málokdy k ní dojde proto, že by byl někdo nepozorný. Dochází k ní proto, že rezervace přicházejí z více míst a žádný kalendář neukazuje všechny. Řešením není víc úsilí, ale jedno místo, které vždy platí.',
    blocks: [
      {type: 'h2', text: 'Proč dvojité rezervace vznikají'},
      {type: 'list', items: [
        'Rezervace přicházejí z několika platforem, z vlastního webu, po telefonu i e-mailem',
        'Každá platforma ví jen o svých vlastních rezervacích',
        'Kalendáře se aktualizují ručně a někdo zapomene nebo je zrovna na dovolené',
        'Synchronizace kalendářů mezi systémy není okamžitá, takže si v mezičase mohou stejné termíny zarezervovat dva hosté',
        'Rezervace se změní nebo prodlouží na jednom místě, ale na ostatních ne',
      ]},

      {type: 'h2', text: 'Jeden kalendář, který vždy platí'},
      {type: 'p', text: 'Pro každou dodávku zvolte jeden hlavní kalendář: ten, kterému váš tým věří a kam se dostane každá rezervace bez ohledu na to, odkud přišla. Všechno ostatní, včetně kalendářů na platformách, se řídí jím. Pokud musí personál před potvrzením telefonické rezervace kontrolovat tři místa, dřív nebo později někdo zkontroluje jen jedno.'},
      {type: 'checklist', items: [
        'Každá dodávka má právě jeden hlavní kalendář',
        'Patří do něj každá rezervace, ať přišla z platformy, z webu, nebo po telefonu',
        'Změny, prodloužení a storna se nejdřív provádějí v hlavním kalendáři',
        'Personál před potvrzením kontroluje hlavní kalendář, a jedině hlavní kalendář',
      ]},

      {type: 'h2', text: 'Propojte platformy synchronizací kalendářů'},
      {type: 'p', text: 'Mnoho rezervačních platforem umí sdílet kalendář dodávky jako odkaz iCal a stejným způsobem načítat jiné kalendáře. Každou platformu propojte oběma směry: její rezervace se přenášejí do vašeho hlavního kalendáře a váš hlavní kalendář se přenáší na platformu, takže termíny zarezervované jinde se tam zobrazí jako obsazené.'},
      {type: 'p', text: 'Synchronizace přes iCal není okamžitá. Každý systém si kalendář toho druhého stahuje jednou za čas a jak často, záleží na platformě. U většiny rezervací to nevadí, ale zůstává okno, ve kterém se stejné termíny dají zarezervovat dvakrát.'},
      {type: 'tip', text: 'Po propojení kalendáře vytvořte na jedné straně zkušební rezervaci nebo blokaci a zkontrolujte, že se objeví na druhé. Odkaz vložený k nesprávné dodávce se snadno přehlédne, dokud nezpůsobí dvojitou rezervaci.'},

      {type: 'h2', text: 'Zavřete mezery'},
      {type: 'list', items: [
        'U termínů na poslední chvíli zablokujte dodávku ručně všude hned, jak rezervace přijde, a nečekejte na synchronizaci',
        'Na kanálech s pomalou synchronizací zvažte místo okamžité rezervace žádost o rezervaci, abyste mohli termín před potvrzením ověřit',
        'Údržbu, opravy a vlastní použití blokujte v hlavním kalendáři, aby se dostaly i na všechny platformy',
        'Mezi vrácením a dalším vyzvednutím nechte dost času na úklid a kontroly',
        'Jednou týdně porovnejte kalendář každé platformy s hlavním kalendářem na nadcházející týdny',
      ]},

      {type: 'h2', text: 'Když k dvojité rezervaci přesto dojde'},
      {type: 'p', text: 'Zavolejte hostovi, který rezervoval jako druhý, hned jak to zjistíte, ne až těsně před vyzvednutím. Nabídněte, co můžete: jinou dodávku, jiné termíny nebo vrácení celé částky, a řekněte na rovinu, co se stalo. Pak zjistěte, který odkaz nebo krok selhal, a opravte ho, aby se to už neopakovalo.'},

      {type: 'h2', text: 'Všechny rezervace na jedné časové ose'},
      {type: 'p', text: 'V CamperFlow je každá rezervace dodávky na jedné časové ose, ať jste ji zadali ručně, importovali ze souboru nebo jiného systému, nebo synchronizovali přes iCal. Kalendář každé dodávky lze exportovat přes iCal, takže platformy vidí, kdy je obsazená, a widget dostupnosti ukazuje hostům na vašem vlastním webu, které termíny jsou volné.'},
      {type: 'link', href: '/features', text: 'Prohlédněte si všechny funkce CamperFlow'},
    ],
    ctaTitle: 'Všechny rezervace všech dodávek na jednom místě',
    ctaBody: 'Vyzkoušejte CamperFlow {days} dní zdarma, bez platební karty.',
  },
  pricing: {
    title: 'Jak nastavit ceny pronájmu obytné dodávky: sezóny, minimální délka pronájmu a doplňky',
    metaTitle: 'Jak nastavit ceny pronájmu obytné dodávky',
    description: 'Praktický postup, jak nastavit ceny pronájmu obytných dodávek a vozů: znát své náklady, určit sezóny a minimální délku pronájmu, ocenit doplňky a vše sepsat.',
    intro: 'Mnoho půjčoven nastaví první ceny podle toho, kolik si účtují ostatní, a pak je upravuje podle pocitu. Jako začátek je to rozumné, ale v rušných týdnech tak přicházíte o peníze a v klidných vám dodávky stojí. Jasná cenová struktura, jednou sepsaná, se snáz spravuje, hosté jí snáz rozumějí a snáz se mění, když zjistíte víc.',
    blocks: [
      {type: 'h2', text: 'Začněte u svých nákladů'},
      {type: 'p', text: 'Než se podíváte na ceny kohokoli jiného, spočítejte si, kolik vás dodávka stojí za rok a kolik nocí ji můžete reálně pronajmout. Vaše cena za noc to musí pokrýt i s marží, a to v nocích, které opravdu očekáváte prodat, ne ve všech nocích v kalendáři.'},
      {type: 'checklist', items: [
        'Financování nebo odpisy dodávky',
        'Pojištění, silniční daň, technické kontroly a registrace',
        'Servis, pneumatiky, opravy a díly, které se opotřebují',
        'Úklid, praní a spotřební materiál při každém pronájmu',
        'Poplatky za platby a provize platforem, pokud se vás týkají',
        'Váš čas a čas vašeho personálu na předání a administrativu',
        'Parkování nebo uskladnění, včetně mimo sezónu',
      ]},

      {type: 'h2', text: 'Za noc, nebo za den'},
      {type: 'p', text: 'Vyberte si jedno a používejte to všude: na webu, v podmínkách i v každé cenové nabídce. Cenu za noc zná většina hostů z hotelů a rezervačních platforem. Cena za den vám může vyhovovat víc, pokud se časy vyzvednutí a vrácení hodně liší. Nejdůležitější je, aby si hosté dokázali spočítat celkovou cenu za své termíny, aniž by se museli ptát.'},

      {type: 'h2', text: 'Nastavte sezóny'},
      {type: 'p', text: 'Poptávka po obytných dodávkách je během roku velmi nerovnoměrná, takže jedna cena po celý rok buď v klidných měsících hosty odradí, nebo vaše nejlepší týdny prodá příliš levně. Na začátek obvykle stačí tři nebo čtyři sezóny.'},
      {type: 'list', items: [
        'Hlavní sezóna: školní prázdniny a týdny, které máte vždy vyprodané',
        'Vedlejší sezóna: týdny kolem hlavní sezóny, kdy je poptávka dobrá, ale ne zaručená',
        'Mimosezóna: klidné měsíce, pokud v nich vůbec pronajímáte',
        'Zvláštní termíny, například státní svátky nebo místní akce, mohou tvořit vlastní sezónu',
      ]},
      {type: 'tip', text: 'Podívejte se na loňské rezervace: které týdny se prodaly první a které zůstaly prázdné? Vaše sezóny by se měly řídit vašimi vlastními rezervacemi, ne jen kalendářem.'},

      {type: 'h2', text: 'Minimální délka pronájmu'},
      {type: 'p', text: 'Každý pronájem vás stojí předání, vrácení a úklid, ať je jakkoli krátký. Minimální délka pronájmu zajistí, že se každý vyplatí. Mnoho půjčoven používá delší minimum v hlavní sezóně, kdy se dá každý týden prodat celý, a kratší v klidných měsících, kdy je víkendový pronájem lepší než stojící dodávka. Dbejte na to, aby minimální délka pronájmu ladila s vašimi dny vyzvednutí a vrácení, jinak vám zůstanou mezery, které si nikdo nemůže zarezervovat.'},

      {type: 'h2', text: 'Doplňky a balíčky'},
      {type: 'p', text: 'Díky doplňkům hosté platí za to, co opravdu využijí, a vaše základní cena zůstává konkurenceschopná. Každý doplněk oceňte podle toho, kolik vás stojí jeho poskytnutí, vyčištění a náhrada, a rozhodněte, zda se účtuje za pronájem, nebo za noc.'},
      {type: 'list', items: [
        'Ložní prádlo a ručníky',
        'Kempingový nábytek a kuchyňské vybavení',
        'Nosič kol nebo kola',
        'Domácí zvíře s sebou',
        'Závěrečný úklid',
        'Další řidič',
      ]},
      {type: 'p', text: 'Pokud si většina hostů objednává stejných pár doplňků, spojte je do balíčku za jednu cenu. Hosté si snáz vyberou a vy ho rychleji připravíte.'},

      {type: 'h2', text: 'Slevy a platební podmínky'},
      {type: 'list', items: [
        'Vracející se hosté: malá sleva je důvodem rezervovat si příště přímo u vás',
        'Delší pronájmy: nižší cena za noc u delších pronájmů může zaplnit klidné týdny',
        'Platba: platba v plné výši při rezervaci, nebo záloha a doplatek před vyzvednutím',
        'Storno: co hosté dostanou zpět a do kdy',
      ]},

      {type: 'h2', text: 'Sepište pravidla jednou'},
      {type: 'p', text: 'Sezóny, minimální délku pronájmu, doplňky, slevy a platební podmínky mějte na jednom místě a zajistěte, aby váš web, platformy i tým používali stejnou verzi. Pak je každá cenová nabídka stejná, ať ji píše kdokoli, a změna ceny znamená změnit ji jednou.'},

      {type: 'h2', text: 'Vaše cenová pravidla v rezervačním widgetu'},
      {type: 'p', text: 'S doplňkem Online rezervace od CamperFlow nastavíte ceny za noc nebo za den, sezóny v sezónním kalendáři, minimální počet nocí, doplňky, balíčky a slevy pro vracející se hosty a můžete požadovat platbu v plné výši, nebo zálohu. Widget na vašem vlastním webu hostům hned ukáže celkovou cenu za jejich termíny, spočítanou podle vašich pravidel.'},
      {type: 'link', href: '/online-booking', text: 'Podívejte se, jak funguje doplněk Online rezervace'},
    ],
    ctaTitle: 'Ukažte hostům pokaždé správnou cenu',
    ctaBody: 'Vyzkoušejte CamperFlow s doplňkem Online rezervace {days} dní zdarma, bez platební karty.',
  },
  depositMileage: {
    title: 'Kauce a pravidla pro kilometry při pronájmu obytných dodávek',
    metaTitle: 'Kauce a kilometry při pronájmu obytné dodávky',
    description: 'Jak půjčovny obytných dodávek a vozů nastavují kauci a limit kilometrů, jak je vysvětlují hostům a jak je při vrácení férově vyúčtují.',
    intro: 'Kauce a pravidla pro kilometry jsou to, na čem se hosté a půjčovny nejčastěji neshodnou, obvykle při vrácení, kdy jsou všichni unavení a další host už čeká. Většině těchto sporů se dá předejít pravidly, která jsou jasná už před rezervací, zaznamenaná při vyzvednutí a pokaždé uplatněná stejně.',
    blocks: [
      {type: 'h2', text: 'K čemu kauce slouží'},
      {type: 'p', text: 'Kauce kryje to, co nekryje cena pronájmu: poškození do výše spoluúčasti pojištění, chybějící vybavení, dodávku vrácenou špinavou nebo s prázdnou nádrží, kilometry navíc a pokuty, které přijdou později. Rozhodněte, co kryje, sepište to a dbejte na to, aby výše kauce odpovídala těmto rizikům i spoluúčasti vašeho pojištění.'},
      {type: 'checklist', items: [
        'Výše kauce a zda se liší podle dodávky, sezóny nebo hosta',
        'Co kryje, položku po položce',
        'Jak se skládá: blokace na kartě, platba kartou, bankovní převod nebo hotovost',
        'Kdy se vybírá: při rezervaci, před vyzvednutím, nebo při vyzvednutí',
        'Kdy a jak se vrací a jak dlouho to trvá',
        'Co se stane s pokutami nebo poškozením zjištěným až po vrácení',
      ]},
      {type: 'tip', text: 'Některé půjčovny požadují vyšší kauci od hostů ze vzdálenějších míst, protože vymáhat náklady po cestě je těžší. Pokud to děláte, řekněte to jasně před rezervací, ne až při vyzvednutí.'},

      {type: 'h2', text: 'Kilometry: neomezené, nebo limit'},
      {type: 'p', text: 'Neomezené kilometry se snadno vysvětlují a hosty lákají, ale dlouhé cesty znamenají větší opotřebení, víc servisu a dodávku, která rychleji ztrácí hodnotu. Limit kilometrů s cenou za každý kilometr navíc to udrží pod kontrolou. Mnoho půjčoven používá limit na den nebo na pronájem a některé ho v klidných měsících nebo u delších pronájmů navyšují.'},
      {type: 'list', items: [
        'Limit: na den, nebo na pronájem, a zda se mění podle sezóny',
        'Cena za každý kilometr nad limit',
        'Zda se nevyužité kilometry převádějí mezi dny',
        'Případný volitelný balíček pro hosty, kteří plánují dlouhou cestu',
      ]},

      {type: 'h2', text: 'Řekněte to hostům před rezervací'},
      {type: 'p', text: 'Kauce nebo pravidlo pro kilometry, o kterém se host poprvé dozví až při vyzvednutí, působí jako skrytý poplatek, i když je férové. Uveďte obojí na webu vedle ceny, zahrňte to do potvrzení rezervace i do podmínek a zopakujte to ve zprávě před vyzvednutím. Nechte si podmínky zkontrolovat právníkem, který zná právo v oblasti pronájmu ve vaší zemi.'},

      {type: 'h2', text: 'Při vyzvednutí zaznamenejte všechno'},
      {type: 'p', text: 'Kauci můžete férově vyúčtovat, jen když přesně víte, v jakém stavu dodávka odjížděla. Při každém vyzvednutí zaznamenejte stejné věci, s fotkami, a dejte hostovi možnost vidět, co zaznamenáváte.'},
      {type: 'checklist', items: [
        'Stav kilometrů, vyfocený',
        'Stav paliva nebo nabití, vyfocený',
        'Stávající poškození, vyfocené zblízka',
        'Vybavení, které k dodávce patří',
        'Podpis hosta na předávacím protokolu i s hodnotami',
      ]},

      {type: 'h2', text: 'Vyúčtujte to pokaždé stejně'},
      {type: 'p', text: 'Při vrácení znovu zaznamenejte stejné hodnoty a pořiďte stejné fotky. Porovnejte je se stavem při vyzvednutí, každou srážku vysvětlete položku po položce s fotkami a zbytek kauce vraťte bez zbytečného odkladu. Když vyúčtováváte všem stejně, ubere to celé věci na emocích: ukazujete, co říkají záznamy, nikoho z ničeho neobviňujete.'},
      {type: 'list', items: [
        'Ujeté kilometry, podle dvou fotek tachometru',
        'Palivo nebo nabití: dotankování za vámi uvedenou cenu, nebo nic',
        'Nové poškození: porovnané s fotkami z vyzvednutí',
        'Chybějící vybavení: podle seznamu vybavení',
        'Úklid: jen pokud vaše podmínky říkají, kdy se účtuje',
      ]},

      {type: 'h2', text: 'Pravidla pro kilometry a kauci v CamperFlow'},
      {type: 'p', text: 'S doplňkem Online rezervace od CamperFlow nastavíte limit kilometrů pro každou dodávku a sezónu, nebo neomezené km, a kauci, která může záviset na zemi hosta, takže hosté vidí vaše pravidla ještě před rezervací. Kontrolní seznamy při vyzvednutí a vrácení s fotkami jsou součástí každého plánu. S doplňkem Digitální smlouvy hosté podepíší vaši vlastní smlouvu a podmínky při předání, nebo na dálku.'},
      {type: 'link', href: '/online-booking', text: 'Podívejte se, jak funguje doplněk Online rezervace'},
    ],
    ctaTitle: 'Jasná pravidla před rezervací, záznamy při každém předání',
    ctaBody: 'Vyzkoušejte CamperFlow {days} dní zdarma, bez platební karty.',
  },
};
