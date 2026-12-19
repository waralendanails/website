/**
 * Przepisy na /przepisy, w kolejności wyświetlania w obrębie przyprawy.
 *
 * id      — kotwica (stała, można ją wysłać linkiem)
 * spice   — przyprawa, pod którą przepis się pojawia (id ze spices.js)
 * also    — inne przyprawy z przyprawnika użyte w przepisie
 * kind    — klucz z KINDS, do spisu według dania
 * printed — true: ilości i sposób przygotowania dokładnie z książeczki
 * tip     — wskazówka dodana na stronie (np. temperatura)
 * variant — { title, text }
 */
export const KINDS = {
  ryby: 'Ryby i owoce morza', drob: 'Drób', wolowina: 'Wołowina',
  warzywa: 'Warzywa, zupy i dodatki', sniadania: 'Śniadania i pieczywo', slodkie: 'Na słodko',
};

export const RECIPES = [
  /* ── Łoboda australijska ─────────────────────────────── */
  { id: 'pieczone-ziemniaki', spice: 'loboda-australijska', kind: 'warzywa', printed: true,
    title: 'Australijskie pieczone ziemniaki', serves: '2–3 porcje', time: 'ok. 45 minut',
    ingredients: ['500 g ziemniaków', '2 łyżki oliwy', '1 łyżeczka łobody australijskiej (saltbush)', '2 ząbki czosnku', '½ łyżeczki wędzonej papryki', 'świeżo mielony pieprz'],
    steps: ['Pokrój ziemniaki, wymieszaj z oliwą, czosnkiem i przyprawami.', 'Piecz w temperaturze 200°C przez 35–45 minut, aż będą złociste i chrupiące.'] },
  { id: 'focaccia-z-loboda', spice: 'loboda-australijska', kind: 'sniadania',
    title: 'Focaccia z łobodą i rozmarynem', serves: '1 blacha, ok. 8 porcji', time: 'ok. 3 godzin, głównie wyrastanie',
    lead: 'Wysoka, dziurawa w środku i chrupiąca od spodu. Łoboda trafia i do ciasta, i na wierzch.',
    ingredients: ['500 g mąki pszennej chlebowej', '400 ml letniej wody', '7 g suchych drożdży', '1 łyżeczka soli', '3 łyżeczki łobody australijskiej (saltbush)', '5 łyżek oliwy', '2 gałązki rozmarynu'],
    steps: ['Wymieszaj mąkę, drożdże, sól i 2 łyżeczki łobody. Wlej wodę i 1 łyżkę oliwy, połącz łyżką. Ciasto ma być bardzo luźne i lepkie.', 'Przykryj na 20 minut. Mokrą dłonią złóż ciasto od brzegów do środka, odczekaj kolejne 20 minut i powtórz.', 'Zostaw do wyrośnięcia na 60–75 minut, aż podwoi objętość.', 'Do blachy ok. 25 × 35 cm wlej 2 łyżki oliwy, przełóż ciasto i delikatnie je rozciągnij. Odstaw na 30–40 minut.', 'Polej resztą oliwy, zrób palcami głębokie dołki, posyp rozmarynem i ostatnią łyżeczką łobody.', 'Piecz w 220°C przez 22–25 minut. Studź na kratce, żeby spód pozostał chrupiący.'],
    variant: { title: 'Na bogato', text: 'Wciśnij w dołki połówki pomidorków i cienkie piórka cebuli. Gotową focaccię wykończ kilkoma płatkami wędzonej soli.' } },
  { id: 'warzywa-z-czosnkiem', spice: 'loboda-australijska', also: ['mirt-cytrynowy'], kind: 'warzywa',
    title: 'Pieczone warzywa z całą główką czosnku i masłem ziołowym', serves: '4 porcje', time: 'ok. 55 minut',
    lead: 'Czosnek piecze się razem z warzywami, a potem rozpływa w maśle z łobodą.',
    ingredients: ['500 g marchewki', '300 g pietruszki lub pasternaku', '2 czerwone cebule', '1 główka czosnku', '2 łyżki oliwy', '40 g miękkiego masła', '1½ łyżeczki łobody australijskiej (saltbush)', 'szczypta mirtu cytrynowego (lemon myrtle)', 'garść natki pietruszki'],
    steps: ['Marchewkę i pietruszkę pokrój w grube słupki, cebule w ćwiartki. Wymieszaj z oliwą i połową łobody.', 'Odetnij czubek główki czosnku, zawiń ją w papier do pieczenia lub folię i połóż na blasze obok warzyw.', 'Piecz w 200°C przez 35–40 minut. W połowie przemieszaj warzywa.', 'Wyciśnij miękki czosnek z łupin i rozetrzyj z masłem, resztą łobody i mirtem.', 'Wrzuć gorące warzywa do miski z masłem, wymieszaj i posyp natką.'] },

  /* ── Pieprz tasmański ────────────────────────────────── */
  { id: 'stek-w-marynacie', spice: 'pieprz-tasmanski', kind: 'wolowina', printed: true,
    title: 'Stek w australijskiej marynacie pieprzowej', serves: '1 porcja', time: '15 minut + marynowanie',
    ingredients: ['1 stek wołowy (200–250 g)', '¼ łyżeczki rozgniecionego pieprzu tasmańskiego (native pepperberry)', '1 łyżka oliwy', '1 ząbek czosnku', '½ łyżeczki rozmarynu', '½ łyżeczki octu balsamicznego', 'szczypta soli'],
    steps: ['Rozgnieć pieprz w moździerzu, wymieszaj z oliwą, czosnkiem, rozmarynem i octem.', 'Natrzyj stek i odstaw do lodówki na 30–60 minut.', 'Usuń nadmiar marynaty, dopraw solą i usmaż lub ugrilluj.'],
    tip: 'Marynata pasuje również do indyka. Wtedy smaż go do 74°C w środku.' },
  { id: 'indyk-dwa-poziomy-ostrosci', spice: 'pieprz-tasmanski', kind: 'drob',
    title: 'Pieczony indyk z rozmarynem: dwa poziomy ostrości', serves: '4 porcje', time: 'ok. 1 godziny 10 minut',
    lead: 'Jedna blacha i dwa kawałki: większy ziołowy, mniejszy w jagodowo-pieprzowej skorupce.',
    ingredients: ['800 g filetu z indyka', '2 łyżki oliwy', '1 łyżka musztardy Dijon', '2 ząbki czosnku', '1 łyżka posiekanego rozmarynu', '1 łyżeczka soli', '¼ łyżeczki pieprzu tasmańskiego (native pepperberry)', '1 łyżeczka miodu'],
    steps: ['Podziel mięso na dwa kawałki: ok. 550 g i ok. 250 g. Wyjmij je z lodówki, gdy nagrzewasz piekarnik do 180°C.', 'Wymieszaj oliwę, musztardę, czosnek, rozmaryn i sól. Natrzyj większy kawałek mniej więcej dwiema trzecimi pasty.', 'Do reszty dodaj miód i świeżo rozgnieciony pieprz tasmański. Natrzyj mniejszy kawałek.', 'Ułóż oba na blasze z odstępem. Mniejszy będzie gotowy po ok. 25–35 minutach, większy po 45–55.', 'Każdy wyjmij, gdy w najgrubszym miejscu osiągnie 74°C. Odczekaj 10 minut przed krojeniem.'],
    variant: { title: 'Sos z blachy', text: 'Wlej na gorącą blachę chlust wody i łyżeczkę octu balsamicznego, zeskrob przypieczone resztki i polej mięso. Jeśli sos ma być łagodny, zbierz go tylko spod większego kawałka.' } },
  { id: 'trufle-z-pieprzem', spice: 'pieprz-tasmanski', kind: 'slodkie',
    title: 'Trufle czekoladowe z pieprzem tasmańskim', serves: 'ok. 20 sztuk', time: '25 minut + 3 godziny chłodzenia',
    lead: 'Najpierw gorzka czekolada, potem owoce leśne, a ciepło dopiero na końcu.',
    ingredients: ['200 g gorzkiej czekolady (ok. 70%)', '150 ml śmietanki 30%', '20 g masła', '1 łyżka miodu', '⅛ łyżeczki pieprzu tasmańskiego (native pepperberry)', 'szczypta soli', 'kakao do obtoczenia'],
    steps: ['Zmiel pieprz w moździerzu na drobny proszek. Większe kawałki byłyby tu zbyt ostre.', 'Podgrzej śmietankę z miodem, pieprzem i solą prawie do wrzenia. Zdejmij z ognia i odczekaj 5 minut.', 'Podgrzej ją ponownie i przelej przez sitko na posiekaną czekoladę. Po minucie wymieszaj od środka na gładki krem, dodaj masło.', 'Schładzaj ok. 3 godzin. Nabieraj łyżeczką, szybko formuj kulki i obtaczaj w kakao.'],
    tip: 'Przechowuj w lodówce do 5 dni. Wyjmij kwadrans przed podaniem.',
    variant: { title: 'Pół na pół', text: 'Podziel krem przed schłodzeniem i dodaj pieprz tylko do jednej części, po małej szczypcie. Ostre trufle oznacz płatkiem wędzonej soli na wierzchu.' } },

  /* ── Wędzona sól ─────────────────────────────────────── */
  { id: 'losos-z-miodem', spice: 'wedzona-sol', kind: 'ryby', printed: true,
    title: 'Pieczony łosoś z miodem i musztardą', serves: '2 porcje', time: 'ok. 25 minut',
    ingredients: ['2 filety z łososia (po 150–200 g)', '1 łyżka miodu', '1 łyżka musztardy Dijon', '1 łyżka oliwy', '1 łyżeczka soku z cytryny', '1 ząbek czosnku', '2 szczypty wędzonej soli (native red gum smoked salt)', 'koperek'],
    steps: ['Wymieszaj miód, musztardę, oliwę, cytrynę i czosnek.', 'Posmaruj łososia marynatą i piecz w 190°C przez ok. 15–20 minut, aż będzie upieczony.', 'Posyp wędzoną solą i koperkiem.'],
    tip: 'Z termometrem: 63°C w najgrubszym miejscu. Bez niego: mięso jest matowe i łatwo rozdziela się widelcem.' },
  { id: 'kukurydza-z-maslem', spice: 'wedzona-sol', also: ['pieprz-cytrynowy'], kind: 'warzywa',
    title: 'Przypalana kukurydza z masłem miodowo-limonkowym', serves: '4 porcje', time: 'ok. 20 minut',
    lead: 'Słodka, maślana i dymna, nawet jeśli grill akurat stoi pod śniegiem.',
    ingredients: ['4 kolby kukurydzy', '50 g miękkiego masła', '1 łyżeczka miodu', '1 łyżeczka soku z limonki', '4 szczypty wędzonej soli (native red gum smoked salt)', '1 łyżka posiekanego szczypiorku'],
    steps: ['Gotuj kolby we wrzątku bez soli przez 5 minut i dobrze osusz.', 'Rozetrzyj masło z miodem i sokiem z limonki.', 'Opiekaj kukurydzę na bardzo gorącej, suchej patelni lub grillu przez 6–8 minut, obracając, aż miejscami się przypali.', 'Posmaruj masłem, posyp szczypiorkiem i dopiero na talerzu dodaj wędzoną sól.'],
    variant: { title: 'Australijski duet', text: 'Posyp kukurydzę także ¼ łyżeczki pieprzu cytrynowego (native lemon pepper blend).' } },
  { id: 'brownie-z-wedzona-sola', spice: 'wedzona-sol', kind: 'slodkie',
    title: 'Brownie z płatkami wędzonej soli', serves: '16 kawałków', time: 'ok. 45 minut + studzenie',
    lead: 'Wilgotne i mocno czekoladowe. Dym pojawia się tylko tam, gdzie trafi płatek soli.',
    ingredients: ['200 g gorzkiej czekolady (60–70%)', '150 g masła', '200 g cukru', '3 jajka', '90 g mąki pszennej', '30 g kakao', '½ łyżeczki wędzonej soli (native red gum smoked salt)'],
    steps: ['Rozgrzej piekarnik do 175°C i wyłóż papierem formę 20 × 20 cm.', 'Rozpuść czekoladę z masłem na małym ogniu i przestudź kilka minut.', 'Ubij jajka z cukrem przez 2–3 minuty, aż zjaśnieją. Wmieszaj czekoladę.', 'Dodaj przesianą mąkę z kakao i połącz krótko, tylko do zniknięcia smug.', 'Przełóż do formy, posyp solą i piecz 22–26 minut. Patyczek powinien wyjść z wilgotnymi okruszkami.', 'Ostudź całkowicie przed krojeniem. Ciepłe brownie się rozpada, zimne kroi się równo.'],
    variant: { title: 'Bez dymu dla części gości', text: 'Posyp solą tylko połowę formy.' } },

  /* ── Mirt cytrynowy ──────────────────────────────────── */
  { id: 'placuszki-maslankowe', spice: 'mirt-cytrynowy', kind: 'sniadania', printed: true,
    title: 'Puszyste placuszki maślankowe z mirtem cytrynowym', serves: '3–4 porcje', time: 'ok. 25 minut',
    ingredients: ['200 g mąki pszennej', '250 ml maślanki', '1 jajko', '30 g roztopionego masła', '2 łyżki cukru', '1 łyżeczka proszku do pieczenia', '½ łyżeczki sody oczyszczonej', '½ łyżeczki mirtu cytrynowego (lemon myrtle)', '½ łyżeczki ekstraktu waniliowego', 'szczypta soli', 'tłuszcz do smażenia'],
    steps: ['Wymieszaj suche składniki. Osobno połącz maślankę, jajko, masło i wanilię.', 'Połącz krótko, odstaw na 5–10 minut.', 'Smaż niewielkie placuszki na średnim ogniu, przewracając, gdy pojawią się pęcherzyki.', 'Podawaj z jogurtem, borówkami, miodem lub twarożkiem.'] },
  { id: 'dorsz-w-papilotach', spice: 'mirt-cytrynowy', also: ['loboda-australijska'], kind: 'ryby',
    title: 'Dorsz w papilotach z masłem cytrynowo-ziołowym', serves: '4 porcje', time: 'ok. 30 minut',
    lead: 'Ryba paruje we własnym sosie, a cały zapach wydostaje się dopiero przy stole.',
    ingredients: ['4 filety z dorsza (po ok. 150 g)', '1 młoda cukinia', '60 g miękkiego masła', '¼ łyżeczki mirtu cytrynowego (lemon myrtle)', '1 łyżeczka łobody australijskiej (saltbush)', '1 mały ząbek czosnku', '2 łyżki posiekanego koperku', '1 cytryna'],
    steps: ['Rozetrzyj masło z mirtem, łobodą, czosnkiem i koperkiem.', 'Cukinię potnij obieraczką w cienkie wstążki i rozłóż na czterech arkuszach papieru do pieczenia.', 'Połóż na niej osuszoną rybę, a na wierzchu po ćwiartce masła. Zawiń szczelnie, zostawiając w środku trochę miejsca na parę.', 'Piecz w 200°C przez 12–15 minut, do 63°C w najgrubszym miejscu. Ryba powinna być matowa i łatwo się rozdzielać.', 'Rozetnij papiloty na talerzach i skrop rybę cytryną. Mirt daje aromat, a kwas dopiero ona.'],
    variant: { title: 'Na pieprznie', text: 'Zamiast mirtu i łobody użyj 1½ łyżeczki pieprzu cytrynowego (native lemon pepper blend).' } },
  { id: 'kruche-ciasteczka', spice: 'mirt-cytrynowy', kind: 'slodkie',
    title: 'Kruche ciasteczka z mirtem cytrynowym', serves: 'ok. 24 sztuk', time: '35 minut + 1 godzina chłodzenia',
    lead: 'Maślane, piaskowe i cytrynowe bez grama cytryny.',
    ingredients: ['200 g mąki pszennej', '130 g miękkiego masła', '65 g cukru pudru', '½ łyżeczki mirtu cytrynowego (lemon myrtle)', '½ łyżeczki ekstraktu waniliowego', 'szczypta soli'],
    steps: ['Utrzyj masło z cukrem, mirtem, wanilią i solą.', 'Dodaj mąkę i krótko zagnieć. Uformuj wałek o średnicy ok. 4 cm, zawiń i schładzaj przez godzinę.', 'Pokrój na plasterki grubości ok. 7 mm i ułóż na blasze z papierem.', 'Piecz w 170°C przez 12–15 minut, aż tylko brzegi lekko się zezłocą. Studź na blasze, bo ciepłe są bardzo delikatne.'],
    tip: 'W szczelnym pudełku wytrzymają około tygodnia. Surowy wałek można zamrozić.',
    variant: { title: 'Z białą czekoladą', text: 'Zanurz wystudzone ciastka do połowy w roztopionej białej czekoladzie i posyp okruszkami suszonych malin.' } },

  /* ── Zioła buszu ─────────────────────────────────────── */
  { id: 'pulpeciki-z-indyka', spice: 'ziola-buszu', kind: 'drob', printed: true,
    title: 'Soczyste pulpeciki z indyka z ziołami buszu', serves: '4 porcje', time: 'ok. 35 minut',
    ingredients: ['500 g mielonego indyka', '2 łyżeczki australijskich ziół buszu (australian bush herbs)', '1 jajko', '3 łyżki bułki tartej', '2 łyżki jogurtu naturalnego', '1 mała drobno posiekana cebula', '1 łyżka oliwy', '2 łyżki parmezanu (opcjonalnie)'],
    steps: ['Wymieszaj mięso z pozostałymi składnikami oprócz oliwy.', 'Uformuj pulpeciki, ułóż na blasze i posmaruj oliwą.', 'Piecz w 200°C przez 18–22 minuty, do uzyskania 74°C wewnątrz.', 'Podawaj z puree, ryżem lub warzywami.'] },
  { id: 'krem-z-dyni-i-batatow', spice: 'ziola-buszu', also: ['wedzona-sol'], kind: 'warzywa',
    title: 'Krem z pieczonej dyni i batatów', serves: '4–5 porcji', time: 'ok. 1 godziny',
    lead: 'Najpierw pieczenie, potem blender. Karmelowe brzegi warzyw dobrze dogadują się z pomidorem pustynnym z mieszanki.',
    ingredients: ['800 g dyni (np. hokkaido)', '400 g batatów', '1 duża cebula', '3 ząbki czosnku w łupinach', '2 łyżki oliwy', '2 łyżeczki australijskich ziół buszu (australian bush herbs)', '900 ml bulionu warzywnego', '100 ml śmietanki', '1 łyżeczka soku z cytryny', 'wędzona sól (native red gum smoked salt) do podania'],
    steps: ['Dynię, obrane bataty i cebulę pokrój na spore kawałki. Wymieszaj z oliwą i 1½ łyżeczki ziół. Dorzuć czosnek.', 'Piecz w 200°C przez 35–40 minut, aż warzywa zmiękną i zbrązowieją na brzegach.', 'Wyciśnij czosnek z łupin, przełóż wszystko do garnka, zalej bulionem i gotuj 5 minut.', 'Zmiksuj ze śmietanką, sokiem z cytryny i resztą ziół. Jeśli zupa jest za gęsta, dolej bulionu.', 'Na talerzu dodaj kilka płatków wędzonej soli.'] },
  { id: 'jajka-z-pomidorami-i-feta', spice: 'ziola-buszu', kind: 'sniadania',
    title: 'Jajka pieczone w pomidorach z fetą', serves: '2–3 porcje', time: 'ok. 30 minut',
    lead: 'Jedna patelnia na leniwe śniadanie. Chleb obowiązkowy.',
    ingredients: ['1 łyżka oliwy', '1 mała cebula', '1 ząbek czosnku', '1 puszka krojonych pomidorów (400 g)', '1½ łyżeczki australijskich ziół buszu (australian bush herbs)', '½ łyżeczki miodu', '4 jajka', '80 g fety', 'natka pietruszki'],
    steps: ['Zeszklij cebulę na oliwie. Dodaj czosnek i zioła, podgrzewaj minutę.', 'Wlej pomidory i miód, gotuj 8–10 minut, aż sos zgęstnieje.', 'Zrób łyżką cztery wgłębienia, wbij jajka i rozkrusz fetę dookoła.', 'Przykryj i trzymaj na małym ogniu 6–9 minut. Białka powinny się ściąć, żółtka według uznania.', 'Posyp natką. Spróbuj przed soleniem, bo feta i mieszanka już są słone.'] },

  /* ── Pieprz cytrynowy ────────────────────────────────── */
  { id: 'poledwiczki-w-panierce', spice: 'pieprz-cytrynowy', kind: 'drob', printed: true,
    title: 'Chrupiące polędwiczki z indyka w australijskiej panierce', serves: '3–4 porcje', time: 'ok. 30 minut',
    ingredients: ['500 g filetu lub polędwiczek z indyka', '80 g bułki tartej lub panko', '30 g tartego parmezanu', '1 jajko', '1–2 łyżeczki australijskiego pieprzu cytrynowego (native lemon pepper blend)', '3 łyżki mąki', '2 łyżki oliwy'],
    steps: ['Pokrój mięso w paski.', 'Wymieszaj bułkę tartą z parmezanem i przyprawą. Obtocz kawałki w mące, jajku i panierce.', 'Skrop oliwą i piecz w 200°C przez 18–22 minuty, obracając w połowie, do 74°C wewnątrz.'],
    tip: 'Pasuje też do dorsza lub kalafiora.' },
  { id: 'szaszlyki-z-indyka', spice: 'pieprz-cytrynowy', kind: 'drob',
    title: 'Szaszłyki z indyka w jogurtowej marynacie', serves: '4 porcje', time: '35 minut + marynowanie',
    lead: 'Jogurt pilnuje, żeby indyk nie wysechł, a miód ładnie go przypieka.',
    ingredients: ['600 g filetu z indyka', '150 g jogurtu greckiego', '2 łyżeczki australijskiego pieprzu cytrynowego (native lemon pepper blend)', '1 łyżka oliwy', '1 łyżeczka miodu', '1 ząbek czosnku', '1 czerwona papryka', '1 cukinia'],
    steps: ['Wymieszaj jogurt z przyprawą, oliwą, miodem i czosnkiem. Dodaj mięso w kostce ok. 3 cm i marynuj w lodówce od godziny do całej nocy.', 'Nabij mięso na patyczki na przemian z papryką i cukinią. Drewniane patyczki wcześniej namocz.', 'Piecz na kratce w 220°C lub grilluj przez 14–18 minut, obracając w połowie, do 74°C w środku mięsa.'],
    variant: { title: 'Do maczania', text: 'Zrób świeży dip jogurtowo-miodowy z <a href="#dwa-szybkie-dipy">eksperymentów poniżej</a>. Marynaty po surowym mięsie nie używaj jako sosu.' } },
  { id: 'makaron-z-krewetkami', spice: 'pieprz-cytrynowy', kind: 'ryby',
    title: 'Makaron z krewetkami i masłem cytrynowo-pieprzowym', serves: '2 porcje', time: 'ok. 20 minut',
    lead: 'Szybka kolacja dla dwojga miłośników owoców morza. Sos robi się, zanim ugotuje się makaron.',
    ingredients: ['200 g linguine lub spaghetti', '300 g surowych, obranych krewetek', '1 łyżka oliwy', '40 g zimnego masła', '2 ząbki czosnku', '1 łyżeczka australijskiego pieprzu cytrynowego (native lemon pepper blend)', '2 łyżeczki soku z cytryny', 'garść natki pietruszki'],
    steps: ['Ugotuj makaron al dente. Zachowaj szklankę wody z gotowania.', 'Osusz krewetki i smaż na mocno rozgrzanej oliwie 1–2 minuty z każdej strony, aż będą różowe i nieprzezroczyste. Zdejmij z patelni.', 'Zmniejsz ogień, rozpuść połowę masła i krótko podsmaż czosnek z przyprawą.', 'Wlej ok. 100 ml wody z makaronu, dodaj makaron i resztę masła. Mieszaj energicznie, aż sos zacznie błyszczeć.', 'Dodaj krewetki, sok z cytryny i natkę. Podawaj od razu.'] },

  /* ── Mieszanka pieprzowa ─────────────────────────────── */
  { id: 'burgery-wolowe', spice: 'mieszanka-pieprzowa', also: ['wedzona-sol'], kind: 'wolowina', printed: true,
    title: 'Burgery wołowe z australijskim pieprzem i karmelizowaną cebulą', serves: '4 porcje', time: 'ok. 35 minut',
    ingredients: ['500 g mielonej wołowiny (15–20% tłuszczu)', '1–2 łyżeczki australijskiej mieszanki pieprzowej (australian bush pepper blend)', '4 bułki burgerowe', '4 plastry cheddara', '2 duże cebule', '1 łyżka masła', '1 łyżeczka octu balsamicznego', 'sól (opcjonalnie)', 'ulubiony sos'],
    steps: ['Cebulę pokrój w piórka i smaż na maśle 15–20 minut na małym ogniu; dodaj ocet.', 'Uformuj 4 kotlety, dopraw mieszanką i ewentualnie solą.', 'Smaż lub grilluj do 71°C wewnątrz, pod koniec dodaj cheddar.', 'Złóż burgery w podpieczonych bułkach z karmelizowaną cebulą i ulubionym sosem. Opcjonalnie posyp wędzoną solą.', 'Podawaj z ulubioną surówką.'] },
  { id: 'duszona-wolowina', spice: 'mieszanka-pieprzowa', kind: 'wolowina',
    title: 'Duszona wołowina z pieczarkami i cebulą', serves: '4–5 porcji', time: 'ok. 2 godzin 45 minut',
    lead: 'Niedzielny garnek, który przez większość czasu gotuje się sam. Na drugi dzień jeszcze lepszy.',
    ingredients: ['800 g wołowiny na gulasz (np. łopatka)', '2 łyżki mąki', '2 łyżki oleju', '3 cebule', '1 łyżka masła', '400 g pieczarek', '1 łyżka octu balsamicznego', '1 łyżka sosu sojowego', '600 ml bulionu wołowego', '2 łyżeczki australijskiej mieszanki pieprzowej (australian bush pepper blend)'],
    steps: ['Pokrój mięso w dużą kostkę, osusz i oprósz mąką. Obsmaż partiami na oleju na ciemnobrązowo i odłóż.', 'W tym samym garnku smaż cebule w piórkach na maśle przez 15–20 minut na małym ogniu, aż zbrązowieją i zmiękną.', 'Dodaj ocet i sos sojowy, zeskrob dno. Włóż mięso, wlej bulion i wsyp 1 łyżeczkę mieszanki.', 'Duś pod przykryciem na bardzo małym ogniu 1½–2 godziny, aż mięso da się rozdzielić widelcem.', 'Pieczarki podsmaż osobno na mocnym ogniu i dodaj na ostatnie 15 minut.', 'Na koniec wmieszaj resztę przyprawy i spróbuj, zanim dosolisz. Podawaj z puree, kaszą lub kluskami.'],
    variant: { title: 'Ostrość na talerzu', text: 'W garnku zostaw tylko 1 łyżeczkę mieszanki, a resztę postaw na stole do samodzielnego doprawienia.' } },
  { id: 'grzyby-na-grzankach', spice: 'mieszanka-pieprzowa', also: ['loboda-australijska'], kind: 'warzywa',
    title: 'Pieczone grzyby na grzankach z masłem pieprzowym', serves: '2 porcje na obiad, 4 na przystawkę', time: 'ok. 30 minut',
    lead: 'Umami na umami: grzyby, prażona akacja i pomidor pustynny.',
    ingredients: ['500 g mieszanych grzybów (pieczarki, boczniaki)', '2 łyżki oliwy', '½ łyżeczki łobody australijskiej (saltbush)', '50 g miękkiego masła', '½ łyżeczki australijskiej mieszanki pieprzowej (australian bush pepper blend)', '1 mały ząbek czosnku', 'kilka kropli octu balsamicznego', '4 kromki chleba na zakwasie', '100 g serka kremowego lub ricotty', 'natka pietruszki'],
    steps: ['Większe grzyby rozerwij lub pokrój, wymieszaj z oliwą i rozłóż na dużej blasze w jednej warstwie.', 'Piecz w 220°C przez 18–22 minuty, aż odparują i zbrązowieją na brzegach.', 'Rozetrzyj masło z mieszanką pieprzową, czosnkiem i octem.', 'Wymieszaj gorące grzyby z masłem i łobodą.', 'Opiecz chleb, posmaruj serkiem, nałóż grzyby i posyp natką.'] },
];

/** Krótkie eksperymenty. printed: z książeczki. */
export const EXPERIMENTS = [
  { id: 'popcorn-z-loboda', spice: 'loboda-australijska', title: 'Popcorn z masłem i łobodą', text: 'Upraż 50 g kukurydzy, polej 30 g roztopionego masła i posyp ½ łyżeczki łobody australijskiej (saltbush) roztartej w moździerzu na pył. Tak drobna lepiej trzyma się ziaren.' },
  { id: 'miod-z-pieprzem', spice: 'pieprz-tasmanski', title: 'Różowy miód do serów', text: 'Lekko podgrzej 4 łyżki jasnego miodu z ⅛ łyżeczki świeżo rozgniecionego pieprzu tasmańskiego (native pepperberry) i odstaw na godzinę. Podawaj z dojrzałym serem, orzechami i gruszką.' },
  { id: 'pomidory-z-dymnym-akcentem', spice: 'wedzona-sol', printed: true, title: 'Pomidory z dymnym akcentem', text: 'Pokrój dojrzałego pomidora, skrop oliwą i posyp kilkoma płatkami wędzonej soli.' },
  { id: 'maslo-ziolowe', spice: 'mirt-cytrynowy', printed: true, title: 'Australijskie masło ziołowe', text: '50 g miękkiego masła wymieszaj ze szczyptą mirtu cytrynowego i łobody australijskiej (saltbush). Doskonałe do ryb, kukurydzy, ziemniaków i pieczywa.' },
  { id: 'oliwa-do-pieczywa', spice: 'ziola-buszu', printed: true, title: 'Oliwa do maczania pieczywa', text: '3 łyżki oliwy i 1 łyżeczka ziół buszu; odstaw na 15–20 minut. Można dodać kilka płatków wędzonej soli.' },
  { id: 'chrupiaca-ciecierzyca', spice: 'ziola-buszu', title: 'Chrupiąca ciecierzyca', text: 'Puszkę ciecierzycy odsącz i bardzo dokładnie osusz. Wymieszaj z 1 łyżką oliwy i piecz w 200°C przez 30–35 minut, potrząsając blachą. Gorącą obtocz w 1 łyżeczce ziół buszu. Najlepsza tego samego dnia.' },
  { id: 'dwa-szybkie-dipy', spice: 'pieprz-cytrynowy', printed: true, title: 'Dwa szybkie dipy', text: '<b>Jogurtowo-miodowy:</b> 150 g jogurtu, po 1 łyżeczce miodu i musztardy, szczypta mieszanki. <b>Awokado:</b> 1 awokado, 2 łyżki jogurtu, ½ łyżeczki mieszanki, oliwa; opcjonalnie wędzona sól.' },
  { id: 'maslo-pieprzowe', spice: 'mieszanka-pieprzowa', printed: true, title: 'Australijskie masło pieprzowe', text: '50 g masła, ½ łyżeczki mieszanki, odrobina czosnku i kilka kropli octu balsamicznego. Schłodź; podawaj do steków, grzybów lub kukurydzy.' },
];
