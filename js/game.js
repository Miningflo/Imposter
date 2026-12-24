// Spelregels, los van de schermen zodat ze te testen zijn.
export const ROL = { BURGER: 'burger', UNDERCOVER: 'undercover', BLANCO: 'blanco' };
export const MIN_SPELERS = 3;
export const MAX_SPELERS = 30;
export const PUNTEN = { burger: 2, undercover: 10, blanco: 6 };

export const maxIndringers = (aantal) => Math.floor((aantal - 1) / 2);

export function schud(lijst, rng = Math.random) {
  const kopie = [...lijst];
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [kopie[i], kopie[j]] = [kopie[j], kopie[i]];
  }
  return kopie;
}

/** Houdt de rolaantallen geldig: minstens 1 indringer en altijd meer burgers dan indringers. */
export function begrensAantallen(aantalSpelers, undercovers, blancos) {
  const max = maxIndringers(aantalSpelers);
  let u = Math.min(Math.max(undercovers, 0), max);
  const b = Math.min(Math.max(blancos, 0), max - u);
  if (u + b === 0) u = 1;
  return { undercovers: u, blancos: b };
}

/** Zet één rolaantal; de andere rol schuift mee als dat nodig is om geldig te blijven. */
export function zetAantal(aantalSpelers, aantallen, sleutel, waarde) {
  const max = maxIndringers(aantalSpelers);
  const andere = sleutel === 'undercovers' ? 'blancos' : 'undercovers';
  const nieuw = Math.min(Math.max(waarde, 0), max);
  let rest = Math.min(aantallen[andere], max - nieuw);
  if (nieuw + rest === 0) rest = 1;
  return { [sleutel]: nieuw, [andere]: rest };
}

/** Kiest een woordpaar dat nog niet gespeeld is; begint opnieuw als alles op is. */
export function kiesPaar(categorieen, gekozen, gebruikt, rng = Math.random) {
  const alle = categorieen.filter((c) => gekozen.includes(c.id)).flatMap((c) => c.paren);
  if (!alle.length) throw new Error('Geen categorie gekozen');
  const sleutel = (p) => p.join('|');
  let vrij = alle.filter((p) => !gebruikt.includes(sleutel(p)));
  let nieuwGebruikt = gebruikt;
  if (!vrij.length) {
    vrij = alle;
    const huidige = new Set(alle.map(sleutel));
    nieuwGebruikt = gebruikt.filter((s) => !huidige.has(s));
  }
  const paar = vrij[Math.floor(rng() * vrij.length)];
  return { paar, gebruikt: [...nieuwGebruikt, sleutel(paar)] };
}

export function maakRonde(namen, { undercovers, blancos }, paar, rng = Math.random) {
  const [woord, anderWoord] = schud(paar, rng);
  const rollen = schud(
    namen.map((_, i) =>
      i < undercovers ? ROL.UNDERCOVER : i < undercovers + blancos ? ROL.BLANCO : ROL.BURGER),
    rng,
  );
  const spelers = namen.map((naam, i) => ({
    naam,
    rol: rollen[i],
    woord: rollen[i] === ROL.BURGER ? woord : rollen[i] === ROL.UNDERCOVER ? anderWoord : null,
    uit: false,
  }));
  return { spelers, woord, anderWoord };
}

/** Spreekvolgorde in de kring, met een willekeurige starter. Een blanco begint nooit. */
export function spreekvolgorde(spelers, rng = Math.random) {
  const levend = spelers.map((s, i) => ({ ...s, i })).filter((s) => !s.uit);
  const starters = levend.filter((s) => s.rol !== ROL.BLANCO);
  const bron = starters.length ? starters : levend;
  const start = levend.indexOf(bron[Math.floor(rng() * bron.length)]);
  return [...levend.slice(start), ...levend.slice(0, start)].map((s) => s.i);
}

/** Eén stemronde: de burgers winnen alleen als álle indringers zijn weggestemd. */
export const uitslagNaStemmen = (spelers) =>
  spelers.every((s) => s.rol === ROL.BURGER || s.uit) ? 'burgers' : 'indringers';

const normaliseer = (tekst) =>
  tekst.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');

export const goedGeraden = (gok, woord) => normaliseer(gok) === normaliseer(woord);

/** Punten per speler (op index) voor deze ronde. */
export function puntenVoor(spelers, uitslag) {
  return spelers.map((s) => {
    if (uitslag === 'burgers') return s.rol === ROL.BURGER ? PUNTEN.burger : 0;
    if (uitslag === 'blanco') return s.rol === ROL.BLANCO ? PUNTEN.blanco : 0;
    return s.rol !== ROL.BURGER && !s.uit ? PUNTEN[s.rol] : 0;
  });
}
