/**
 * Siedem produktów z przyprawnika (kolejność jak w książeczce).
 *
 * id     — kotwica, ta sama na /skladniki i /przepisy
 * entry  — true: pełny opis jest hasłem atlasu o tym samym id
 * packet — skład mieszanki w kolejności z etykiety; `id` prowadzi do hasła atlasu
 * kompas — wołowina, drób, ryby, warzywa, desery, pieczywo
 *          2 = szczególnie polecane, 1 = warto eksperymentować, 0 = brak
 */
export const KOMPAS_COLUMNS = ['Wołowina', 'Drób', 'Ryby', 'Warzywa', 'Desery', 'Pieczywo'];

const i = (pl, id) => ({ pl, id });

export const SPICES = [
  { id: 'loboda-australijska', no: '01', pl: 'Łoboda australijska', en: 'Saltbush', entry: true,
    summary: 'Suszone, roztarte liście: słone, mineralne i delikatnie ziołowe.',
    kompas: [2, 2, 2, 2, 0, 2] },
  { id: 'pieprz-tasmanski', no: '02', pl: 'Pieprz tasmański', en: 'Native Pepperberry', entry: true,
    summary: 'Suszone jagody: najpierw owocowe, po chwili bardzo ostre.',
    kompas: [2, 1, 1, 2, 1, 0] },
  { id: 'wedzona-sol', no: '03', pl: 'Sól morska wędzona drewnem eukaliptusa', short: 'Wędzona sól', en: 'Native Red Gum Smoked Salt', entry: true,
    summary: 'Chrupiące płatki soli o głębokim aromacie ogniska.',
    kompas: [2, 2, 2, 2, 1, 1] },
  { id: 'mirt-cytrynowy', no: '04', pl: 'Mirt cytrynowy', en: 'Lemon Myrtle', entry: true,
    summary: 'Suszone, mielone liście: intensywna cytryna, ale bez kwasu.',
    kompas: [0, 2, 2, 1, 2, 1] },
  { id: 'ziola-buszu', no: '05', pl: 'Australijska mieszanka ziół buszu', short: 'Zioła buszu', en: 'Australian Bush Herbs',
    taste: 'Ziołowa, wytrawna, lekko cytrusowa i anyżowa. Łagodna, z nutami ziemistości, umami i słodyczy.',
    matches: 'Drób, ryby, burgery i kotlety, pieczona dynia, bataty, zupy krem, zapiekanki, focaccia, masła, dipy i dressingi.',
    dosage: '1–2 łyżeczki na 500 g mięsa, ryb, warzyw lub mąki do pieczywa; 1 łyżeczka na 100 g masła. Mieszanka zawiera sól, więc ostrożnie z dodatkowym soleniem.',
    packet: [i('kolendra australijska', 'kolendra'), i('dynia'), i('mirt cytrynowy', 'mirt-cytrynowy'), i('pomidor pustynny', 'pomidor-pustynny'), i('sól morska'), i('cebula'), i('tymianek australijski', 'tymianek-australijski'), i('mirt anyżowy', 'mirt-anyzowy'), i('szczypiorek'), i('chili'), i('czosnek')],
    kompas: [1, 2, 2, 2, 0, 2] },
  { id: 'pieprz-cytrynowy', no: '06', pl: 'Australijski pieprz cytrynowy', short: 'Pieprz cytrynowy', en: 'Native Lemon Pepper Blend',
    taste: 'Intensywnie cytrusowy i pieprzowy, świeżo ziołowy, mineralny, delikatnie anyżowy.',
    matches: 'Ryby, owoce morza, indyk, kurczak, pieczone warzywa, szparagi, sałatki, makaron, risotto, awokado, jajka, dipy i kanapki.',
    dosage: '1–2 łyżeczki na 500 g mięsa lub ryby; ½–1 łyżeczka na 500 g warzyw; ½ łyżeczki na 150 g jogurtu. Także do posypywania gotowych potraw. W gulaszu i pieczeni dodawaj pod koniec gotowania.',
    packet: [i('mirt cytrynowy', 'mirt-cytrynowy'), i('australijski pieprz czarny', 'pieprz-czarny'), i('liście pieprzu tasmańskiego', 'liscie-pieprzu-tasmanskiego'), i('łoboda australijska', 'loboda-australijska'), i('mirt anyżowy', 'mirt-anyzowy')],
    kompas: [1, 2, 2, 2, 0, 1] },
  { id: 'mieszanka-pieprzowa', no: '07', pl: 'Australijska mieszanka pieprzowa z ziołami buszu', short: 'Mieszanka pieprzowa', en: 'Australian Bush Pepper Blend',
    taste: 'Pieprzowa, rozgrzewająca, ziemista i bogata w umami, z nutami prażonymi, orzechowymi, cytrusowymi i anyżowymi.',
    matches: 'Steki, burgery, wołowina, drób, ryby, grzyby, risotto, warzywa korzeniowe, jajka, zupy, gulasze, masła, awokado i pieczywo.',
    dosage: '½–1 łyżeczka na 250 g mięsa; 1 łyżeczka na 500 g warzyw; ½–1 łyżeczka na 50 g masła. Zawiera sól, więc ostrożnie z dodatkowym soleniem.',
    packet: [i('australijski pieprz czarny', 'pieprz-czarny'), i('kolendra australijska', 'kolendra'), i('mirt cytrynowy', 'mirt-cytrynowy'), i('dynia'), i('pomidor pustynny', 'pomidor-pustynny'), i('sól morska'), i('prażone nasiona akacji australijskiej', 'nasiona-akacji'), i('cebula'), i('pieprz tasmański', 'pieprz-tasmanski'), i('tymianek australijski', 'tymianek-australijski'), i('mirt anyżowy', 'mirt-anyzowy'), i('szczypiorek'), i('chili'), i('czosnek')],
    kompas: [2, 2, 2, 2, 0, 2] },
];

export const DUETS = [
  { a: 'loboda-australijska', b: 'mirt-cytrynowy', label: 'Łoboda australijska + mirt cytrynowy', text: 'Masło ziołowe, ryby, młode ziemniaki.' },
  { a: 'pieprz-tasmanski', b: 'wedzona-sol', label: 'Pieprz tasmański + wędzona sól', text: 'Steki, grillowana wołowina.' },
  { a: 'ziola-buszu', b: 'wedzona-sol', label: 'Zioła buszu + wędzona sól', text: 'Pieczone warzywa, focaccia.' },
  { a: 'pieprz-cytrynowy', b: 'wedzona-sol', label: 'Pieprz cytrynowy + wędzona sól', text: 'Grillowane ryby, kukurydza.' },
  { a: 'mieszanka-pieprzowa', b: 'loboda-australijska', label: 'Australijska mieszanka pieprzowa + łoboda australijska', text: 'Pieczone grzyby, burgery.' },
];
